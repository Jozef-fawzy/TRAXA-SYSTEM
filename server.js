// server.js - الكود الكامل النهائي مع إضافة Recycle Bin
const express = require('express');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const archiver = require('archiver');
const unzipper = require('unzipper');
const cors = require('cors');
const WebSocket = require('ws');  // ✅ يجب أن يكون هنا قبل استخدامه
const os = require('os');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'attendance_system_2026_production_key_change_this';
// تعريف WebSocket بعد استيراد المكتبة
const wss = new WebSocket.Server({ port: 3001 });

// دالة للحصول على IP المحلي
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return '127.0.0.1';
}

const HOST_DEVICE_IP = getLocalIP(); // يستخدم IP الجهاز الحالي تلقائياً
const CAMERA_REQUEST_FILE = path.join(__dirname, 'temp_camera_request.json');

wss.on('connection', (ws, req) => {
    const clientIp = req.socket.remoteAddress.replace('::ffff:', '');
    console.log(`[WebSocket] New connection from ${clientIp}`);

    // إذا كان الاتصال قادماً من عنوان IP الخاص بالهوست
    if (clientIp === HOST_DEVICE_IP) {
        console.log('✅ Host device connected via WebSocket.');
        hostConnections.add(ws);

        ws.on('close', () => {
            console.log('🔌 Host device disconnected.');
            hostConnections.delete(ws);
        });

        ws.on('error', (error) => {
            console.error('WebSocket error from host:', error);
            hostConnections.delete(ws);
        });
    } else {
        // أغلق الاتصال فوراً إذا لم يكن من الهوست (اختياري)
        console.log('❌ Non-host device tried to connect. Closing.');
        ws.close();
    }
});

// API للهوست لفحص الطلبات الجديدة
app.get('/api/camera/pending-request', (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress.replace('::ffff:', '');
    
    // تحقق من أن الطلب قادم من جهاز الهوست
    if (clientIp !== HOST_DEVICE_IP) {
        return res.status(403).json({ error: 'Access denied' });
    }

    try {
        if (fs.existsSync(CAMERA_REQUEST_FILE)) {
            const data = fs.readFileSync(CAMERA_REQUEST_FILE, 'utf8');
            const request = JSON.parse(data);
            
            // حذف الطلبات الأقدم من 30 ثانية
            if (Date.now() - request.payload.timestamp > 30000) {
                fs.unlinkSync(CAMERA_REQUEST_FILE);
                return res.json({ hasRequest: false });
            }
            
            // حذف الملف بعد القراءة
            fs.unlinkSync(CAMERA_REQUEST_FILE);
            
            res.json({ 
                hasRequest: true,
                ...request
            });
        } else {
            res.json({ hasRequest: false });
        }
    } catch (error) {
        console.error('Error reading camera request:', error);
        res.status(500).json({ error: 'Internal error' });
    }
});
// ============================================
// PERMISSIONS SYSTEM - COMPLETE FIX
// ============================================

// قائمة بكل الصلاحيات الممكنة (مصدر واحد للحقيقة)
const ALL_PERMISSION_KEYS = [
  // Navigation - Sidebar
  'nav.students', 'nav.doctors', 'nav.teaching-assistants', 'nav.subjects', 
  'nav.lectures', 'nav.reports', 'nav.management', 'nav.recyclebin', 'nav.student-login',
  
  // Students
  'btn.students.add', 'btn.students.edit', 'btn.students.delete',
  
  // Doctors
  'btn.doctors.add', 'btn.doctors.edit', 'btn.doctors.delete',
  
  // Teaching Assistants - كاملة
  'nav.teaching-assistants',
  'btn.teaching-assistants.view',
  'btn.teaching-assistants.add',
  'btn.teaching-assistants.edit',
  'btn.teaching-assistants.delete',
  
  // Subjects
  'btn.subjects.add', 'btn.subjects.edit', 'btn.subjects.delete',
  
  // Lectures
  'btn.lectures.add', 'btn.lectures.edit', 'btn.lectures.delete',
  
  // Reports Cards
  'card.reports.students', 'card.reports.doctors', 'card.reports.subjects', 
  'card.reports.lectures', 'card.reports.qr',
  
  // Management Cards
  'card.management.users', 'card.management.backup', 'card.management.restore', 
  'card.management.verify', 'card.management.database',
  
  // Recycle Bin
  'nav.recyclebin', 'btn.recyclebin.restore', 'btn.recyclebin.confirm', 'btn.recyclebin.export',
  
  // Student Login - كاملة
  'nav.student-login',
  'btn.student-login.view',
  'btn.student-login.edit',
  'btn.student-login.delete',
  'btn.student-login.reset',
  'btn.student-login.export'
];
// الصلاحيات الافتراضية لكل دور
const DEFAULT_PERMISSIONS = {
  admin: {},
  it: {},
  mng: {
    // Teaching Assistants - مفعلة للمدير
    'nav.teaching-assistants': true,
    'btn.teaching-assistants.view': true,
    'btn.teaching-assistants.add': true,
    'btn.teaching-assistants.edit': true,
    'btn.teaching-assistants.delete': true,
    
    // Student Login - غير مفعلة للمدير
    'nav.student-login': false,
    'btn.student-login.view': false,
    'btn.student-login.edit': false,
    'btn.student-login.delete': false,
    'btn.student-login.reset': false,
    'btn.student-login.export': false
  },
  emp: {
    // Teaching Assistants - مفعلة للموظف
    'nav.teaching-assistants': true,
    'btn.teaching-assistants.view': true,
    'btn.teaching-assistants.add': true,
    'btn.teaching-assistants.edit': true,
    'btn.teaching-assistants.delete': true,
    
    // Student Login - غير مفعلة للموظف
    'nav.student-login': false,
    'btn.student-login.view': false,
    'btn.student-login.edit': false,
    'btn.student-login.delete': false,
    'btn.student-login.reset': false,
    'btn.student-login.export': false
  }
};
// CORS configuration
app.use(cors({
  origin: '*',  // يسمح لأي جهاز على الشبكة
  credentials: true
}));
// Logging middleware - معدل
app.use((req, res, next) => {
  const clientIP = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  console.log(`${new Date().toISOString()} [${clientIP}] ${req.method} ${req.url}`);
  next();
});


app.use(express.static('public'));

// Serve index.html للمسار الرئيسي
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve students.html
app.get('/students', (req, res) => {
  res.sendFile(path.join(__dirname, 'students.html'));
});

// Serve doctor page
app.get('/doctor', (req, res) => {
  res.sendFile(path.join(__dirname, 'traxa_doctor_management.html'));
});
// Serve system dashboard
app.get('/system-dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'system-dashboard.html'));
});
const DB_DIR = path.join(__dirname, 'database');
const BACKUPS_DIR = path.join(__dirname, 'backups');
const TEMP_UPLOADS = path.join(__dirname, 'temp_uploads');

if (!fs.existsSync(BACKUPS_DIR)) fs.mkdirSync(BACKUPS_DIR);
if (!fs.existsSync(TEMP_UPLOADS)) fs.mkdirSync(TEMP_UPLOADS);
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR);

// Multer configuration
const upload = multer({ 
  dest: TEMP_UPLOADS,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB max file size
  }
});

// ============================================
// TEACHING ASSISTANT PERMISSIONS SYSTEM - COMPLETE FIX
// ============================================

// الصلاحيات المتاحة للمعيدين
const TA_PERMISSION_KEYS = [
  // Navigation - التحكم في ظهور أزرار الشريط الجانبي
  'ta.nav.overview',
  'ta.nav.subjects',
  'ta.nav.lectures',
  'ta.nav.attendance',
  'ta.nav.reports',
  'ta.nav.grading',
  
  // Attendance Actions - التحكم في أزرار الحضور
  'ta.attendance.start',      // زر Activate Session
  'ta.attendance.end',        // زر End Session
  'ta.attendance.view',       // عرض جدول الحضور
  'ta.attendance.export',     // تصدير تقارير الحضور
  
  // Grades Permissions - التحكم في الدرجات
  'ta.grades.view',           // عرض صفحة الدرجات
  'ta.grades.edit.all',       // تعديل درجات جميع المواد
  'ta.grades.edit.specific',  // تعديل درجات مواد محددة (سنضيفها لاحقاً)
  'ta.grades.export',         // تصدير الدرجات
  
  // Subject Permissions - التحكم في المواد
  'ta.subjects.view',         // عرض المواد
  'ta.subjects.edit.all',     // تعديل جميع المواد
  'ta.subjects.edit.specific', // تعديل مواد محددة
  
  // Reports Permissions - التحكم في التقارير
  'ta.reports.view',          // عرض صفحة التقارير
  'ta.reports.export',        // تصدير التقارير
  'ta.reports.detailed',      // عرض التقارير المفصلة
  
  // Settings
  'ta.settings.view',
  'ta.settings.edit'
];

// Default TA Permissions - أضف هذه الصلاحيات الجديدة
const DEFAULT_TA_PERMISSIONS = {
  'ta.nav.overview': true,
  'ta.nav.subjects': true,
  'ta.nav.lectures': true,
  'ta.nav.attendance': true,
  'ta.nav.reports': true,
  'ta.nav.grading': true,
  'ta.attendance.start': false,
  'ta.attendance.end': false,
  'ta.reports.view': true,
  'ta.reports.export': false,
  // صلاحيات الدرجات
  'ta.grades.view': true,        // عرض المواد في صفحة الدرجات
  'ta.grades.edit': true,        // تعديل الدرجات
  'ta.grades.visibility': false  // التحكم في إظهار/إخفاء الدرجات للطلاب
};

// تخزين صلاحيات المعيدين في ملف منفصل
let taPermissions = [];

// دالة لتحميل صلاحيات المعيدين من الملف
function loadTAPermissions() {
  try {
    const filePath = path.join(DB_DIR, 'ta_permissions.json');
    
    // التحقق من وجود الملف
    if (!fs.existsSync(filePath)) {
      console.log('📝 Creating new ta_permissions.json file...');
      fs.writeFileSync(filePath, JSON.stringify([], null, 2));
      taPermissions = [];
      return [];
    }
    
    const fileContent = fs.readFileSync(filePath, 'utf8');
    if (!fileContent || fileContent.trim() === '') {
      taPermissions = [];
      saveJSON('ta_permissions.json', []);
      return [];
    }
    
    taPermissions = JSON.parse(fileContent);
    console.log(`✅ Loaded ${taPermissions.length} TA permission records`);
    return taPermissions;
  } catch (error) {
    console.error('❌ Error loading ta_permissions.json:', error);
    // إنشاء الملف إذا كان هناك خطأ
    try {
      fs.writeFileSync(path.join(DB_DIR, 'ta_permissions.json'), JSON.stringify([], null, 2));
      taPermissions = [];
    } catch (e) {
      console.error('Could not create ta_permissions.json:', e);
    }
    return [];
  }
}

// دالة لحفظ صلاحيات المعيدين
function saveTAPermissionsToFile(permissionsArray) {
  try {
    const filePath = path.join(DB_DIR, 'ta_permissions.json');
    fs.writeFileSync(filePath, JSON.stringify(permissionsArray, null, 2));
    console.log(`💾 Saved ${permissionsArray.length} TA permission records`);
    return true;
  } catch (error) {
    console.error('❌ Error saving ta_permissions.json:', error);
    return false;
  }
}

// تحميل الصلاحيات عند بدء التشغيل
taPermissions = loadTAPermissions();

// دالة محسنة للحصول على صلاحيات معيد معين
function getTAPermissions(taId) {
  try {
    if (!Array.isArray(taPermissions)) {
      taPermissions = loadTAPermissions();
    }
    
    const permissionRecord = taPermissions.find(p => p.taId === taId);
    
    if (permissionRecord && permissionRecord.permissions) {
      // دمج الصلاحيات المحفوظة مع الافتراضية
      const mergedPermissions = { ...DEFAULT_TA_PERMISSIONS };
      Object.keys(permissionRecord.permissions).forEach(key => {
        if (key in mergedPermissions) {
          mergedPermissions[key] = permissionRecord.permissions[key];
        }
      });
      return mergedPermissions;
    }
  } catch (error) {
    console.error(`Error getting permissions for TA ${taId}:`, error);
  }
  
  return { ...DEFAULT_TA_PERMISSIONS };
}

// دالة لحفظ صلاحيات معيد
function saveTAPermissions(taId, permissions) {
  try {
    // التأكد من أن taPermissions مصفوفة
    if (!Array.isArray(taPermissions)) {
      taPermissions = loadTAPermissions();
    }
    
    const existingIndex = taPermissions.findIndex(p => p.taId === taId);
    
    const permissionData = {
      taId: taId,
      permissions: permissions,
      updatedAt: new Date().toISOString()
    };
    
    if (existingIndex >= 0) {
      // تحديث السجل الموجود
      taPermissions[existingIndex] = { ...taPermissions[existingIndex], ...permissionData };
      console.log(`🔄 Updated permissions for TA ${taId}`);
    } else {
      // إضافة سجل جديد
      permissionData.id = taPermissions.length > 0 ? Math.max(...taPermissions.map(p => p.id)) + 1 : 1;
      permissionData.createdAt = new Date().toISOString();
      taPermissions.push(permissionData);
      console.log(`✅ Created new permissions for TA ${taId}`);
    }
    
    // حفظ التغييرات في الملف
    const saved = saveTAPermissionsToFile(taPermissions);
    
    if (saved) {
      return permissionData;
    } else {
      throw new Error('Failed to save permissions to file');
    }
  } catch (error) {
    console.error(`Error saving permissions for TA ${taId}:`, error);
    throw error;
  }
}


// ============================================
// SERVE DATABASE FILES STATICALLY
// ============================================

// Serve JSON files from database folder
app.use(express.static(__dirname));
app.use('/database', express.static(path.join(__dirname, 'database')));

// Make database files accessible directly
app.get('/doctors.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'database', 'doctors.json'));
});

app.get('/subjects.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'database', 'subjects.json'));
});

app.get('/lectures.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'database', 'lectures.json'));
});

app.get('/locations.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'database', 'locations.json'));
});

app.get('/timeslots.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'database', 'timeslots.json'));
});

app.get('/students.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'database', 'students.json'));
});
// دالة للتحقق من التوكن البسيط للدكاترة
function verifyDoctorToken(token) {
  try {
    // محاولة فك التوكن (base64)
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
    
    // التحقق من صلاحية التوكن (لم تنتهِ مدته)
    if (decoded.exp && decoded.exp < Date.now()) {
      return null;
    }
    
    return decoded;
  } catch (error) {
    return null;
  }
}

// تحديث middleware التحقق من التوكن
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  // أولاً: تجربة التوكن البسيط (للدكاترة)
  const doctorToken = verifyDoctorToken(token);
  if (doctorToken) {
    req.user = doctorToken;
    return next();
  }

  // ثانياً: تجربة JWT العادي
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}
// === UPDATED AUTHORIZATION FOR INDIVIDUAL PERMISSIONS ===
function checkPermission(permissionKey) {
  return (req, res, next) => {
    const userId = req.user.id;
    const user = users.find(u => u.id === userId);
    
    if (!user) {
      return res.status(403).json({ error: `User not found` });
    }
    
    // إذا كان المستخدم admin أو it، امنح كل الصلاحيات
    if (user.role === 'admin' || user.role === 'it') {
      return next();
    }
    
    // التحقق من الصلاحية المحددة
    const userPermissions = user.permissions || {};
    const hasPermission = userPermissions[permissionKey] === true;
    
    if (!hasPermission) {
      return res.status(403).json({ 
        error: `Access denied: No permission for ${permissionKey}` 
      });
    }
    
    next();
  };
}

// تحديث ENTITY_PERMISSIONS لاستخدام النظام الجديد
// استبدل ENTITY_PERMISSIONS الموجودة بهذه النسخة
const ENTITY_PERMISSIONS = {
  students: { 
    view: ['admin', 'it', 'mng', 'emp'], 
    add: ['admin', 'it', 'mng', 'emp'], 
    edit: ['admin', 'it', 'mng'], 
    delete: ['admin', 'it', 'mng'], 
    manage: ['admin', 'it'] 
  },
  doctors: { 
    view: ['admin', 'it', 'mng', 'emp'], 
    add: ['admin', 'it', 'mng', 'emp'], 
    edit: ['admin', 'it', 'mng'], 
    delete: ['admin', 'it', 'mng'], 
    manage: ['admin', 'it'] 
  },
  'teaching-assistants': { 
    view: ['admin', 'it', 'mng', 'emp'], 
    add: ['admin', 'it', 'mng', 'emp'], 
    edit: ['admin', 'it', 'mng', 'emp'], 
    delete: ['admin', 'it', 'mng', 'emp'], 
    manage: ['admin', 'it'] 
  },
  subjects: { 
    view: ['admin', 'it', 'mng', 'emp'], 
    add: ['admin', 'it', 'mng', 'emp'], 
    edit: ['admin', 'it', 'mng'], 
    delete: ['admin', 'it', 'mng'], 
    manage: ['admin', 'it'] 
  },
  lectures: { 
    view: ['admin', 'it', 'mng', 'emp'], 
    add: ['admin', 'it', 'mng', 'emp'], 
    edit: ['admin', 'it', 'mng'], 
    delete: ['admin', 'it', 'mng'], 
    manage: ['admin', 'it'] 
  },
  users: { 
    view: ['admin', 'it'], 
    add: ['admin', 'it'], 
    edit: ['admin', 'it'], 
    delete: ['admin', 'it'], 
    manage: ['admin', 'it'] 
  },
  system: { 
    manage: ['admin', 'it'] 
  },
  'student-login': { 
    view: ['admin', 'it', 'mng', 'emp'], 
    edit: ['admin', 'it'], 
    delete: ['admin', 'it'], 
    reset: ['admin', 'it'], 
    export: ['admin', 'it', 'mng', 'emp'], 
    manage: ['admin', 'it'] 
  }
};

// === DEFAULT PERMISSIONS HELPER ===
// دالة للحصول على الصلاحية الافتراضية
function getDefaultPermission(permissionKey, role) {
  if (role === 'admin' || role === 'it') return true;
  return DEFAULT_PERMISSIONS[role]?.[permissionKey] || false;
}
// دالة للتحقق من الصلاحية
function checkPermission(user, permissionKey) {
  if (!user) return false;
  
  // Admin و IT كل الصلاحيات مفعلة
  if (user.role === 'admin' || user.role === 'it') return true;
  
  // التحقق من الصلاحية المخصصة
  if (user.permissions && user.permissions[permissionKey] !== undefined) {
    return user.permissions[permissionKey];
  }
  
  // استخدام الصلاحية الافتراضية
  return getDefaultPermission(permissionKey, user.role);
}
// Middleware للتحقق من الصلاحيات
function checkPermissionMiddleware(permissionKey) {
  return (req, res, next) => {
    const userId = req.user.id;
    const user = users.find(u => u.id === userId);
    
    if (!user) {
      return res.status(403).json({ error: 'User not found' });
    }
    
    const hasPermission = checkPermission(user, permissionKey);
    
    if (!hasPermission) {
      console.log(`❌ Access denied: User ${user.username} (${user.role}) missing permission: ${permissionKey}`);
      return res.status(403).json({ 
        error: 'Access denied: Insufficient permissions',
        required: permissionKey
      });
    }
    
    console.log(`✅ Access granted: ${user.username} (${user.role}) for ${permissionKey}`);
    next();
  };
}
// === MIDDLEWARES ===
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
}

// === UPDATED AUTHORIZATION MIDDLEWARE ===
// استبدل دالة authorizeEntity بهذه النسخة
function authorizeEntity(entity, action) {
  return (req, res, next) => {
    const userId = req.user.id;
    const user = users.find(u => u.id === userId);
    
    if (!user) {
      return res.status(403).json({ error: `User not found` });
    }
    
    // إذا كان المستخدم admin أو it، امنح كل الصلاحيات
    if (user.role === 'admin' || user.role === 'it') {
      return next();
    }
    
    // تحويل entity و action إلى permission key
    let permissionKey = '';
    
    if (entity === 'teaching-assistants') {
      if (action === 'view') permissionKey = 'nav.teaching-assistants';
      else if (action === 'add') permissionKey = 'btn.teaching-assistants.add';
      else if (action === 'edit') permissionKey = 'btn.teaching-assistants.edit';
      else if (action === 'delete') permissionKey = 'btn.teaching-assistants.delete';
      else if (action === 'manage') permissionKey = 'nav.management';
    }
    else if (entity === 'student-login') {
      if (action === 'view') permissionKey = 'nav.student-login';
      else if (action === 'edit') permissionKey = 'btn.student-login.edit';
      else if (action === 'delete') permissionKey = 'btn.student-login.delete';
      else if (action === 'reset') permissionKey = 'btn.student-login.reset';
      else if (action === 'export') permissionKey = 'btn.student-login.export';
      else if (action === 'manage') permissionKey = 'nav.management';
    }
    else {
      // للكيانات الأخرى
      if (entity === 'students') {
        if (action === 'view') permissionKey = 'nav.students';
        else if (action === 'add') permissionKey = 'btn.students.add';
        else if (action === 'edit') permissionKey = 'btn.students.edit';
        else if (action === 'delete') permissionKey = 'btn.students.delete';
      }
      else if (entity === 'doctors') {
        if (action === 'view') permissionKey = 'nav.doctors';
        else if (action === 'add') permissionKey = 'btn.doctors.add';
        else if (action === 'edit') permissionKey = 'btn.doctors.edit';
        else if (action === 'delete') permissionKey = 'btn.doctors.delete';
      }
      else if (entity === 'subjects') {
        if (action === 'view') permissionKey = 'nav.subjects';
        else if (action === 'add') permissionKey = 'btn.subjects.add';
        else if (action === 'edit') permissionKey = 'btn.subjects.edit';
        else if (action === 'delete') permissionKey = 'btn.subjects.delete';
      }
      else if (entity === 'lectures') {
        if (action === 'view') permissionKey = 'nav.lectures';
        else if (action === 'add') permissionKey = 'btn.lectures.add';
        else if (action === 'edit') permissionKey = 'btn.lectures.edit';
        else if (action === 'delete') permissionKey = 'btn.lectures.delete';
      }
      else if (entity === 'users' || entity === 'system') {
        if (action === 'view' || action === 'manage') permissionKey = 'nav.management';
        else if (action === 'add' || action === 'edit' || action === 'delete') permissionKey = 'card.management.users';
      }
    }
    
    // التحقق من الصلاحية
    const userPermissions = user.permissions || {};
    let hasPermission = false;
    
    if (permissionKey && userPermissions[permissionKey] !== undefined) {
      hasPermission = userPermissions[permissionKey];
    } else {
      // استخدام الصلاحية الافتراضية
      hasPermission = getDefaultPermission(permissionKey, user.role);
    }
    
    if (!hasPermission) {
      console.log(`❌ Access denied: ${user.role} cannot ${action} ${entity} (missing ${permissionKey})`);
      return res.status(403).json({ 
        error: `Access denied: Insufficient permissions for ${action} ${entity}` 
      });
    }
    
    console.log(`✅ Access granted: ${user.role} can ${action} ${entity}`);
    next();
  };
}

// === دالة لطلب تأكيد قبل الحذف أو التعديل ===
function requireConfirmation(req, res, next) {
  // التحقق من وجود تعليق في الطلب
  const { confirmationComment } = req.body;
  
  if (!confirmationComment || confirmationComment.trim() === '') {
    return res.status(400).json({ 
      error: 'Confirmation required', 
      message: 'Please provide a comment explaining this change' 
    });
  }
  
  // تخزين التعليق في الطلب لاستخدامه لاحقاً
  req.confirmationComment = confirmationComment.trim();
  next();
}

// === DATA HELPERS ===
function loadJSON(filename) {
  console.log(`📂 Loading ${filename}...`);
  const filePath = path.join(DB_DIR, filename);
  
  // تحقق من وجود الملف في مجلد database
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠️ ${filename} not found in ${DB_DIR}, checking root directory...`);
    
    // البحث في المجلد الرئيسي كـ fallback
    const rootFilePath = path.join(__dirname, filename);
    if (fs.existsSync(rootFilePath)) {
      console.log(`✅ Found ${filename} in root directory, moving to database folder...`);
      
      // نسخ الملف إلى مجلد database
      fs.copyFileSync(rootFilePath, filePath);
      
      // حذف الملف من المجلد الرئيسي
      fs.unlinkSync(rootFilePath);
    } else {
      console.log(`📝 Creating default ${filename}...`);
      
      // إنشاء ملف افتراضي
      let defaultData = [];
      
      if (filename === 'users.json') {
        defaultData = [
          { 
            id: 1, 
            username: "admin", 
            password: "admin", 
            role: "admin",
            permissions: {
              // Student Management
              'nav.students': true,
              'btn.students.add': true,
              'btn.students.edit': true,
              'btn.students.delete': true,
              // Doctor Management
              'nav.doctors': true,
              'btn.doctors.add': true,
              'btn.doctors.edit': true,
              'btn.doctors.delete': true,
              // Subject Management
              'nav.subjects': true,
              'btn.subjects.add': true,
              'btn.subjects.edit': true,
              'btn.subjects.delete': true,
              // Lecture Management
              'nav.lectures': true,
              'btn.lectures.add': true,
              'btn.lectures.edit': true,
              'btn.lectures.delete': true,
              // Reports
              'nav.reports': true,
              'card.reports.students': true,
              'card.reports.doctors': true,
              'card.reports.subjects': true,
              'card.reports.lectures': true,
              'card.reports.qr': true,
              // System Management
              'nav.management': true,
              'card.management.users': true,
              'card.management.backup': true,
              'card.management.restore': true,
              'card.management.verify': true,
              'card.management.database': true,
              // Recycle Bin
              'nav.recyclebin': true,
              'btn.recyclebin.restore': true,
              'btn.recyclebin.confirm': true,
              'btn.recyclebin.export': true
            }
          },
          { 
            id: 2, 
            username: "it", 
            password: "it", 
            role: "it",
            permissions: {
              // Student Management
              'nav.students': true,
              'btn.students.add': true,
              'btn.students.edit': true,
              'btn.students.delete': true,
              // Doctor Management
              'nav.doctors': true,
              'btn.doctors.add': true,
              'btn.doctors.edit': true,
              'btn.doctors.delete': true,
              // Subject Management
              'nav.subjects': true,
              'btn.subjects.add': true,
              'btn.subjects.edit': true,
              'btn.subjects.delete': true,
              // Lecture Management
              'nav.lectures': true,
              'btn.lectures.add': true,
              'btn.lectures.edit': true,
              'btn.lectures.delete': true,
              // Reports
              'nav.reports': true,
              'card.reports.students': true,
              'card.reports.doctors': true,
              'card.reports.subjects': true,
              'card.reports.lectures': true,
              'card.reports.qr': true,
              // System Management
              'nav.management': true,
              'card.management.users': true,
              'card.management.backup': true,
              'card.management.restore': true,
              'card.management.verify': true,
              'card.management.database': true,
              // Recycle Bin
              'nav.recyclebin': true,
              'btn.recyclebin.restore': true,
              'btn.recyclebin.confirm': true,
              'btn.recyclebin.export': true
            }
          },
          { 
            id: 3, 
            username: "mng", 
            password: "mng", 
            role: "mng",
            permissions: {
              // Student Management
              'nav.students': true,
              'btn.students.add': true,
              'btn.students.edit': true,
              'btn.students.delete': false,
              // Doctor Management
              'nav.doctors': true,
              'btn.doctors.add': true,
              'btn.doctors.edit': true,
              'btn.doctors.delete': false,
              // Subject Management
              'nav.subjects': true,
              'btn.subjects.add': true,
              'btn.subjects.edit': true,
              'btn.subjects.delete': false,
              // Lecture Management
              'nav.lectures': true,
              'btn.lectures.add': true,
              'btn.lectures.edit': true,
              'btn.lectures.delete': false,
              // Reports
              'nav.reports': true,
              'card.reports.students': true,
              'card.reports.doctors': true,
              'card.reports.subjects': true,
              'card.reports.lectures': true,
              'card.reports.qr': false,
              // System Management
              'nav.management': false,
              'card.management.users': false,
              'card.management.backup': false,
              'card.management.restore': false,
              'card.management.verify': false,
              'card.management.database': false,
              // Recycle Bin
              'nav.recyclebin': false,
              'btn.recyclebin.restore': false,
              'btn.recyclebin.confirm': false,
              'btn.recyclebin.export': false
            }
          },
          { 
            id: 4, 
            username: "emp", 
            password: "emp", 
            role: "emp",
            permissions: {
              // Student Management
              'nav.students': true,
              'btn.students.add': true,
              'btn.students.edit': false,
              'btn.students.delete': false,
              // Doctor Management
              'nav.doctors': true,
              'btn.doctors.add': true,
              'btn.doctors.edit': false,
              'btn.doctors.delete': false,
              // Subject Management
              'nav.subjects': true,
              'btn.subjects.add': true,
              'btn.subjects.edit': false,
              'btn.subjects.delete': false,
              // Lecture Management
              'nav.lectures': true,
              'btn.lectures.add': true,
              'btn.lectures.edit': false,
              'btn.lectures.delete': false,
              // Reports
              'nav.reports': true,
              'card.reports.students': true,
              'card.reports.doctors': true,
              'card.reports.subjects': true,
              'card.reports.lectures': true,
              'card.reports.qr': false,
              // System Management
              'nav.management': false,
              'card.management.users': false,
              'card.management.backup': false,
              'card.management.restore': false,
              'card.management.verify': false,
              'card.management.database': false,
              // Recycle Bin
              'nav.recyclebin': false,
              'btn.recyclebin.restore': false,
              'btn.recyclebin.confirm': false,
              'btn.recyclebin.export': false
            }
          }
        ];
      } else if (filename === 'days.json') {
        defaultData = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
      } else if (filename === 'recyclebin.json') {
        defaultData = [];
      }
      
      fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
      console.log(`✅ Created default ${filename} with ${defaultData.length} records`);
      return defaultData;
    }
  }
  
  try {
    const fileContent = fs.readFileSync(filePath, 'utf8').trim();
    
    if (!fileContent) {
      console.warn(`⚠️ ${filename} is empty, returning empty array`);
      return [];
    }
    
    const data = JSON.parse(fileContent);
    console.log(`✅ ${filename} loaded successfully with ${data.length} records`);
    return data;
  } catch (error) {
    console.error(`❌ Error loading ${filename}:`, error.message);
    
    // إنشاء نسخة احتياطية من الملف التالف
    const backupPath = filePath + '.corrupted_' + Date.now();
    if (fs.existsSync(filePath)) {
      fs.copyFileSync(filePath, backupPath);
      console.log(`📦 Created backup of corrupted file at: ${backupPath}`);
    }
    
    // إعادة إنشاء الملف
    fs.writeFileSync(filePath, '[]');
    console.log(`🔄 Recreated ${filename} as empty array`);
    return [];
  }
}

function saveJSON(filename, data) {
  const filePath = path.join(DB_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`💾 Saved ${filename} with ${data.length} records`);
}

// دالة لإصلاح الملفات الفارغة
function fixEmptyFiles() {
  console.log('🔧 Checking and fixing empty files...');
  
  const filesToCheck = [
    'students.json',
    'subjects.json', 
    'locations.json',
    'timeslots.json',
    'recyclebin.json',
    'teaching_assistants.json'
  ];
  
  filesToCheck.forEach(filename => {
    const filePath = path.join(DB_DIR, filename);
    if (fs.existsSync(filePath)) {
      try {
        const content = fs.readFileSync(filePath, 'utf8').trim();
        if (!content || content === '[]' || content === '{}') {
          console.log(`   Creating default data for ${filename}...`);
          
          let defaultData = [];
          
          if (filename === 'students.json') {
            defaultData = [
              { id: 1, name: "Student One", student_id: "ST001", level: 1, department: "Computer Science", photos: [] },
              { id: 2, name: "Student Two", student_id: "ST002", level: 2, department: "Information Technology", photos: [] }
            ];
          } else if (filename === 'subjects.json') {
            defaultData = [
              { id: 1, name: "Mathematics", doctor_id: 1, doctor_name: "Dr. Ahmed" },
              { id: 2, name: "Physics", doctor_id: 2, doctor_name: "Dr. Sara" }
            ];
          } else if (filename === 'locations.json') {
            defaultData = [
              { id: 1, name: "Room 101", capacity: 50 },
              { id: 2, name: "Room 102", capacity: 60 },
              { id: 3, name: "Lab 1", capacity: 30 }
            ];
          } else if (filename === 'timeslots.json') {
            defaultData = [
              { id: 1, start: "08:00", end: "09:30", display: "08:00 - 09:30" },
              { id: 2, start: "09:45", end: "11:15", display: "09:45 - 11:15" },
              { id: 3, start: "11:30", end: "13:00", display: "11:30 - 13:00" }
            ];
          } else if (filename === 'recyclebin.json') {
            defaultData = [];
          }
          
          fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
          console.log(`   ✅ Created default data for ${filename} (${defaultData.length} records)`);
        }
      } catch (error) {
        console.error(`   ❌ Error checking ${filename}:`, error);
      }
    }
  });
}

// Load all data
let users = loadJSON('users.json');
let students = loadJSON('students.json');
let doctors = loadJSON('doctors.json');
let teachingAssistants = loadJSON('teaching_assistants.json');  // أضف هذا السطر
let subjects = loadJSON('subjects.json');
let lectures = loadJSON('lectures.json');
let departments = loadJSON('departments.json');
let locations = loadJSON('locations.json');
let timeslots = loadJSON('timeslots.json');
let days = loadJSON('days.json');
let recycleBin = loadJSON('recyclebin.json');

// إذا كان الملف غير موجود، أنشئ مصفوفة فارغة
if (!recycleBin) recycleBin = [];

// === دالة لتسجيل عملية في الـ Recycle Bin ===
function logToRecycleBin(action, entityType, entityId, oldData, newData, comment, userId, username) {
  const logEntry = {
    id: recycleBin.length ? Math.max(...recycleBin.map(r => r.id)) + 1 : 1,
    action: action, // 'delete' or 'edit'
    entityType: entityType, // 'student', 'doctor', 'subject', 'lecture', etc.
    entityId: entityId,
    oldData: oldData,
    newData: newData,
    comment: comment,
    userId: userId,
    username: username,
    timestamp: new Date().toISOString(),
    status: 'pending', // 'pending', 'confirmed', 'restored'
    confirmedBy: null,
    confirmedAt: null,
    restoredBy: null,
    restoredAt: null
  };
  
  recycleBin.push(logEntry);
  saveJSON('recyclebin.json', recycleBin);
  
  console.log(`📝 Recycle Bin: ${action} by ${username} on ${entityType}#${entityId}`);
  return logEntry;
}

//==========sddsdsdsdsdssdsdsdsdsdsdsaddassadsadsadasasd======================




// === RESTORE ROUTE (النسخة المحسنة) ===
app.post('/api/restore', authenticateToken, authorizeEntity('system', 'manage'), upload.single('backup'), async (req, res) => {
  console.log('=== 🗂️ RESTORE PROCESS STARTED ===');
  
  if (!req.file) {
    return res.status(400).json({ error: 'No backup file uploaded' });
  }

  const originalName = req.file.originalname || '';
  console.log('📄 File:', originalName);
  
  if (!originalName.toLowerCase().endsWith('.zip')) {
    fs.unlinkSync(req.file.path);
    return res.status(400).json({ error: 'Only .zip files are allowed' });
  }

  const zipPath = req.file.path;
  console.log('📦 Temp zip path:', zipPath);

  let tempBackupDir = null;

  try {
    // 1. إنشاء نسخة احتياطية سريعة للبيانات الحالية
    const backupTimestamp = new Date().toISOString().replace(/[:.]/g, '-');
    tempBackupDir = path.join(__dirname, 'temp_restore_backup_' + backupTimestamp);
    
    if (fs.existsSync(DB_DIR)) {
      fs.cpSync(DB_DIR, tempBackupDir, { recursive: true });
      console.log('💾 Temporary backup created at:', tempBackupDir);
    }

    // 2. حذف مجلد database بالكامل
    console.log('🗑️ Deleting old database folder...');
    if (fs.existsSync(DB_DIR)) {
      fs.rmSync(DB_DIR, { recursive: true, force: true });
      console.log('✅ Old database folder deleted');
    }

    // 3. استخراج الـ ZIP إلى المجلد الرئيسي
    console.log('📂 Extracting ZIP to root directory...');
    
    await new Promise((resolve, reject) => {
      fs.createReadStream(zipPath)
        .pipe(unzipper.Extract({ path: __dirname }))
        .on('close', () => {
          console.log('✅ Extraction completed');
          resolve();
        })
        .on('error', (err) => {
          console.error('❌ Extraction error:', err);
          reject(err);
        });
    });

    // 4. البحث عن مجلد database في عدة أماكن محتملة
    console.log('🔍 Looking for database folder...');
    
    let foundDatabaseDir = null;
    const possiblePaths = [
      path.join(__dirname, 'database'),          // المجلد الرئيسي
      path.join(__dirname, 'database/database'), // داخل مجلد فرعي
      path.join(__dirname, 'backup/database'),   // داخل مجلد backup
      __dirname                                  // قد تكون الملفات في الجذر
    ];
    
    for (const possiblePath of possiblePaths) {
      if (fs.existsSync(possiblePath)) {
        console.log(`✅ Found database at: ${possiblePath}`);
        foundDatabaseDir = possiblePath;
        break;
      }
    }
    
    if (!foundDatabaseDir) {
      // البحث عن أي مجلد يحتوي على ملفات JSON
      const allDirs = fs.readdirSync(__dirname).filter(item => {
        const fullPath = path.join(__dirname, item);
        return fs.statSync(fullPath).isDirectory();
      });
      
      for (const dir of allDirs) {
        const dirPath = path.join(__dirname, dir);
        const files = fs.readdirSync(dirPath);
        const jsonFiles = files.filter(f => f.endsWith('.json'));
        
        if (jsonFiles.length > 0) {
          console.log(`✅ Found ${jsonFiles.length} JSON files in: ${dir}`);
          foundDatabaseDir = dirPath;
          break;
        }
      }
    }
    
    if (!foundDatabaseDir) {
      throw new Error('No database folder or JSON files found in backup');
    }

    // 5. إذا كان مجلد database داخل مجلد آخر، انقله للمكان الصحيح
    if (foundDatabaseDir !== DB_DIR) {
      console.log(`🔄 Moving database from ${foundDatabaseDir} to ${DB_DIR}...`);
      
      // إنشاء مجلد database الهدف
      fs.mkdirSync(DB_DIR, { recursive: true });
      
      // نسخ جميع الملفات
      const filesToCopy = fs.readdirSync(foundDatabaseDir);
      console.log(`📋 Files to copy:`, filesToCopy);
      
      for (const file of filesToCopy) {
        const sourcePath = path.join(foundDatabaseDir, file);
        const destPath = path.join(DB_DIR, file);
        
        if (fs.statSync(sourcePath).isDirectory()) {
          // نسخ المجلدات بشكل متكرر
          fs.cpSync(sourcePath, destPath, { recursive: true });
        } else {
          // نسخ الملفات
          fs.copyFileSync(sourcePath, destPath);
        }
        console.log(`✅ Copied: ${file}`);
      }
      
      // حذف المصدر
      fs.rmSync(foundDatabaseDir, { recursive: true, force: true });
      console.log(`🗑️ Cleaned up source directory`);
    }

    // 6. تشغيل فحص وإصلاح الملفات الفارغة
    console.log('🔧 Running file fix check...');
    fixEmptyFiles();

    // 7. التحقق من وجود جميع الملفات الأساسية
    console.log('🔎 Verifying essential files...');
    const essentialFiles = [
      'students.json',
      'doctors.json', 
      'subjects.json',
      'lectures.json',
      'users.json',
      'departments.json',
      'locations.json',
      'timeslots.json',
      'days.json',
      'recyclebin.json'
    ];
    
    const missingFiles = [];
    const existingFiles = fs.readdirSync(DB_DIR);
    console.log('📁 Files in database folder:', existingFiles);
    
    for (const essentialFile of essentialFiles) {
      if (!existingFiles.includes(essentialFile)) {
        missingFiles.push(essentialFile);
        console.warn(`⚠️ Missing: ${essentialFile}`);
      } else {
        console.log(`✅ Found: ${essentialFile}`);
      }
    }
    
    if (missingFiles.length > 0) {
      console.log(`⚠️ Creating missing files: ${missingFiles.join(', ')}`);
      
      for (const missingFile of missingFiles) {
        const filePath = path.join(DB_DIR, missingFile);
        fs.writeFileSync(filePath, '[]');
        console.log(`✅ Created empty: ${missingFile}`);
      }
    }

    // 8. التحقق من محتوى كل ملف JSON
    console.log('📁 Checking each JSON file content after restore:');
    
    const jsonFiles = ['students.json', 'subjects.json', 'locations.json', 'doctors.json', 'lectures.json', 'recyclebin.json'];
    jsonFiles.forEach(file => {
      const filePath = path.join(DB_DIR, file);
      if (fs.existsSync(filePath)) {
        try {
          const content = fs.readFileSync(filePath, 'utf8');
          const data = JSON.parse(content);
          console.log(`   ${file}: ${data.length} records`);
          
          if (data.length === 0) {
            console.warn(`   ⚠️ WARNING: ${file} is EMPTY!`);
          }
        } catch (error) {
          console.error(`   ❌ Error reading ${file}:`, error.message);
        }
      } else {
        console.warn(`   ⚠️ ${file} does NOT exist!`);
      }
    });

    // 9. إعادة تحميل البيانات في الذاكرة
    console.log('🔄 Reloading all data in memory...');
    
    users = loadJSON('users.json');
    students = loadJSON('students.json');
    doctors = loadJSON('doctors.json');
    subjects = loadJSON('subjects.json');
    lectures = loadJSON('lectures.json');
    departments = loadJSON('departments.json');
    locations = loadJSON('locations.json');
    timeslots = loadJSON('timeslots.json');
    days = loadJSON('days.json');
    recycleBin = loadJSON('recyclebin.json');
    
    // التحقق من التحميل
    const loadedData = {
      users: users.length,
      students: students.length,
      doctors: doctors.length,
      subjects: subjects.length,
      lectures: lectures.length,
      departments: departments.length,
      locations: locations.length,
      timeslots: timeslots.length,
      days: days.length,
      recycleBin: recycleBin.length
    };
    
    console.log('📊 Loaded data counts:', loadedData);

    // 10. حذف الملف المؤقت
    fs.unlinkSync(zipPath);
    console.log('🗑️ Temp zip deleted');

    // 11. تنظيف أي ملفات JSON متبقية في المجلد الرئيسي
    console.log('🧹 Cleaning up stray JSON files in root...');
    const rootFiles = fs.readdirSync(__dirname);
    rootFiles.forEach(file => {
      if (file.endsWith('.json') && file !== 'package.json') {
        const filePath = path.join(__dirname, file);
        console.log(`Moving ${file} to database folder...`);
        
        const targetPath = path.join(DB_DIR, file);
        fs.renameSync(filePath, targetPath);
      }
    });

    // 12. تنظيف النسخة الاحتياطية المؤقتة
    if (tempBackupDir && fs.existsSync(tempBackupDir)) {
      fs.rmSync(tempBackupDir, { recursive: true, force: true });
      console.log('🗑️ Temporary backup cleaned');
    }

    console.log('✅ === RESTORE PROCESS COMPLETED ===');
    
    res.json({ 
      message: 'Database restored successfully with all files',
      stats: loadedData,
      files: existingFiles,
      missingFiles: missingFiles
    });

  } catch (error) {
    console.error('❌ RESTORE FAILED:', error);
    
    // محاولة الاستعادة من النسخة الاحتياطية المؤقتة
    try {
      if (tempBackupDir && fs.existsSync(tempBackupDir)) {
        console.log('🔄 Attempting emergency rollback...');
        
        if (fs.existsSync(DB_DIR)) {
          fs.rmSync(DB_DIR, { recursive: true, force: true });
        }
        
        fs.mkdirSync(DB_DIR, { recursive: true });
        fs.cpSync(tempBackupDir, DB_DIR, { recursive: true });
        
        // إعادة التحميل بعد الـ rollback
        users = loadJSON('users.json');
        students = loadJSON('students.json');
        doctors = loadJSON('doctors.json');
        subjects = loadJSON('subjects.json');
        lectures = loadJSON('lectures.json');
        recycleBin = loadJSON('recyclebin.json');
        
        console.log('✅ Emergency rollback completed');
      }
    } catch (rollbackError) {
      console.error('❌ Rollback also failed:', rollbackError);
    }
    
    // تنظيف
    if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
    if (tempBackupDir && fs.existsSync(tempBackupDir)) {
      fs.rmSync(tempBackupDir, { recursive: true, force: true });
    }
    
    res.status(500).json({ 
      error: 'Restore failed',
      details: error.message,
      stack: error.stack
    });
  }
});

// === JSON PARSER AFTER ALL UPLOAD ROUTES ===
app.use(express.json());

// === LOGIN ===
app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '8h' });

  res.json({ token, user: { username: user.username, role: user.role } });

  // Track login and register session
const sessionData = {
  sessionId: `session_${Date.now()}_${Math.random().toString(36).substr(2, 8)}`,
  userId: user.id,
  username: user.username,
  role: user.role,
  page: user.role === 'admin' ? 'Admin Panel' : user.role === 'doctor' ? 'Doctor Portal' : user.role === 'student' ? 'Student Portal' : 'Dashboard',
  ip: req.ip,
  startTime: new Date().toISOString(),
  lastHeartbeat: new Date().toISOString(),
  isActive: true
};
if (!global.activeSessionsStore) global.activeSessionsStore = [];
global.activeSessionsStore.push(sessionData);

// Log login event
const logEntry = {
  id: Date.now(),
  timestamp: new Date().toISOString(),
  level: 'info',
  message: 'User logged in',
  details: `User ${user.username} (${user.role}) logged in from ${req.ip}`,
  user: user.username,
  ip: req.ip
};
const logsPath = path.join(DB_DIR, 'system_logs.json');
let logs = [];
if (fs.existsSync(logsPath)) {
  try { logs = JSON.parse(fs.readFileSync(logsPath, 'utf8')); } catch (e) {}
}
logs.push(logEntry);
if (logs.length > 2000) logs = logs.slice(-2000);
fs.writeFileSync(logsPath, JSON.stringify(logs, null, 2));

});

// === GET CURRENT DATA STATS ===
app.get('/api/stats', authenticateToken, (req, res) => {
  const stats = {
    users: users.length,
    students: students.length,
    doctors: doctors.length,
    subjects: subjects.length,
    lectures: lectures.length,
    departments: departments.length,
    locations: locations.length,
    timeslots: timeslots.length,
    days: days.length,
    recycleBin: recycleBin.length
  };
  res.json(stats);
});

// === GET FILE CONTENTS ===
app.get('/api/file-contents/:filename', authenticateToken, (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(DB_DIR, filename);
  
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: `File ${filename} not found` });
  }
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    res.json({
      filename: filename,
      exists: true,
      records: data.length,
      sample: data.length > 0 ? data[0] : null,
      fullContent: data
    });
  } catch (error) {
    res.status(500).json({ 
      error: `Error reading ${filename}`,
      details: error.message 
    });
  }
});

// === GET ALL FILES STATUS ===
app.get('/api/files-status', authenticateToken, (req, res) => {
  const files = fs.readdirSync(DB_DIR).filter(f => f.endsWith('.json'));
  
  const status = files.map(file => {
    const filePath = path.join(DB_DIR, file);
    const stats = fs.statSync(filePath);
    
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      
      return {
        name: file,
        size: stats.size,
        modified: stats.mtime,
        records: data.length,
        isEmpty: data.length === 0,
        isValid: true
      };
    } catch (error) {
      return {
        name: file,
        size: stats.size,
        modified: stats.mtime,
        records: 0,
        isEmpty: true,
        isValid: false,
        error: error.message
      };
    }
  });
  
  // إضافة الملفات المفقودة
  const requiredFiles = [
    'students.json', 'doctors.json', 'subjects.json', 
    'lectures.json', 'users.json', 'departments.json',
    'locations.json', 'timeslots.json', 'days.json',
    'recyclebin.json'
  ];
  
  const missingFiles = requiredFiles.filter(reqFile => 
    !files.includes(reqFile)
  );
  
  res.json({
    directory: DB_DIR,
    totalFiles: files.length,
    files: status,
    missingFiles: missingFiles,
    hasAllRequiredFiles: missingFiles.length === 0
  });
});

// === INITIALIZE DEFAULT FILES ===
app.post('/api/init-defaults', authenticateToken, authorizeEntity('system', 'manage'), (req, res) => {
  console.log('🔄 Initializing default data files...');
  
  const defaultFiles = {
    'students.json': [
      { id: 1, name: "John Doe", student_id: "ST001", level: 1, department: "Computer Science", photos: [] },
      { id: 2, name: "Jane Smith", student_id: "ST002", level: 2, department: "Information Technology", photos: [] },
      { id: 3, name: "Ahmed Mohamed", student_id: "ST003", level: 3, department: "Software Engineering", photos: [] }
    ],
    'subjects.json': [
      { id: 1, name: "Mathematics", doctor_id: 1, doctor_name: "Dr. Ahmed" },
      { id: 2, name: "Physics", doctor_id: 2, doctor_name: "Dr. Sara" },
      { id: 3, name: "Programming", doctor_id: 3, doctor_name: "Dr. Ali" }
    ],
    'locations.json': [
      { id: 1, name: "Main Hall", capacity: 100 },
      { id: 2, name: "Lab 1", capacity: 30 },
      { id: 3, name: "Room 201", capacity: 50 },
      { id: 4, name: "Auditorium", capacity: 200 }
    ],
    'timeslots.json': [
      { id: 1, start: "08:00", end: "09:30", display: "08:00 - 09:30" },
      { id: 2, start: "09:45", end: "11:15", display: "09:45 - 11:15" },
      { id: 3, start: "11:30", end: "13:00", display: "11:30 - 13:00" },
      { id: 4, start: "13:30", end: "15:00", display: "13:30 - 15:00" }
    ],
    'recyclebin.json': []
  };
  
  Object.entries(defaultFiles).forEach(([filename, data]) => {
    const filePath = path.join(DB_DIR, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log(`✅ Created ${filename} with ${data.length} records`);
  });
  
  // إعادة تحميل البيانات في الذاكرة
  students = loadJSON('students.json');
  subjects = loadJSON('subjects.json');
  locations = loadJSON('locations.json');
  timeslots = loadJSON('timeslots.json');
  recycleBin = loadJSON('recyclebin.json');
  
  res.json({ 
    message: 'Default files initialized',
    stats: {
      students: students.length,
      subjects: subjects.length,
      locations: locations.length,
      timeslots: timeslots.length,
      recycleBin: recycleBin.length
    }
  });
});

// === STUDENTS ===
app.get('/api/students', authenticateToken, authorizeEntity('students', 'view'), (req, res) => res.json(students));

app.post('/api/students', authenticateToken, authorizeEntity('students', 'add'), (req, res) => {
  const newStudent = { id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1, ...req.body };
  students.push(newStudent);
  saveJSON('students.json', students);
  res.json(newStudent);
});

// تعديل دالة PUT للطلاب في server.js
app.put('/api/students/:id', authenticateToken, authorizeEntity('students', 'edit'), (req, res) => {
  const id = parseInt(req.params.id);
  const oldStudent = students.find(s => s.id === id);
  
  if (!oldStudent) {
    return res.status(404).json({ error: 'Student not found' });
  }
  
  // دمج البيانات القديمة مع الجديدة مع الحفاظ على face_data
  const updatedStudent = { 
    ...oldStudent, 
    ...req.body,
    // التأكد من وجود face_data
    face_data: req.body.face_data || oldStudent.face_data || {
      has_face: false,
      photos: [],
      descriptors: [],
      updated_at: null
    }
  };
  
  // تحديث الطالب
  students = students.map(s => s.id === id ? updatedStudent : s);
  saveJSON('students.json', students);
  
  console.log(`✅ Student ${id} updated successfully`);
  res.json(updatedStudent);
});

app.delete('/api/students/:id', authenticateToken, authorizeEntity('students', 'delete'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);
  
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  
  // تسجيل في الـ Recycle Bin قبل الحذف
  logToRecycleBin(
    'delete',
    'student',
    id,
    student,
    null,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  // حذف الطالب
  students = students.filter(s => s.id !== id);
  saveJSON('students.json', students);
  
  res.json({ 
    message: 'Student deleted and logged to recycle bin',
    requiresConfirmation: true
  });
});

// === DOCTORS ===
app.get('/api/doctors', authenticateToken, authorizeEntity('doctors', 'view'), (req, res) => res.json(doctors));

app.post('/api/doctors', authenticateToken, authorizeEntity('doctors', 'add'), (req, res) => {
  const newDoctor = { id: doctors.length ? Math.max(...doctors.map(d => d.id)) + 1 : 1, ...req.body };
  doctors.push(newDoctor);
  saveJSON('doctors.json', doctors);
  res.json(newDoctor);
});

app.put('/api/doctors/:id', authenticateToken, authorizeEntity('doctors', 'edit'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const oldDoctor = doctors.find(d => d.id === id);
  
  if (!oldDoctor) {
    return res.status(404).json({ error: 'Doctor not found' });
  }
  
  const newDoctor = { ...oldDoctor, ...req.body };
  
  logToRecycleBin(
    'edit',
    'doctor',
    id,
    oldDoctor,
    newDoctor,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  doctors = doctors.map(d => d.id === id ? newDoctor : d);
  saveJSON('doctors.json', doctors);
  
  res.json({ 
    message: 'Doctor updated and logged to recycle bin',
    requiresConfirmation: true
  });
});

app.delete('/api/doctors/:id', authenticateToken, authorizeEntity('doctors', 'delete'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const doctor = doctors.find(d => d.id === id);
  
  if (!doctor) {
    return res.status(404).json({ error: 'Doctor not found' });
  }
  
  logToRecycleBin(
    'delete',
    'doctor',
    id,
    doctor,
    null,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  doctors = doctors.filter(d => d.id !== id);
  saveJSON('doctors.json', doctors);
  
  res.json({ 
    message: 'Doctor deleted and logged to recycle bin',
    requiresConfirmation: true
  });
});

// === SUBJECTS ROUTES - MODIFIED ===
app.get('/api/subjects', authenticateToken, authorizeEntity('subjects', 'view'), (req, res) => {
  const enriched = subjects.map(s => ({
    ...s,
    doctor_name: doctors.find(d => d.id === s.doctor_id)?.name || 'Not Assigned'
  }));
  res.json(enriched);
});

app.post('/api/subjects', authenticateToken, authorizeEntity('subjects', 'add'), (req, res) => {
  const { code, name, doctor_id, level, semester } = req.body;
  
  if (!code || !name || !doctor_id || !level || !semester) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  const newSubject = { 
    id: subjects.length ? Math.max(...subjects.map(s => s.id)) + 1 : 1,
    code,
    name,
    doctor_id,
    level,
    semester,
    doctor_name: doctors.find(d => d.id === doctor_id)?.name || 'Not Assigned'
  };
  
  subjects.push(newSubject);
  saveJSON('subjects.json', subjects);
  res.json(newSubject);
});

app.put('/api/subjects/:id', authenticateToken, authorizeEntity('subjects', 'edit'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const oldSubject = subjects.find(s => s.id === id);
  
  if (!oldSubject) {
    return res.status(404).json({ error: 'Subject not found' });
  }
  
  const newSubject = { ...oldSubject, ...req.body };
  
  logToRecycleBin(
    'edit',
    'subject',
    id,
    oldSubject,
    newSubject,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  subjects = subjects.map(s => s.id === id ? newSubject : s);
  saveJSON('subjects.json', subjects);
  
  res.json({ 
    message: 'Subject updated and logged to recycle bin',
    requiresConfirmation: true
  });
});

app.delete('/api/subjects/:id', authenticateToken, authorizeEntity('subjects', 'delete'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const subject = subjects.find(s => s.id === id);
  
  if (!subject) {
    return res.status(404).json({ error: 'Subject not found' });
  }
  
  logToRecycleBin(
    'delete',
    'subject',
    id,
    subject,
    null,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  subjects = subjects.filter(s => s.id !== id);
  saveJSON('subjects.json', subjects);
  
  res.json({ 
    message: 'Subject deleted and logged to recycle bin',
    requiresConfirmation: true
  });
});

// === LECTURES ===
app.get('/api/lectures', authenticateToken, authorizeEntity('lectures', 'view'), (req, res) => res.json(lectures));

app.post('/api/lectures', authenticateToken, authorizeEntity('lectures', 'add'), (req, res) => {
  const newLecture = { id: lectures.length ? Math.max(...lectures.map(l => l.id)) + 1 : 1, ...req.body };
  lectures.push(newLecture);
  saveJSON('lectures.json', lectures);
  res.json(newLecture);
});

app.put('/api/lectures/:id', authenticateToken, authorizeEntity('lectures', 'edit'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const oldLecture = lectures.find(l => l.id === id);
  
  if (!oldLecture) {
    return res.status(404).json({ error: 'Lecture not found' });
  }
  
  const newLecture = { ...oldLecture, ...req.body };
  
  logToRecycleBin(
    'edit',
    'lecture',
    id,
    oldLecture,
    newLecture,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  lectures = lectures.map(l => l.id === id ? newLecture : l);
  saveJSON('lectures.json', lectures);
  
  res.json({ 
    message: 'Lecture updated and logged to recycle bin',
    requiresConfirmation: true
  });
});

app.delete('/api/lectures/:id', authenticateToken, authorizeEntity('lectures', 'delete'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const lecture = lectures.find(l => l.id === id);
  
  if (!lecture) {
    return res.status(404).json({ error: 'Lecture not found' });
  }
  
  logToRecycleBin(
    'delete',
    'lecture',
    id,
    lecture,
    null,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  lectures = lectures.filter(l => l.id !== id);
  saveJSON('lectures.json', lectures);
  
  res.json({ 
    message: 'Lecture deleted and logged to recycle bin',
    requiresConfirmation: true
  });
});

// === DEPARTMENTS ===
app.get('/api/departments', authenticateToken, authorizeEntity('departments', 'view'), (req, res) => res.json(departments));
app.post('/api/departments', authenticateToken, authorizeEntity('departments', 'add'), (req, res) => {
  const newDept = { id: departments.length ? Math.max(...departments.map(d => d.id)) + 1 : 1, ...req.body };
  departments.push(newDept);
  saveJSON('departments.json', departments);
  res.json(newDept);
});
app.put('/api/departments/:id', authenticateToken, authorizeEntity('departments', 'edit'), (req, res) => {
  const id = parseInt(req.params.id);
  departments = departments.map(d => d.id === id ? { ...d, ...req.body } : d);
  saveJSON('departments.json', departments);
  res.json({ message: 'Updated' });
});
app.delete('/api/departments/:id', authenticateToken, authorizeEntity('departments', 'delete'), (req, res) => {
  const id = parseInt(req.params.id);
  departments = departments.filter(d => d.id !== id);
  saveJSON('departments.json', departments);
  res.json({ message: 'Deleted' });
});

// === LOCATIONS ===
app.get('/api/locations', authenticateToken, authorizeEntity('locations', 'view'), (req, res) => res.json(locations));
app.post('/api/locations', authenticateToken, authorizeEntity('locations', 'add'), (req, res) => {
  const newLoc = { id: locations.length ? Math.max(...locations.map(l => l.id)) + 1 : 1, ...req.body };
  locations.push(newLoc);
  saveJSON('locations.json', locations);
  res.json(newLoc);
});
app.put('/api/locations/:id', authenticateToken, authorizeEntity('locations', 'edit'), (req, res) => {
  const id = parseInt(req.params.id);
  locations = locations.map(l => l.id === id ? { ...l, ...req.body } : l);
  saveJSON('locations.json', locations);
  res.json({ message: 'Updated' });
});
app.delete('/api/locations/:id', authenticateToken, authorizeEntity('locations', 'delete'), (req, res) => {
  const id = parseInt(req.params.id);
  locations = locations.filter(l => l.id !== id);
  saveJSON('locations.json', locations);
  res.json({ message: 'Deleted' });
});

// === TIMESLOTS ===
app.get('/api/timeslots', authenticateToken, authorizeEntity('timeslots', 'view'), (req, res) => res.json(timeslots));
app.post('/api/timeslots', authenticateToken, authorizeEntity('timeslots', 'add'), (req, res) => {
  const newSlot = { id: timeslots.length ? Math.max(...timeslots.map(t => t.id)) + 1 : 1, ...req.body };
  timeslots.push(newSlot);
  saveJSON('timeslots.json', timeslots);
  res.json(newSlot);
});
app.put('/api/timeslots/:id', authenticateToken, authorizeEntity('timeslots', 'edit'), (req, res) => {
  const id = parseInt(req.params.id);
  timeslots = timeslots.map(t => t.id === id ? { ...t, ...req.body } : t);
  saveJSON('timeslots.json', timeslots);
  res.json({ message: 'Updated' });
});
app.delete('/api/timeslots/:id', authenticateToken, authorizeEntity('timeslots', 'delete'), (req, res) => {
  const id = parseInt(req.params.id);
  timeslots = timeslots.filter(t => t.id !== id);
  saveJSON('timeslots.json', timeslots);
  res.json({ message: 'Deleted' });
});

// === DAYS ===
app.get('/api/days', authenticateToken, authorizeEntity('days', 'view'), (req, res) => res.json(days));
app.post('/api/days', authenticateToken, authorizeEntity('days', 'add'), (req, res) => {
  const newDay = req.body.day;
  if (newDay && !days.includes(newDay)) {
    days.push(newDay);
    saveJSON('days.json', days);
  }
  res.json(days);
});
app.delete('/api/days/:day', authenticateToken, authorizeEntity('days', 'delete'), (req, res) => {
  const day = req.params.day;
  days = days.filter(d => d !== day);
  saveJSON('days.json', days);
  res.json({ message: 'Day removed successfully' });
});

// === USERS ===
app.get('/api/users', authenticateToken, (req, res) => {
  const safeUsers = users.map(u => ({ 
    id: u.id, 
    username: u.username, 
    role: u.role,
    hasCustomPermissions: u.permissions !== undefined && Object.keys(u.permissions || {}).length > 0
  }));
  res.json(safeUsers);
});

app.post('/api/users', authenticateToken, authorizeEntity('users', 'add'), (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || !role) return res.status(400).json({ error: 'All fields required' });
  if (users.some(u => u.username === username)) return res.status(400).json({ error: 'Username already exists' });

  const newUser = { id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1, username, password, role };
  users.push(newUser);
  saveJSON('users.json', users);
  res.json({ message: 'User created successfully' });
});

app.put('/api/users/:id', authenticateToken, authorizeEntity('users', 'edit'), (req, res) => {
  const id = parseInt(req.params.id);
  const { username, password, role } = req.body;
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  if (username && username !== user.username && users.some(u => u.username === username)) return res.status(400).json({ error: 'Username already exists' });

  if (username) user.username = username;
  if (password) user.password = password;
  if (role) user.role = role;

  saveJSON('users.json', users);
  res.json({ message: 'User updated successfully' });
});

app.delete('/api/users/:id', authenticateToken, authorizeEntity('users', 'delete'), (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const adminsCount = users.filter(u => u.role === 'admin' || u.role === 'it').length;
  if ((user.role === 'admin' || user.role === 'it') && adminsCount === 1) {
    return res.status(403).json({ error: 'Cannot delete the last admin/it user' });
  }

  users = users.filter(u => u.id !== id);
  saveJSON('users.json', users);
  res.json({ message: 'User deleted successfully' });
});

// === BACKUP ===
app.post('/api/backup', authenticateToken, authorizeEntity('system', 'manage'), (req, res) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupName = `backup_${timestamp}.zip`;
  const backupPath = path.join(BACKUPS_DIR, backupName);

  const output = fs.createWriteStream(backupPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  output.on('close', () => {
    console.log(`✅ Backup created: ${backupName} (${archive.pointer()} bytes)`);
    
    // تسجيل تفاصيل الملفات في الـ backup
    const files = fs.readdirSync(DB_DIR).filter(f => f.endsWith('.json'));
    console.log('📁 Files included in backup:', files);
    
    // تسجيل عدد السجلات في كل ملف
    files.forEach(file => {
      const filePath = path.join(DB_DIR, file);
      try {
        const content = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(content);
        console.log(`   ${file}: ${data.length} records`);
      } catch (error) {
        console.error(`   Error reading ${file}:`, error);
      }
    });
    
    res.json({ 
      message: 'Backup created successfully', 
      filename: backupName,
      stats: {
        files: files.length,
        timestamp: new Date().toISOString()
      }
    });
  });

  archive.on('error', err => {
    console.error('❌ Backup error:', err);
    res.status(500).json({ error: 'Backup failed: ' + err.message });
  });
  
  archive.pipe(output);
  
  // إضافة جميع ملفات JSON من مجلد database
  const jsonFiles = fs.readdirSync(DB_DIR).filter(file => file.endsWith('.json'));
  
  if (jsonFiles.length === 0) {
    console.warn('⚠️ No JSON files found in database folder!');
  }
  
  jsonFiles.forEach(file => {
    const filePath = path.join(DB_DIR, file);
    archive.file(filePath, { name: `database/${file}` });
    console.log(`📦 Adding to backup: ${file}`);
  });
  
  archive.finalize();
});

// === HEALTH CHECK ===
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK',
    timestamp: new Date().toISOString(),
    database: {
      directory: DB_DIR,
      exists: fs.existsSync(DB_DIR),
      files: fs.existsSync(DB_DIR) ? fs.readdirSync(DB_DIR).filter(f => f.endsWith('.json')).length : 0
    }
  });
});

// GET BACKUPS LIST - بدون توكن
app.get('/api/backups', (req, res) => {
  console.log('📦 Backups list requested from:', req.ip);
  
  try {
    if (!fs.existsSync(BACKUPS_DIR)) {
      return res.json([]);
    }
    
    const backupFiles = fs.readdirSync(BACKUPS_DIR).filter(f => f.endsWith('.zip'));
    const backups = backupFiles.map(file => {
      const filePath = path.join(BACKUPS_DIR, file);
      const stats = fs.statSync(filePath);
      return {
        name: file,
        size: stats.size,
        created: stats.birthtime,
        modified: stats.mtime,
        type: file.includes('auto') ? 'auto' : 'manual'
      };
    }).sort((a, b) => new Date(b.created) - new Date(a.created));
    
    res.json(backups);
  } catch (error) {
    console.error('Error listing backups:', error);
    res.status(500).json({ error: 'Failed to list backups' });
  }
});

// GET DATABASE INFO - بدون توكن
app.get('/api/database-info', (req, res) => {
  console.log('📁 Database info requested from:', req.ip);
  
  const info = {
    directory: DB_DIR,
    exists: fs.existsSync(DB_DIR),
    files: []
  };
  
  if (fs.existsSync(DB_DIR)) {
    const files = fs.readdirSync(DB_DIR);
    info.files = files.map(file => {
      const filePath = path.join(DB_DIR, file);
      const stats = fs.existsSync(filePath) ? fs.statSync(filePath) : null;
      return {
        name: file,
        exists: fs.existsSync(filePath),
        size: stats ? stats.size : 0,
        modified: stats ? stats.mtime : null
      };
    });
  }
  
  res.json(info);
});

// === GET CURRENT USER INFO ===
// GET: معلومات المستخدم الحالي
app.get('/api/users/me', authenticateToken, (req, res) => {
  const userId = req.user.id;
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // بناء الصلاحيات الكاملة
  const permissions = {};
  ALL_PERMISSION_KEYS.forEach(key => {
    if (user.permissions && user.permissions[key] !== undefined) {
      permissions[key] = user.permissions[key];
    } else {
      permissions[key] = getDefaultPermission(key, user.role);
    }
  });
  
  const safeUser = {
    id: user.id,
    username: user.username,
    role: user.role,
    permissions: permissions
  };
  
  console.log('Returning current user:', safeUser);
  res.json(safeUser);
});

// === GET USER PERMISSIONS ===
// GET: جلب صلاحيات مستخدم معين
app.get('/api/users/:id/permissions', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // بناء كائن الصلاحيات الكامل
  const permissions = {};
  
  ALL_PERMISSION_KEYS.forEach(key => {
    if (user.permissions && user.permissions[key] !== undefined) {
      permissions[key] = user.permissions[key];
    } else {
      permissions[key] = getDefaultPermission(key, user.role);
    }
  });
  
  console.log(`Returning permissions for ${user.username}:`, permissions);
  
  res.json({
    id: user.id,
    userId: user.id,
    username: user.username,
    role: user.role,
    permissions: permissions
  });
});

// === UPDATE USER PERMISSIONS ===
// PUT: تحديث صلاحيات مستخدم
app.put('/api/users/:id/permissions', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const { permissions } = req.body;
  
  if (!permissions || typeof permissions !== 'object') {
    return res.status(400).json({ error: 'Invalid permissions object' });
  }
  
  // تخزين الصلاحيات المخصصة فقط (التي تختلف عن الافتراضية)
  const customPermissions = {};
  
  Object.entries(permissions).forEach(([key, value]) => {
    const defaultValue = getDefaultPermission(key, users[userIndex].role);
    if (value !== defaultValue) {
      customPermissions[key] = value;
    }
  });
  
  // تحديث المستخدم
  if (Object.keys(customPermissions).length > 0) {
    users[userIndex].permissions = customPermissions;
  } else {
    delete users[userIndex].permissions;
  }
  
  saveJSON('users.json', users);
  
  // بناء الرد
  const updatedPermissions = {};
  ALL_PERMISSION_KEYS.forEach(key => {
    if (users[userIndex].permissions && users[userIndex].permissions[key] !== undefined) {
      updatedPermissions[key] = users[userIndex].permissions[key];
    } else {
      updatedPermissions[key] = getDefaultPermission(key, users[userIndex].role);
    }
  });
  
  console.log(`✅ Permissions updated for ${users[userIndex].username}:`, updatedPermissions);
  
  res.json({
    success: true,
    message: 'Permissions updated successfully',
    user: {
      id: users[userIndex].id,
      username: users[userIndex].username,
      role: users[userIndex].role,
      permissions: updatedPermissions
    }
  });
});

// ============================================
// RECYCLE BIN APIs
// ============================================

// GET: جلب جميع سجلات الـ Recycle Bin
app.get('/api/recyclebin', authenticateToken, (req, res) => {
  // فقط admin و it يمكنهم رؤية الـ Recycle Bin
  if (req.user.role !== 'admin' && req.user.role !== 'it') {
    return res.status(403).json({ error: 'Access denied. Admin/IT only.' });
  }
  
  res.json(recycleBin);
});

// GET: جلب سجل معين
app.get('/api/recyclebin/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'it') {
    return res.status(403).json({ error: 'Access denied. Admin/IT only.' });
  }
  
  const id = parseInt(req.params.id);
  const entry = recycleBin.find(r => r.id === id);
  
  if (!entry) {
    return res.status(404).json({ error: 'Entry not found' });
  }
  
  res.json(entry);
});

// POST: تأكيد عملية (Confirm)
app.post('/api/recyclebin/:id/confirm', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'it') {
    return res.status(403).json({ error: 'Access denied. Admin/IT only.' });
  }
  
  const id = parseInt(req.params.id);
  const entryIndex = recycleBin.findIndex(r => r.id === id);
  
  if (entryIndex === -1) {
    return res.status(404).json({ error: 'Entry not found' });
  }
  
  // تحديث الحالة
  recycleBin[entryIndex].status = 'confirmed';
  recycleBin[entryIndex].confirmedBy = req.user.username;
  recycleBin[entryIndex].confirmedAt = new Date().toISOString();
  
  saveJSON('recyclebin.json', recycleBin);
  
  res.json({ 
    message: 'Entry confirmed successfully',
    entry: recycleBin[entryIndex]
  });
});

// POST: استعادة عملية (Restore)
app.post('/api/recyclebin/:id/restore', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'it') {
    return res.status(403).json({ error: 'Access denied. Admin/IT only.' });
  }
  
  const id = parseInt(req.params.id);
  const entry = recycleBin.find(r => r.id === id);
  
  if (!entry) {
    return res.status(404).json({ error: 'Entry not found' });
  }
  
  // استعادة البيانات حسب نوع العملية
  if (entry.action === 'delete') {
    // استعادة العنصر المحذوف
    switch (entry.entityType) {
      case 'student':
        students.push(entry.oldData);
        saveJSON('students.json', students);
        break;
      case 'doctor':
        doctors.push(entry.oldData);
        saveJSON('doctors.json', doctors);
        break;
      case 'subject':
        subjects.push(entry.oldData);
        saveJSON('subjects.json', subjects);
        break;
      case 'lecture':
        lectures.push(entry.oldData);
        saveJSON('lectures.json', lectures);
        break;
      default:
        return res.status(400).json({ error: 'Unsupported entity type for restore' });
    }
  } else if (entry.action === 'edit') {
    // استعادة النسخة القديمة (التراجع عن التعديل)
    switch (entry.entityType) {
      case 'student':
        students = students.map(s => s.id === entry.entityId ? entry.oldData : s);
        saveJSON('students.json', students);
        break;
      case 'doctor':
        doctors = doctors.map(d => d.id === entry.entityId ? entry.oldData : d);
        saveJSON('doctors.json', doctors);
        break;
      case 'subject':
        subjects = subjects.map(s => s.id === entry.entityId ? entry.oldData : s);
        saveJSON('subjects.json', subjects);
        break;
      case 'lecture':
        lectures = lectures.map(l => l.id === entry.entityId ? entry.oldData : l);
        saveJSON('lectures.json', lectures);
        break;
      default:
        return res.status(400).json({ error: 'Unsupported entity type for restore' });
    }
  }
  
  // تحديث حالة الإدخال
  entry.status = 'restored';
  entry.restoredBy = req.user.username;
  entry.restoredAt = new Date().toISOString();
  
  saveJSON('recyclebin.json', recycleBin);
  
  res.json({ 
    message: 'Entry restored successfully',
    entry: entry
  });
});

// DELETE: حذف سجل من الـ Recycle Bin (تنظيف)
app.delete('/api/recyclebin/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'it') {
    return res.status(403).json({ error: 'Access denied. Admin/IT only.' });
  }
  
  const id = parseInt(req.params.id);
  const entryIndex = recycleBin.findIndex(r => r.id === id);
  
  if (entryIndex === -1) {
    return res.status(404).json({ error: 'Entry not found' });
  }
  
  recycleBin.splice(entryIndex, 1);
  saveJSON('recyclebin.json', recycleBin);
  
  res.json({ message: 'Entry removed from recycle bin' });
});

// GET: تصدير تقرير الـ Recycle Bin
app.get('/api/recyclebin/export', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'it') {
    return res.status(403).json({ error: 'Access denied. Admin/IT only.' });
  }
  
  const { startDate, endDate, action, entityType, status } = req.query;
  
  let filtered = [...recycleBin];
  
  // تطبيق الفلاتر
  if (startDate) {
    filtered = filtered.filter(e => new Date(e.timestamp) >= new Date(startDate));
  }
  
  if (endDate) {
    filtered = filtered.filter(e => new Date(e.timestamp) <= new Date(endDate));
  }
  
  if (action) {
    filtered = filtered.filter(e => e.action === action);
  }
  
  if (entityType) {
    filtered = filtered.filter(e => e.entityType === entityType);
  }
  
  if (status) {
    filtered = filtered.filter(e => e.status === status);
  }
  
  res.json({
    total: filtered.length,
    entries: filtered,
    generatedAt: new Date().toISOString(),
    generatedBy: req.user.username
  });
});
// ============================================
// DOCTOR & TEACHING ASSISTANT LOGIN API
// ============================================
// في endpoint /api/doctor/login
app.post('/api/doctor/login', (req, res) => {
  const { username, password } = req.body || {};
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  // البحث في جدول الأطباء
  const doctor = doctors.find(d => d.username === username && d.password === password);
  
  if (doctor) {
    const token = jwt.sign(
      { 
        id: doctor.id, 
        username: doctor.username, 
        role: 'doctor',
        name: doctor.name,
        userType: 'doctor'
      }, 
      JWT_SECRET, 
      { expiresIn: '8h' }
    );

    return res.json({ 
      token, 
      user: { 
        id: doctor.id,
        username: doctor.username, 
        name: doctor.name,
        email: doctor.email,
        role: 'doctor',
        userType: 'doctor'
      } 
    });
  }

  // البحث في جدول المعيدين
  const teachingAssistant = teachingAssistants.find(ta => ta.username === username && ta.password === password);
  
  if (teachingAssistant) {
    const supervisorDoctor = doctors.find(d => d.id === teachingAssistant.supervisor_doctor_id);
    
    const permissions = getTAPermissions(teachingAssistant.id);

    const token = jwt.sign(
      { 
        id: teachingAssistant.id,
        taId: teachingAssistant.id,
        doctorId: supervisorDoctor.id,
        username: teachingAssistant.username, 
        role: 'teaching-assistant',
        name: teachingAssistant.name,
        supervisorDoctorName: supervisorDoctor.name,
        supervisorDoctorId: supervisorDoctor.id,
        userType: 'teaching-assistant',
        permissions: permissions
      }, 
      JWT_SECRET, 
      { expiresIn: '8h' }
    );

    return res.json({ 
      token, 
      user: { 
        id: teachingAssistant.id,
        taId: teachingAssistant.id,
        doctorId: supervisorDoctor.id,
        username: teachingAssistant.username, 
        name: teachingAssistant.name,
        email: teachingAssistant.email,
        role: 'teaching-assistant',
        userType: 'teaching-assistant',
        supervisorDoctorId: supervisorDoctor.id,
        supervisorDoctorName: supervisorDoctor.name,
        permissions: permissions
      } 
    });
  }

  return res.status(401).json({ error: 'Invalid credentials' });
});
// ============================================
// STUDENT LOGIN MANAGEMENT
// ============================================

let studentLoginData = [];
try {
  studentLoginData = loadJSON('student_login.json');
  console.log(`✅ Loaded ${studentLoginData.length} student login records`);
} catch (error) {
  console.log('Creating new student_login.json');
  studentLoginData = [];
  saveJSON('student_login.json', studentLoginData);
}

// ============================================
// STUDENT LOGIN - نسخة محسنة مع تحسين التصحيح
// ============================================
app.post('/api/student/login', (req, res) => {
  const { username, password, isFirstLogin } = req.body;
  
  console.log('='.repeat(50));
  console.log(`📝 Student login attempt: ${username}`);
  console.log(`📝 Password provided: "${password}"`);
  console.log(`📝 isFirstLogin: ${isFirstLogin}`);
  
  if (!username || !password) {
    console.log('❌ Missing username or password');
    return res.status(400).json({ error: 'Username and password required' });
  }
  
  // البحث عن الطالب باستخدام student_id
  const student = students.find(s => s.student_id === username);
  
  if (!student) {
    console.log(`❌ Student ID not found: ${username}`);
    return res.status(404).json({ error: 'Student ID not found' });
  }
  
  console.log(`✅ Student found: ${student.name} (ID: ${student.id})`);
  
  // استخراج آخر 4 أرقام من student_id ككلمة مرور افتراضية
  const studentIdStr = username.toString();
  const defaultPassword = studentIdStr.slice(-4).replace(/[^0-9]/g, '');
  
  console.log(`📝 Default password for this ID: "${defaultPassword}"`);
  
  // البحث عن بيانات تسجيل الدخول
  let loginRecord = studentLoginData.find(l => l.student_id === username);
  
  if (loginRecord) {
    console.log(`📝 Found login record for ${username}:`);
    console.log(`   - Stored password: "${loginRecord.password}"`);
    console.log(`   - Is default: ${loginRecord.is_default_password || false}`);
    console.log(`   - Last updated: ${loginRecord.updated_at || 'Never'}`);
  } else {
    console.log(`📝 No login record found for ${username}`);
  }
  
  if (isFirstLogin) {
    // أول مرة تسجيل دخول - إنشاء حساب جديد
    console.log(`📝 Creating new account for ${username} with default password: ${defaultPassword}`);
    
    // إنشاء حساب جديد
    const newLoginRecord = {
      id: studentLoginData.length ? Math.max(...studentLoginData.map(l => l.id)) + 1 : 1,
      student_id: username,
      student_name: student.name,
      student_level: student.level,
      student_department: student.department,
      password: defaultPassword,
      created_at: new Date().toISOString(),
      last_login: new Date().toISOString(),
      login_count: 1,
      is_default_password: true,
      updated_at: new Date().toISOString()
    };
    
    studentLoginData.push(newLoginRecord);
    saveJSON('student_login.json', studentLoginData);
    
    console.log(`✅ New student account created: ${username} (${student.name})`);
    console.log(`   - Password set to: "${defaultPassword}"`);
    
    // إنشاء توكن
    const token = Buffer.from(JSON.stringify({
      id: student.id,
      student_id: student.student_id,
      name: student.name,
      role: 'student',
      exp: Date.now() + 8 * 60 * 60 * 1000
    })).toString('base64');
    
    return res.json({
      success: true,
      message: 'Account created successfully',
      token: token,
      isFirstLogin: false,
      isDefaultPassword: true,
      student: {
        id: student.id,
        student_id: student.student_id,
        name: student.name,
        level: student.level,
        department: student.department
      }
    });
    
  } else {
    // تسجيل دخول عادي
    if (!loginRecord) {
      console.log(`❌ No account found for ${username}`);
      return res.status(404).json({ 
        error: 'No account found. This is your first login.',
        isFirstLogin: true,
        defaultPassword: defaultPassword
      });
    }
    
    console.log(`📝 Checking password for ${username}:`);
    console.log(`   - Stored: "${loginRecord.password}"`);
    console.log(`   - Provided: "${password}"`);
    
    // التحقق من كلمة المرور
    if (loginRecord.password !== password) {
      console.log(`❌ Password mismatch for ${username}`);
      return res.status(401).json({ error: 'Invalid password' });
    }
    
    console.log(`✅ Password correct for ${username}`);
    
    // تحديث آخر تسجيل دخول
    loginRecord.last_login = new Date().toISOString();
    loginRecord.login_count = (loginRecord.login_count || 0) + 1;
    saveJSON('student_login.json', studentLoginData);
    
    console.log(`✅ Student logged in: ${username} (${student.name})`);
    
    // إنشاء توكن
    const token = Buffer.from(JSON.stringify({
      id: student.id,
      student_id: student.student_id,
      name: student.name,
      role: 'student',
      exp: Date.now() + 8 * 60 * 60 * 1000
    })).toString('base64');
    
    // التحقق مما إذا كانت كلمة المرور لا تزال افتراضية
    const isDefaultPassword = loginRecord.password === defaultPassword;
    
    res.json({
      success: true,
      message: 'Login successful',
      token: token,
      isDefaultPassword: isDefaultPassword,
      student: {
        id: student.id,
        student_id: student.student_id,
        name: student.name,
        level: student.level,
        department: student.department
      }
    });
  }
});

// GET: الحصول على كلمة المرور الافتراضية لطالب معين (للمساعدة)
app.get('/api/student/default-password/:studentId', (req, res) => {
  const studentId = req.params.studentId;
  
  const student = students.find(s => s.student_id === studentId);
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  
  // استخراج آخر 4 أرقام
  const defaultPassword = studentId.slice(-4).replace(/[^0-9]/g, '');
  
  res.json({
    student_id: studentId,
    student_name: student.name,
    default_password: defaultPassword
  });
});

// GET: جلب جميع حسابات الطلاب
app.get('/api/student-logins', authenticateToken, authorizeEntity('student-login', 'view'), (req, res) => {
  const safeData = studentLoginData.map(l => ({
    id: l.id,
    student_id: l.student_id,
    student_name: l.student_name,
    student_level: l.student_level,
    student_department: l.student_department,
    password: l.password,
    created_at: l.created_at,
    last_login: l.last_login,
    login_count: l.login_count,
    updated_at: l.updated_at,
    updated_by: l.updated_by
  }));
  
  res.json(safeData);
});


// POST: إعادة تعيين كلمة المرور (للمشرفين)
app.post('/api/student/reset-password/:student_id', authenticateToken, authorizeEntity('student-login', 'reset'), (req, res) => {
  const student_id = req.params.student_id;
  const loginRecord = studentLoginData.find(l => l.student_id === student_id);
  
  if (!loginRecord) {
    return res.status(404).json({ error: 'Student not found' });
  }
  
  loginRecord.password = 'student123';
  loginRecord.reset_at = new Date().toISOString();
  loginRecord.reset_by = req.user.username;
  saveJSON('student_login.json', studentLoginData);
  
  res.json({ 
    success: true, 
    message: 'Password reset successfully. New password: student123' 
  });
});

app.delete('/api/student-login/:id', authenticateToken, authorizeEntity('student-login', 'delete'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const loginIndex = studentLoginData.findIndex(l => l.id === id);
  
  if (loginIndex === -1) {
    return res.status(404).json({ error: 'Student login record not found' });
  }
  
  const deletedStudent = studentLoginData[loginIndex];
  studentLoginData.splice(loginIndex, 1);
  saveJSON('student_login.json', studentLoginData);
  
  logToRecycleBin(
    'delete',
    'student-login',
    id,
    deletedStudent,
    null,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  res.json({ 
    success: true, 
    message: 'Student login deleted successfully',
    deleted: {
      id: deletedStudent.id,
      student_id: deletedStudent.student_id,
      student_name: deletedStudent.student_name
    }
  });
});




// ============================================
// GRADES MANAGEMENT APIs (محدثة مع isVisible)
// ============================================

let grades = [];
try {
  grades = loadJSON('grades.json');
  
  // التأكد من أن جميع الدرجات تحتوي على حقل isVisible
  grades = grades.map(g => ({
    ...g,
    isVisible: g.isVisible !== undefined ? g.isVisible : false
  }));
  saveJSON('grades.json', grades);
} catch (error) {
  console.log('Creating new grades.json');
  grades = [];
  saveJSON('grades.json', grades);
}

// POST: إضافة أو تحديث درجة (للدكتور أو المشرفين)
app.post('/api/grades', authenticateToken, (req, res) => {
  const { student_id, subject_id, doctor_id, midterm, oral, practical, attendance, assignment, isVisible } = req.body;
  
  console.log('Saving grade:', req.body);
  
  // التحقق من الصلاحيات
  if (req.user.role === 'doctor' && doctor_id !== req.user.id) {
    return res.status(403).json({ error: 'You can only add grades for yourself' });
  }
  
  // البحث عن الطالب والمادة
  const student = students.find(s => s.id === student_id);
  const subject = subjects.find(s => s.id === subject_id);
  
  if (!student || !subject) {
    return res.status(404).json({ error: 'Student or subject not found' });
  }
  
  // التحقق من وجود درجة سابقة
  const existingIndex = grades.findIndex(g => 
    g.student_id === student_id && g.subject_id === subject_id
  );
  
  const gradeData = {
    student_id,
    student_name: student.name,
    subject_id,
    subject_name: subject.name,
    doctor_id,
    level: subject.level,
    department: subject.department,
    midterm: midterm || 0,
    oral: oral || 0,
    practical: practical || 0,
    attendance: attendance || 0,
    assignment: assignment || 0,
    total: (midterm || 0) + (oral || 0) + (practical || 0) + (attendance || 0) + (assignment || 0),
    semester: subject.semester,
    academic_year: new Date().getFullYear() + '-' + (new Date().getFullYear() + 1),
    isVisible: isVisible !== undefined ? isVisible : (existingIndex >= 0 ? grades[existingIndex].isVisible : false)
  };
  
  if (existingIndex >= 0) {
    // تحديث الدرجة الموجودة
    grades[existingIndex] = { ...grades[existingIndex], ...gradeData };
    console.log('Updated existing grade');
  } else {
    // إضافة درجة جديدة
    const newGrade = {
      id: grades.length ? Math.max(...grades.map(g => g.id)) + 1 : 1,
      ...gradeData
    };
    grades.push(newGrade);
    console.log('Added new grade with id:', newGrade.id);
  }
  
  saveJSON('grades.json', grades);
  res.json({ success: true, message: 'Grade saved successfully' });
});

// PUT: تحديث حالة ظهور الدرجات لمادة معينة
app.put('/api/grades/subject/:subjectId/visibility', authenticateToken, (req, res) => {
  const subjectId = parseInt(req.params.subjectId);
  const { isVisible } = req.body;
  
  // التحقق من الصلاحيات
  if (req.user.role === 'doctor') {
    const subject = subjects.find(s => s.id === subjectId);
    if (!subject || subject.doctor_id !== req.user.id) {
      return res.status(403).json({ error: 'You do not teach this subject' });
    }
  } else if (req.user.role !== 'admin' && req.user.role !== 'it') {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  // تحديث جميع درجات هذه المادة
  let updatedCount = 0;
  grades = grades.map(g => {
    if (g.subject_id === subjectId) {
      updatedCount++;
      return { ...g, isVisible };
    }
    return g;
  });
  
  saveJSON('grades.json', grades);
  
  res.json({ 
    success: true, 
    message: `Updated visibility for ${updatedCount} grades`,
    updatedCount
  });
});

// GET: جلب درجات الطالب (للطالب نفسه - فقط المرئية)
app.get('/api/grades/student/:studentId', authenticateToken, (req, res) => {
  const studentId = parseInt(req.params.studentId);
  
  // إذا كان المستخدم طالب، تأكد من أنه يطلب درجاته هو فقط
  if (req.user.role === 'student' && req.user.id !== studentId) {
    return res.status(403).json({ error: 'You can only view your own grades' });
  }
  
  // للطالب: إرجاع الدرجات المرئية فقط
  let studentGrades = grades.filter(g => g.student_id === studentId);
  
  if (req.user.role === 'student') {
    studentGrades = studentGrades.filter(g => g.isVisible === true);
  }
  
  res.json(studentGrades);
});

// GET: جلب درجات دكتور معين (للدكتور - جميع الدرجات)
app.get('/api/grades/doctor/:doctorId', authenticateToken, (req, res) => {
  const doctorId = parseInt(req.params.doctorId);
  
  console.log(`Fetching grades for doctor ${doctorId}, user:`, req.user);
  
  if (req.user.role === 'doctor' && req.user.id !== doctorId) {
    return res.status(403).json({ error: 'You can only view your own grades' });
  }
  
  const doctorGrades = grades.filter(g => g.doctor_id === doctorId);
  console.log(`Found ${doctorGrades.length} grades for doctor ${doctorId}`);
  
  res.json(doctorGrades);
});
// استبدل endpoint /api/grades/student/:studentId/visible الموجود بهذا الكود المعدل:

// GET: جلب درجات الطالب المرئية فقط (لصفحة الطالب) - بدون صلاحيات صارمة
app.get('/api/grades/student/:studentId/visible', (req, res) => {
  const studentId = parseInt(req.params.studentId);
  
  console.log(`📊 Fetching visible grades for student ${studentId}`);
  
  try {
    // البحث عن درجات الطالب
    const studentGrades = grades.filter(g => g.student_id === studentId);
    
    // تصفية الدرجات المرئية فقط
    const visibleGrades = studentGrades.filter(g => g.isVisible === true);
    
    console.log(`📝 Found ${studentGrades.length} total grades, ${visibleGrades.length} visible for student ${studentId}`);
    
    // إضافة معلومات إضافية للتصحيح
    if (visibleGrades.length === 0 && studentGrades.length > 0) {
      console.log('⚠️ Grades exist but are not visible:');
      studentGrades.forEach(g => {
        console.log(`   - ${g.subject_name}: Total=${g.total}, Visible=${g.isVisible}`);
      });
    }
    
    res.json(visibleGrades);
  } catch (error) {
    console.error('❌ Error fetching student grades:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET: فحص حالة درجات طالب معين (للتصحيح)
app.get('/api/grades/student/:studentId/debug', (req, res) => {
  const studentId = parseInt(req.params.studentId);
  
  const studentGrades = grades.filter(g => g.student_id === studentId);
  
  const debug = {
    studentId: studentId,
    totalGrades: studentGrades.length,
    visibleGrades: studentGrades.filter(g => g.isVisible).length,
    hiddenGrades: studentGrades.filter(g => !g.isVisible).length,
    grades: studentGrades.map(g => ({
      subject: g.subject_name,
      total: g.total,
      isVisible: g.isVisible,
      midterm: g.midterm,
      oral: g.oral,
      practical: g.practical,
      attendance: g.attendance,
      assignment: g.assignment
    }))
  };
  
  res.json(debug);
});

// GET: التحقق من حالة نظام الدرجات
app.get('/api/grades/status', authenticateToken, (req, res) => {
  const stats = {
    totalGrades: grades.length,
    studentsWithGrades: [...new Set(grades.map(g => g.student_id))].length,
    subjectsWithGrades: [...new Set(grades.map(g => g.subject_id))].length,
    visibleGrades: grades.filter(g => g.isVisible).length,
    fileExists: fs.existsSync(path.join(DB_DIR, 'grades.json')),
    filePath: path.join(DB_DIR, 'grades.json')
  };
  
  res.json(stats);
});
// GET: إحصائيات الدرجات لمادة معينة (للدكتور)
app.get('/api/grades/stats/:subjectId', authenticateToken, (req, res) => {
  const subjectId = parseInt(req.params.subjectId);
  
  console.log(`Fetching stats for subject ${subjectId}`);
  
  const subjectGrades = grades.filter(g => g.subject_id === subjectId);
  
  if (subjectGrades.length === 0) {
    return res.json({ 
      total: 0, 
      average: 0, 
      max: 0, 
      min: 0, 
      passed: 0, 
      failed: 0,
      visibleCount: 0
    });
  }
  
  const totals = subjectGrades.map(g => g.total);
  const average = totals.reduce((a, b) => a + b, 0) / totals.length;
  const max = Math.max(...totals);
  const min = Math.min(...totals);
  const passed = subjectGrades.filter(g => g.total >= 25).length;
  const failed = subjectGrades.filter(g => g.total < 25).length;
  const visibleCount = subjectGrades.filter(g => g.isVisible).length;
  
  res.json({
    total: subjectGrades.length,
    average: Math.round(average * 100) / 100,
    max,
    min,
    passed,
    failed,
    visibleCount
  });
});
//===================================================================================
//===================================================================================
// === FACE DESCRIPTORS APIs ===
// ============================================
// FACE DESCRIPTORS APIs
// ============================================

let faceDescriptors = [];
try {
  faceDescriptors = loadJSON('face_descriptors.json');
  console.log(`✅ Loaded ${faceDescriptors.length} face descriptor records`);
} catch (error) {
  console.log('Creating new face_descriptors.json');
  faceDescriptors = [];
  saveJSON('face_descriptors.json', faceDescriptors);
}

// GET: جلب جميع بصمات الوجه
app.get('/api/face-descriptors', authenticateToken, (req, res) => {
  res.json(faceDescriptors);
});

// GET: جلب بصمات وجه طالب معين
app.get('/api/face-descriptors/student/:studentId', authenticateToken, (req, res) => {
  const studentId = parseInt(req.params.studentId);
  const descriptors = faceDescriptors.filter(f => f.student_id === studentId);
  res.json(descriptors);
});

// POST: إضافة بصمات وجه لطالب
app.post('/api/face-descriptors', authenticateToken, (req, res) => {
  const { student_id, photos, descriptors } = req.body;
  
  if (!student_id || !photos || !Array.isArray(photos) || !descriptors || !Array.isArray(descriptors)) {
    return res.status(400).json({ error: 'Student ID, photos array, and descriptors array required' });
  }
  
  if (photos.length !== 10 || descriptors.length !== 10) {
    return res.status(400).json({ error: 'Exactly 10 photos and 10 descriptors required' });
  }
  
  // حذف البصمات القديمة للطالب (إذا وجدت)
  faceDescriptors = faceDescriptors.filter(f => f.student_id !== student_id);
  
  // إنشاء إدخال جديد للطالب
  const newDescriptor = {
    id: faceDescriptors.length ? Math.max(...faceDescriptors.map(f => f.id)) + 1 : 1,
    student_id: student_id,
    photos: photos,
    descriptors: descriptors,
    created_at: new Date().toISOString(),
    created_by: req.user.username,
    updated_at: new Date().toISOString(),
    updated_by: req.user.username,
    count: photos.length
  };
  
  faceDescriptors.push(newDescriptor);
  saveJSON('face_descriptors.json', faceDescriptors);
  
  res.json({ 
    success: true, 
    message: `Saved ${photos.length} face photos for student`,
    descriptor: newDescriptor
  });
});

// PUT: تحديث بصمات وجه طالب
app.put('/api/face-descriptors/student/:studentId', authenticateToken, (req, res) => {
  const studentId = parseInt(req.params.studentId);
  const { photos, descriptors } = req.body;
  
  if (!photos || !Array.isArray(photos) || !descriptors || !Array.isArray(descriptors)) {
    return res.status(400).json({ error: 'Photos and descriptors arrays required' });
  }
  
  if (photos.length !== 10 || descriptors.length !== 10) {
    return res.status(400).json({ error: 'Exactly 10 photos and 10 descriptors required' });
  }
  
  const existingIndex = faceDescriptors.findIndex(f => f.student_id === studentId);
  
  const faceData = {
    student_id: studentId,
    photos: photos,
    descriptors: descriptors,
    updated_at: new Date().toISOString(),
    updated_by: req.user.username,
    count: photos.length
  };
  
  if (existingIndex >= 0) {
    // تحديث البصمات الموجودة
    faceDescriptors[existingIndex] = {
      ...faceDescriptors[existingIndex],
      ...faceData,
      id: faceDescriptors[existingIndex].id
    };
    
    saveJSON('face_descriptors.json', faceDescriptors);
    
    res.json({ 
      success: true, 
      message: `Updated ${photos.length} face photos for student`,
      descriptor: faceDescriptors[existingIndex]
    });
  } else {
    // إضافة جديدة
    const newDescriptor = {
      id: faceDescriptors.length ? Math.max(...faceDescriptors.map(f => f.id)) + 1 : 1,
      ...faceData,
      created_at: new Date().toISOString(),
      created_by: req.user.username
    };
    
    faceDescriptors.push(newDescriptor);
    saveJSON('face_descriptors.json', faceDescriptors);
    
    res.json({ 
      success: true, 
      message: `Saved ${photos.length} face photos for student`,
      descriptor: newDescriptor
    });
  }
});

// DELETE: حذف بصمات وجه طالب
app.delete('/api/face-descriptors/student/:studentId', authenticateToken, (req, res) => {
  const studentId = parseInt(req.params.studentId);
  
  faceDescriptors = faceDescriptors.filter(f => f.student_id !== studentId);
  saveJSON('face_descriptors.json', faceDescriptors);
  
  res.json({ success: true, message: 'Face descriptors deleted' });
});
//===================================================================================
//===================================================================================
// ============================================
// TEACHING ASSISTANTS APIs (مبسطة)
// ============================================

try {
  teachingAssistants = loadJSON('teaching_assistants.json');
  console.log(`✅ Loaded ${teachingAssistants.length} teaching assistants`);
} catch (error) {
  console.log('Creating new teaching_assistants.json');
  teachingAssistants = [];
  saveJSON('teaching_assistants.json', teachingAssistants);
}

// استبدل دوال Teaching Assistants بهذه النسخة
// GET: جلب جميع المعيدين
app.get('/api/teaching-assistants', authenticateToken, authorizeEntity('teaching-assistants', 'view'), (req, res) => {
  // إضافة أسماء الدكاترة المشرفين
  const enriched = teachingAssistants.map(ta => ({
    ...ta,
    supervisor_doctor_name: doctors.find(d => d.id === ta.supervisor_doctor_id)?.name || 'Not Assigned'
  }));
  res.json(enriched);
});

// POST: إضافة معيد جديد
app.post('/api/teaching-assistants', authenticateToken, authorizeEntity('teaching-assistants', 'add'), (req, res) => {
  const { name, username, password, email, supervisor_doctor_id } = req.body;
  
  if (!name || !username || !password || !supervisor_doctor_id) {
    return res.status(400).json({ error: 'Required fields: name, username, password, supervisor_doctor_id' });
  }
  
  // التحقق من عدم تكرار اليوزرنيم
  if (teachingAssistants.some(ta => ta.username === username)) {
    return res.status(400).json({ error: 'Username already exists' });
  }
  
  const newTA = {
    id: teachingAssistants.length ? Math.max(...teachingAssistants.map(t => t.id)) + 1 : 101,
    name,
    username,
    password,
    email: email || null,
    supervisor_doctor_id,
    supervisor_doctor_name: doctors.find(d => d.id === supervisor_doctor_id)?.name || 'Not Assigned'
  };
  
  teachingAssistants.push(newTA);
  saveJSON('teaching_assistants.json', teachingAssistants);
  
  res.json(newTA);
});

// PUT: تحديث بيانات معيد
app.put('/api/teaching-assistants/:id', authenticateToken, authorizeEntity('teaching-assistants', 'edit'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const oldTA = teachingAssistants.find(t => t.id === id);
  
  if (!oldTA) {
    return res.status(404).json({ error: 'Teaching assistant not found' });
  }
  
  const newTA = { ...oldTA, ...req.body };
  
  // تحديث اسم المشرف إذا تغير الـ ID
  if (req.body.supervisor_doctor_id && req.body.supervisor_doctor_id !== oldTA.supervisor_doctor_id) {
    newTA.supervisor_doctor_name = doctors.find(d => d.id === req.body.supervisor_doctor_id)?.name || 'Not Assigned';
  }
  
  logToRecycleBin(
    'edit',
    'teaching-assistant',
    id,
    oldTA,
    newTA,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  teachingAssistants = teachingAssistants.map(t => t.id === id ? newTA : t);
  saveJSON('teaching_assistants.json', teachingAssistants);
  
  res.json({ 
    message: 'Teaching assistant updated and logged to recycle bin',
    requiresConfirmation: true
  });
});

// DELETE: حذف معيد
app.delete('/api/teaching-assistants/:id', authenticateToken, authorizeEntity('teaching-assistants', 'delete'), requireConfirmation, (req, res) => {
  const id = parseInt(req.params.id);
  const ta = teachingAssistants.find(t => t.id === id);
  
  if (!ta) {
    return res.status(404).json({ error: 'Teaching assistant not found' });
  }
  
  logToRecycleBin(
    'delete',
    'teaching-assistant',
    id,
    ta,
    null,
    req.confirmationComment,
    req.user.id,
    req.user.username
  );
  
  teachingAssistants = teachingAssistants.filter(t => t.id !== id);
  saveJSON('teaching_assistants.json', teachingAssistants);
  
  res.json({ 
    message: 'Teaching assistant deleted and logged to recycle bin',
    requiresConfirmation: true
  });
});

// ============================================
// STUDENT PASSWORD UPDATE - مع تحسين التصحيح
// ============================================


// ============================================
// REAL-TIME UPDATES TRACKING SYSTEM (معدل)
// ============================================

// تخزين آخر تحديث لكل طالب
let studentLoginLastUpdate = {};

// POST: إشعار بتحديث كلمة المرور
app.post('/api/student-login/notify-update', (req, res) => {
    const { student_id } = req.body;
    
    if (!student_id) {
        return res.status(400).json({ error: 'Student ID required' });
    }
    
    // تحديث timestamp
    const now = new Date().toISOString();
    studentLoginLastUpdate[student_id] = now;
    
    console.log(`📢 Student login update notification for: ${student_id}`);
    console.log(`   Current timestamp: ${now}`);
    
    res.json({ 
        success: true, 
        message: 'Update notification sent',
        timestamp: now
    });
});

// GET: التحقق من وجود تحديثات
app.get('/api/student-login/check-updates', authenticateToken, (req, res) => {
    const { lastCheck } = req.query;
    
    const lastCheckTime = lastCheck ? new Date(lastCheck) : new Date(0);
    
    // البحث عن أي تحديثات بعد lastCheckTime
    const updates = [];
    
    Object.entries(studentLoginLastUpdate).forEach(([studentId, timestamp]) => {
        if (new Date(timestamp) > lastCheckTime) {
            updates.push({
                student_id: studentId,
                updated_at: timestamp
            });
        }
    });
    
    // تنظيف التحديثات القديمة (أكثر من ساعة)
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    Object.keys(studentLoginLastUpdate).forEach(key => {
        if (new Date(studentLoginLastUpdate[key]) < oneHourAgo) {
            delete studentLoginLastUpdate[key];
        }
    });
    
    console.log(`🔍 Update check: lastCheck=${lastCheck}, found ${updates.length} updates`);
    
    res.json({
        hasUpdates: updates.length > 0,
        updates: updates,
        currentTime: new Date().toISOString()
    });
});
// Middleware خاص بالطلاب (أبسط من authenticateToken)
function authenticateStudent(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }

    jwt.verify(token, JWT_SECRET, (err, student) => {
        if (err) {
            console.log('Student token verification failed:', err.message);
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        
        // نفترض إن payload التوكن فيه student_id
        req.student = student;
        next();
    });
}
// ==================== NEW ENDPOINT - استبدل القديم بهذا ====================
app.post('/api/student/change-password', (req, res) => {
    console.log('='.repeat(50));
    console.log('📥 POST /api/student/change-password');
    console.log('Received body:', req.body);
    console.log('Content-Type header:', req.headers['content-type']);

    // محاولة قراءة الحقول بأكثر من اسم محتمل (مرونة مع الـ frontend)
    let student_id   = req.body.student_id   || req.body.studentId   || req.body.id       || req.body.studentID;
    let new_password = req.body.new_password || req.body.newPassword || req.body.password || req.body.newPass;

    if (!student_id || !new_password) {
        console.log('Missing required fields. Received keys:', Object.keys(req.body));
        return res.status(400).json({
            success: false,
            error: 'student_id and new_password are required',
            received_keys: Object.keys(req.body),
            note: 'Supported field names: student_id / studentId / id / studentID  and  new_password / newPassword / password / newPass'
        });
    }

    if (typeof new_password !== 'string' || new_password.trim().length < 4) {
        console.log('Invalid password length or type');
        return res.status(400).json({
            success: false,
            error: 'Password must be a string with at least 4 characters'
        });
    }

    try {
        const loginIndex = studentLoginData.findIndex(l => l.student_id === student_id);

        if (loginIndex === -1) {
            console.log(`❌ Student login record not found for student_id: ${student_id}`);
            return res.status(404).json({
                success: false,
                error: 'Student login account not found'
            });
        }

        const now = new Date().toISOString();

        // تحديث البيانات في الـ memory
        studentLoginData[loginIndex] = {
            ...studentLoginData[loginIndex],
            password: new_password.trim(),
            updated_at: now,
            updated_by: 'student-self',
            is_default_password: false
        };

        // حفظ التغييرات على الـ disk
        saveJSON('student_login.json', studentLoginData);

        console.log(`✅ Password updated successfully`);
        console.log(`   student_id     : ${student_id}`);
        console.log(`   new password   : ${new_password}`);
        console.log(`   updated_at     : ${now}`);
        console.log(`   record index   : ${loginIndex}`);

        // تحديث متغير المراقبة إذا كان موجوداً
        if (typeof lastStudentLoginCheck !== 'undefined') {
            lastStudentLoginCheck = now;
        }

        return res.json({
            success: true,
            message: 'Password updated successfully',
            student_id: student_id,
            updated_at: now
        });

    } catch (err) {
        console.error('❌ Error while updating student password:');
        console.error(err);

        return res.status(500).json({
            success: false,
            error: 'Server error while updating password',
            details: err.message
        });
    }
});
// ============================================
// ATTENDANCE RECORDS APIs
// ============================================

let attendanceRecords = [];
try {
  attendanceRecords = loadJSON('attendance.json');
  console.log(`✅ Loaded ${attendanceRecords.length} attendance records`);
} catch (error) {
  console.log('Creating new attendance.json');
  attendanceRecords = [];
  saveJSON('attendance.json', attendanceRecords);
}

// GET: جلب جميع سجلات الحضور
app.get('/api/attendance', authenticateToken, (req, res) => {
  res.json(attendanceRecords);
});

// GET: جلب سجلات حضور لمادة معينة
app.get('/api/attendance/lecture/:lectureId', authenticateToken, (req, res) => {
  const lectureId = parseInt(req.params.lectureId);
  const records = attendanceRecords.filter(r => r.lecture_id === lectureId);
  res.json(records);
});

// GET: جلب سجلات حضور لجلسة معينة
app.get('/api/attendance/session/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const records = attendanceRecords.filter(r => r.session_id === sessionId);
  res.json(records);
});

// POST: إضافة سجل حضور جديد
app.post('/api/attendance', authenticateToken, (req, res) => {
  const newRecord = {
    id: attendanceRecords.length ? Math.max(...attendanceRecords.map(r => r.id)) + 1 : 1,
    ...req.body,
    created_at: new Date().toISOString()
  };
  
  attendanceRecords.push(newRecord);
  saveJSON('attendance.json', attendanceRecords);
  
  res.json(newRecord);
});

// GET: تقارير الحضور مع إحصائيات
app.get('/api/attendance/reports', authenticateToken, (req, res) => {
  const { lectureId, startDate, endDate } = req.query;
  
  let filtered = [...attendanceRecords];
  
  if (lectureId) {
    filtered = filtered.filter(r => r.lecture_id == lectureId);
  }
  
  if (startDate) {
    filtered = filtered.filter(r => new Date(r.date) >= new Date(startDate));
  }
  
  if (endDate) {
    filtered = filtered.filter(r => new Date(r.date) <= new Date(endDate));
  }
  
  // Group by lecture
  const grouped = {};
  filtered.forEach(r => {
    if (!grouped[r.lecture_id]) {
      grouped[r.lecture_id] = {
        lecture_id: r.lecture_id,
        subject_name: r.subject_name,
        records: [],
        confirmed: 0,
        total: 0
      };
    }
    grouped[r.lecture_id].records.push(r);
    if (r.status === 'confirmed') {
      grouped[r.lecture_id].confirmed++;
    }
    grouped[r.lecture_id].total++;
  });
  
  res.json({
    total: filtered.length,
    byLecture: Object.values(grouped)
  });
});

// ============================================
// ATTENDANCE SESSIONS APIs - FIX 404 ERRORS
// ============================================

let attendanceSessions = [];
try {
  attendanceSessions = loadJSON('attendance_sessions.json');
  console.log(`✅ Loaded ${attendanceSessions.length} attendance sessions`);
} catch (error) {
  console.log('Creating new attendance_sessions.json');
  attendanceSessions = [];
  saveJSON('attendance_sessions.json', attendanceSessions);
}

let attendanceReports = [];
try {
  attendanceReports = loadJSON('attendance_reports.json');
  console.log(`✅ Loaded ${attendanceReports.length} attendance reports`);
} catch (error) {
  console.log('Creating new attendance_reports.json');
  attendanceReports = [];
  saveJSON('attendance_reports.json', attendanceReports);
}

// POST: إنشاء جلسة حضور جديدة
app.post('/api/attendance-sessions', authenticateToken, (req, res) => {
  const sessionData = req.body;
  
  // التحقق من وجود البيانات المطلوبة
  if (!sessionData.sessionId || !sessionData.lectureId || !sessionData.doctorId) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  // إضافة الجلسة
  const newSession = {
    id: attendanceSessions.length ? Math.max(...attendanceSessions.map(s => s.id)) + 1 : 1,
    ...sessionData,
    createdAt: new Date().toISOString(),
    status: 'active'
  };
  
  attendanceSessions.push(newSession);
  saveJSON('attendance_sessions.json', attendanceSessions);
  
  console.log(`✅ Attendance session created: ${sessionData.sessionId}`);
  res.json(newSession);
});

// GET: جلب جلسة حضور محددة
app.get('/api/attendance-sessions/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const session = attendanceSessions.find(s => s.sessionId === sessionId);
  
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  res.json(session);
});

// PUT: تحديث جلسة حضور
app.put('/api/attendance-sessions/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const sessionIndex = attendanceSessions.findIndex(s => s.sessionId === sessionId);
  
  if (sessionIndex === -1) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  attendanceSessions[sessionIndex] = {
    ...attendanceSessions[sessionIndex],
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  
  saveJSON('attendance_sessions.json', attendanceSessions);
  res.json(attendanceSessions[sessionIndex]);
});

// DELETE: إنهاء جلسة حضور وحفظ التقرير
app.delete('/api/attendance-sessions/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const sessionIndex = attendanceSessions.findIndex(s => s.sessionId === sessionId);
  
  if (sessionIndex === -1) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  const session = attendanceSessions[sessionIndex];
  
  // إنشاء تقرير الحضور
  const report = {
    id: attendanceReports.length ? Math.max(...attendanceReports.map(r => r.id)) + 1 : 1,
    sessionId: session.sessionId,
    lectureId: session.lectureId,
    subjectName: session.subjectName,
    doctorId: session.doctorId,
    doctorName: session.doctorName,
    date: new Date().toISOString().split('T')[0],
    startTime: session.startTime,
    endTime: new Date().toISOString(),
    totalStudents: session.totalStudents || 0,
    present: req.body.present || 0,
    pending: req.body.pending || 0,
    students: req.body.students || [],
    createdAt: new Date().toISOString()
  };
  
  attendanceReports.push(report);
  saveJSON('attendance_reports.json', attendanceReports);
  
  // إزالة الجلسة من الجلسات النشطة
  attendanceSessions.splice(sessionIndex, 1);
  saveJSON('attendance_sessions.json', attendanceSessions);
  
  console.log(`✅ Session ended and report saved: ${sessionId}`);
  res.json({ message: 'Session ended', report });
});

// GET: جلب جميع تقارير الحضور
app.get('/api/attendance-reports', authenticateToken, (req, res) => {
  const { doctorId, lectureId, startDate, endDate } = req.query;
  
  let filtered = [...attendanceReports];
  
  if (doctorId) {
    filtered = filtered.filter(r => r.doctorId == doctorId);
  }
  
  if (lectureId) {
    filtered = filtered.filter(r => r.lectureId == lectureId);
  }
  
  if (startDate) {
    filtered = filtered.filter(r => new Date(r.date) >= new Date(startDate));
  }
  
  if (endDate) {
    filtered = filtered.filter(r => new Date(r.date) <= new Date(endDate));
  }
  
  res.json(filtered);
});


// GET: جلب تقارير لمادة معينة
app.get('/api/attendance-reports/lecture/:lectureId', authenticateToken, (req, res) => {
  const lectureId = parseInt(req.params.lectureId);
  const reports = attendanceReports.filter(r => r.lectureId === lectureId);
  res.json(reports);
});

// GET: جلب إحصائيات الحضور
app.get('/api/attendance-stats', authenticateToken, (req, res) => {
  const stats = {
    totalSessions: attendanceSessions.length,
    totalReports: attendanceReports.length,
    bySubject: {},
    byDate: {}
  };
  
  // إحصائيات حسب المادة
  attendanceReports.forEach(report => {
    if (!stats.bySubject[report.subjectName]) {
      stats.bySubject[report.subjectName] = {
        subjectName: report.subjectName,
        sessions: 0,
        totalStudents: 0,
        present: 0
      };
    }
    stats.bySubject[report.subjectName].sessions++;
    stats.bySubject[report.subjectName].totalStudents += report.totalStudents || 0;
    stats.bySubject[report.subjectName].present += report.present || 0;
  });
  
  // إحصائيات حسب التاريخ
  attendanceReports.forEach(report => {
    if (!stats.byDate[report.date]) {
      stats.byDate[report.date] = {
        date: report.date,
        sessions: 0,
        present: 0
      };
    }
    stats.byDate[report.date].sessions++;
    stats.byDate[report.date].present += report.present || 0;
  });
  
  res.json(stats);
});

// ============================================
// TEACHING ASSISTANT SETTINGS & PERMISSIONS APIs - FIXED
// ============================================

// GET: جلب جميع المعيدين التابعين لدكتور معين
app.get('/api/doctor/:doctorId/teaching-assistants', authenticateToken, (req, res) => {
  try {
    const doctorId = parseInt(req.params.doctorId);
    
    // التحقق من الصلاحية
    if (req.user.role !== 'admin' && req.user.role !== 'it') {
      if (req.user.userType === 'teaching-assistant') {
        return res.status(403).json({ error: 'Access denied' });
      } else if (req.user.id !== doctorId) {
        return res.status(403).json({ error: 'Access denied' });
      }
    }
    
    const doctorTAs = teachingAssistants.filter(ta => ta.supervisor_doctor_id === doctorId);
    
    // إضافة معلومات الصلاحيات لكل معيد
    const enrichedTAs = doctorTAs.map(ta => {
      try {
        const permissions = getTAPermissions(ta.id);
        // إخفاء كلمة المرور
        const { password, ...taWithoutPassword } = ta;
        return {
          ...taWithoutPassword,
          permissions: permissions
        };
      } catch (error) {
        console.error(`Error getting permissions for TA ${ta.id}:`, error);
        const { password, ...taWithoutPassword } = ta;
        return {
          ...taWithoutPassword,
          permissions: { ...DEFAULT_TA_PERMISSIONS }
        };
      }
    });
    
    res.json(enrichedTAs);
  } catch (error) {
    console.error('Error in GET /api/doctor/:doctorId/teaching-assistants:', error);
    res.status(500).json({ error: 'Internal server error', details: error.message });
  }
});

// GET: جلب صلاحيات معيد معين
app.get('/api/teaching-assistant/:taId/permissions', authenticateToken, (req, res) => {
  try {
    const taId = parseInt(req.params.taId);
    const ta = teachingAssistants.find(t => t.id === taId);
    
    if (!ta) {
      return res.status(404).json({ error: 'Teaching assistant not found' });
    }
    
    // التحقق من الصلاحية
    if (req.user.role !== 'admin' && req.user.role !== 'it') {
      if (req.user.userType === 'teaching-assistant') {
        return res.status(403).json({ error: 'Access denied' });
      } else if (req.user.id !== ta.supervisor_doctor_id) {
        return res.status(403).json({ error: 'Access denied' });
      }
    }
    
    const permissions = getTAPermissions(taId);
    
    res.json({
      taId: taId,
      taName: ta.name,
      doctorId: ta.supervisor_doctor_id,
      permissions: permissions,
      allPermissions: TA_PERMISSION_KEYS
    });
  } catch (error) {
    console.error('Error in GET /api/teaching-assistant/:taId/permissions:', error);
    res.status(500).json({ error: 'Internal server error', details: error.message });
  }
});

// PUT: تحديث صلاحيات معيد
app.put('/api/teaching-assistant/:taId/permissions', authenticateToken, (req, res) => {
  try {
    const taId = parseInt(req.params.taId);
    const { permissions } = req.body;
    
    if (!permissions || typeof permissions !== 'object') {
      return res.status(400).json({ error: 'Invalid permissions object' });
    }
    
    const ta = teachingAssistants.find(t => t.id === taId);
    
    if (!ta) {
      return res.status(404).json({ error: 'Teaching assistant not found' });
    }
    
    // التحقق من الصلاحية (فقط الدكتور المشرف)
    if (req.user.role !== 'admin' && req.user.role !== 'it') {
      if (req.user.id !== ta.supervisor_doctor_id) {
        return res.status(403).json({ error: 'Access denied. Only supervising doctor can modify permissions.' });
      }
    }
    
    // التأكد من أن كل الصلاحيات موجودة
    const completePermissions = {};
    TA_PERMISSION_KEYS.forEach(key => {
      completePermissions[key] = permissions[key] !== undefined ? permissions[key] : DEFAULT_TA_PERMISSIONS[key];
    });
    
    const savedPermissions = saveTAPermissions(taId, completePermissions);
    
    res.json({
      success: true,
      message: 'Permissions updated successfully',
      permissions: savedPermissions
    });
  } catch (error) {
    console.error('Error in PUT /api/teaching-assistant/:taId/permissions:', error);
    res.status(500).json({ error: 'Internal server error', details: error.message });
  }
});


// GET: جلب معلومات الدكتور الحالي
app.get('/api/doctor/profile', authenticateToken, (req, res) => {
  try {
    let doctorData = null;
    
    if (req.user.userType === 'teaching-assistant') {
      // معيد - نجيب معلومات الدكتور المشرف
      const ta = teachingAssistants.find(t => t.id === (req.user.taId || req.user.id));
      if (ta) {
        const doctor = doctors.find(d => d.id === ta.supervisor_doctor_id);
        if (doctor) {
          doctorData = {
            id: doctor.id,
            name: doctor.name,
            username: doctor.username,
            email: doctor.email,
            userType: 'doctor'
          };
        }
      }
    } else {
      // دكتور
      const doctor = doctors.find(d => d.id === req.user.id);
      if (doctor) {
        doctorData = {
          id: doctor.id,
          name: doctor.name,
          username: doctor.username,
          email: doctor.email,
          userType: 'doctor'
        };
      }
    }
    
    if (!doctorData) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    
    res.json(doctorData);
  } catch (error) {
    console.error('Error in GET /api/doctor/profile:', error);
    res.status(500).json({ error: 'Internal server error', details: error.message });
  }
});

// أضف هذا في ملف server.js بعد قسم ATTENDANCE SESSIONS APIs

// ============================================
// ACTIVE SESSIONS SYNC APIs - للمزامنة بين الأجهزة
// ============================================

let activeSessionsList = []; // جلسات نشطة على مستوى النظام
let sessionLastModified = {};

// POST: إنشاء جلسة جديدة (مع timestamp)
app.post('/api/active-sessions', authenticateToken, (req, res) => {
  const { sessionId, lectureId, doctorId, doctorName, subjectName, level, department, startTime, deviceInfo } = req.body;
  
  if (!sessionId || !lectureId || !doctorId) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const now = new Date().toISOString();
  
  const sessionData = {
    sessionId,
    lectureId,
    doctorId,
    doctorName: doctorName || 'Unknown',
    subjectName: subjectName || 'Unknown',
    level: level || null,
    department: department || null,
    startTime: startTime || now,
    lastHeartbeat: now,
    lastModified: now,
    deviceInfo: deviceInfo || { hostname: req.hostname, ip: req.ip },
    activeDevices: [{
      deviceId: req.body.deviceId || req.headers['user-agent'] + '_' + Date.now(),
      lastSeen: now,
      ip: req.ip
    }]
  };
  
  const existingIndex = activeSessionsList.findIndex(s => s.sessionId === sessionId);
  
  if (existingIndex >= 0) {
    // تحديث الجلسة الموجودة
    const existingDevices = activeSessionsList[existingIndex].activeDevices || [];
    const newDevice = sessionData.activeDevices[0];
    
    // إضافة الجهاز الجديد إذا لم يكن موجوداً
    if (!existingDevices.some(d => d.deviceId === newDevice.deviceId)) {
      existingDevices.push(newDevice);
    }
    
    activeSessionsList[existingIndex] = {
      ...activeSessionsList[existingIndex],
      ...sessionData,
      activeDevices: existingDevices,
      lastModified: now
    };
  } else {
    // إضافة جلسة جديدة
    activeSessionsList.push(sessionData);
  }
  
  // تحديث lastModified لهذه الجلسة
  sessionLastModified[sessionId] = now;
  
  // تنظيف الجلسات القديمة
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
  activeSessionsList = activeSessionsList.filter(s => new Date(s.lastHeartbeat) > fiveMinutesAgo);
  
  console.log(`✅ Active session registered: ${sessionId} for ${subjectName} (Total active: ${activeSessionsList.length})`);
  res.json({ success: true, session: sessionData, timestamp: now });
});

// GET: جلب الجلسات المحدثة فقط (Polling ذكي)
app.get('/api/active-sessions/doctor/:doctorId/updates', authenticateToken, (req, res) => {
  const doctorId = parseInt(req.params.doctorId);
  const lastSync = req.query.lastSync ? new Date(req.query.lastSync) : new Date(0);
  
  // تنظيف الجلسات القديمة أولاً
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
  activeSessionsList = activeSessionsList.filter(s => new Date(s.lastHeartbeat) > fiveMinutesAgo);
  
  // جلب الجلسات الخاصة بالدكتور
  const doctorSessions = activeSessionsList.filter(s => s.doctorId === doctorId);
  
  // التحقق من وجود تحديثات
  const hasUpdates = doctorSessions.some(s => new Date(s.lastModified || s.lastHeartbeat) > lastSync);
  
  if (hasUpdates) {
    // إرجاع جميع الجلسات إذا كان هناك تحديث
    res.json({
      updated: true,
      sessions: doctorSessions,
      timestamp: new Date().toISOString()
    });
  } else {
    // لا توجد تحديثات
    res.json({
      updated: false,
      sessions: doctorSessions,
      timestamp: new Date().toISOString()
    });
  }
});

// GET: جلب جميع الجلسات النشطة
app.get('/api/active-sessions', (req, res) => {
  // تنظيف الجلسات القديمة أولاً
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
  activeSessionsList = activeSessionsList.filter(s => new Date(s.lastHeartbeat) > fiveMinutesAgo);
  
  res.json(activeSessionsList);
});

// GET: جلب الجلسات النشطة لدكتور معين
app.get('/api/active-sessions/doctor/:doctorId', authenticateToken, (req, res) => {
  const doctorId = parseInt(req.params.doctorId);
  
  // تنظيف الجلسات القديمة
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
  activeSessionsList = activeSessionsList.filter(s => new Date(s.lastHeartbeat) > fiveMinutesAgo);
  
  const doctorSessions = activeSessionsList.filter(s => s.doctorId === doctorId);
  res.json(doctorSessions);
});

// POST: تحديث نبض الجلسة (heartbeat)
app.post('/api/active-sessions/:sessionId/heartbeat', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const sessionIndex = activeSessionsList.findIndex(s => s.sessionId === sessionId);
  
  if (sessionIndex >= 0) {
    activeSessionsList[sessionIndex].lastHeartbeat = new Date().toISOString();
    
    // تحديث معلومات الجهاز الحالي
    const deviceId = req.body.deviceId || req.headers['user-agent'] + '_' + Date.now();
    const existingDeviceIndex = activeSessionsList[sessionIndex].activeDevices.findIndex(d => d.deviceId === deviceId);
    
    if (existingDeviceIndex >= 0) {
      activeSessionsList[sessionIndex].activeDevices[existingDeviceIndex].lastSeen = new Date().toISOString();
    } else {
      activeSessionsList[sessionIndex].activeDevices.push({
        deviceId,
        lastSeen: new Date().toISOString(),
        ip: req.ip
      });
    }
    
    res.json({ success: true, lastHeartbeat: activeSessionsList[sessionIndex].lastHeartbeat });
  } else {
    res.status(404).json({ error: 'Session not found' });
  }
});

// DELETE: إنهاء جلسة نشطة
app.delete('/api/active-sessions/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const sessionIndex = activeSessionsList.findIndex(s => s.sessionId === sessionId);
  
  if (sessionIndex >= 0) {
    const endedSession = activeSessionsList[sessionIndex];
    activeSessionsList.splice(sessionIndex, 1);
    console.log(`✅ Active session ended: ${sessionId}`);
    res.json({ success: true, session: endedSession });
  } else {
    res.status(404).json({ error: 'Session not found' });
  }
});

// ============================================
// REAL-TIME SESSION NOTIFICATIONS
// ============================================

// تخزين الجلسات مع المستمعين
const sessionListeners = {};

// إضافة مستمع لجلسة معينة
app.post('/api/active-sessions/:sessionId/listen', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const { deviceId } = req.body;
  
  if (!sessionId) {
    return res.status(400).json({ error: 'Session ID required' });
  }
  
  if (!sessionListeners[sessionId]) {
    sessionListeners[sessionId] = [];
  }
  
  // إضافة المستمع إذا لم يكن موجوداً
  if (!sessionListeners[sessionId].includes(deviceId)) {
    sessionListeners[sessionId].push(deviceId);
  }
  
  console.log(`👂 Device ${deviceId} listening to session ${sessionId}`);
  res.json({ success: true, listeners: sessionListeners[sessionId].length });
});

// إزالة مستمع
app.post('/api/active-sessions/:sessionId/unlisten', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const { deviceId } = req.body;
  
  if (sessionListeners[sessionId]) {
    sessionListeners[sessionId] = sessionListeners[sessionId].filter(d => d !== deviceId);
    
    // تنظيف إذا لم يعد هناك مستمعين
    if (sessionListeners[sessionId].length === 0) {
      delete sessionListeners[sessionId];
    }
  }
  
  res.json({ success: true });
});

// إرسال إشعار لجميع المستمعين عند إنهاء الجلسة
function notifySessionEnded(sessionId, endedBy) {
  if (sessionListeners[sessionId] && sessionListeners[sessionId].length > 0) {
    console.log(`🔔 Notifying ${sessionListeners[sessionId].length} devices that session ${sessionId} ended by ${endedBy}`);
    
    // هنا يمكنك إضافة WebSocket أو Server-Sent Events
    // للتبسيط، سنستخدم endpoint للتحقق
    return sessionListeners[sessionId].length;
  }
  return 0;
}

// تحديث DELETE endpoint لإرسال الإشعارات
const originalDeleteActiveSession = app.delete; // نحتفظ بالمرجع الأصلي مؤقتاً

// نعدل DELETE endpoint
app.delete('/api/active-sessions/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const sessionIndex = activeSessionsList.findIndex(s => s.sessionId === sessionId);
  const endedBy = req.user?.username || 'Unknown';
  
  if (sessionIndex >= 0) {
    const endedSession = activeSessionsList[sessionIndex];
    
    // إرسال إشعار للمستمعين
    const notifiedCount = notifySessionEnded(sessionId, endedBy);
    
    // حذف الجلسة
    activeSessionsList.splice(sessionIndex, 1);
    
    // تنظيف المستمعين
    delete sessionListeners[sessionId];
    
    console.log(`✅ Active session ended: ${sessionId} by ${endedBy}, notified ${notifiedCount} devices`);
    res.json({ 
      success: true, 
      session: endedSession,
      notified: notifiedCount,
      endedBy: endedBy
    });
  } else {
    res.status(404).json({ error: 'Session not found' });
  }
});

// GET: التحقق من حالة الجلسة (Polling سريع)
app.get('/api/active-sessions/:sessionId/status', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const session = activeSessionsList.find(s => s.sessionId === sessionId);
  
  if (session) {
    res.json({ 
      active: true, 
      session: {
        sessionId: session.sessionId,
        lastHeartbeat: session.lastHeartbeat,
        activeDevices: session.activeDevices?.length || 1
      }
    });
  } else {
    res.json({ 
      active: false, 
      message: 'Session has ended' 
    });
  }
});

// ============================================
// ATTENDANCE SESSION DATA APIs - للمزامنة بين الأجهزة
// ============================================

let sessionAttendanceData = {}; // تخزين بيانات الحضور لكل جلسة

// POST: حفظ بيانات حضور جلسة معينة
app.post('/api/attendance-session-data/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const { records, pending, lastUpdate } = req.body;
  
  if (!sessionId) {
    return res.status(400).json({ error: 'Session ID required' });
  }
  
  // تخزين البيانات مع timestamp
  sessionAttendanceData[sessionId] = {
    records: records || [],
    pending: pending || [],
    lastUpdate: lastUpdate || new Date().toISOString(),
    updatedBy: req.user.username,
    updatedAt: new Date().toISOString()
  };
  
  console.log(`📊 Attendance data saved for session ${sessionId}: ${pending?.length || 0} pending, ${records?.filter(r => r.confirmed).length || 0} confirmed`);
  
  res.json({ 
    success: true, 
    message: 'Attendance data saved',
    timestamp: sessionAttendanceData[sessionId].lastUpdate
  });
});

// GET: جلب بيانات حضور جلسة معينة
app.get('/api/attendance-session-data/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  
  const data = sessionAttendanceData[sessionId];
  
  if (data) {
    res.json({
      success: true,
      sessionId: sessionId,
      records: data.records || [],
      pending: data.pending || [],
      lastUpdate: data.lastUpdate,
      updatedAt: data.updatedAt,
      updatedBy: data.updatedBy
    });
  } else {
    // إرجاع بيانات فارغة إذا لم توجد
    res.json({
      success: true,
      sessionId: sessionId,
      records: [],
      pending: [],
      lastUpdate: null,
      message: 'No attendance data found for this session'
    });
  }
});

// DELETE: حذف بيانات جلسة (عند انتهائها)
app.delete('/api/attendance-session-data/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  
  if (sessionAttendanceData[sessionId]) {
    delete sessionAttendanceData[sessionId];
    console.log(`🗑️ Attendance data deleted for session ${sessionId}`);
  }
  
  res.json({ success: true, message: 'Session data cleared' });
});

// GET: جلب إحصائيات عامة للجلسات النشطة
app.get('/api/attendance-session-stats', authenticateToken, (req, res) => {
  const stats = {};
  
  Object.keys(sessionAttendanceData).forEach(sessionId => {
    const data = sessionAttendanceData[sessionId];
    stats[sessionId] = {
      pendingCount: data.pending?.length || 0,
      confirmedCount: data.records?.filter(r => r.confirmed).length || 0,
      totalRecords: data.records?.length || 0,
      lastUpdate: data.lastUpdate
    };
  });
  
  res.json(stats);
});

// ============================================
// ATTENDANCE REPORTS SYNC APIs - للمزامنة بين الأجهزة
// ============================================

// POST: إضافة تقرير جديد (من أي جهاز)
app.post('/api/attendance-reports', authenticateToken, (req, res) => {
  const reportData = req.body;
  
  // التحقق من البيانات المطلوبة
  if (!reportData.sessionId || !reportData.lectureId) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  // التأكد من وجود sessionId
  if (!reportData.sessionId) {
    reportData.sessionId = `REP-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
  }
  
  // إضافة معرف فريد و timestamp
  const newReport = {
    id: attendanceReports.length ? Math.max(...attendanceReports.map(r => r.id)) + 1 : 1,
    ...reportData,
    createdAt: new Date().toISOString(),
    createdBy: req.user.username,
    createdById: req.user.id,
    syncedAt: new Date().toISOString()
  };
  
  // التحقق من عدم وجود تقرير مكرر لنفس الجلسة
  const existingIndex = attendanceReports.findIndex(r => r.sessionId === newReport.sessionId);
  
  if (existingIndex >= 0) {
    // تحديث التقرير الموجود
    attendanceReports[existingIndex] = {
      ...attendanceReports[existingIndex],
      ...newReport,
      updatedAt: new Date().toISOString(),
      updatedBy: req.user.username
    };
    console.log(`📝 Updated existing report for session ${newReport.sessionId}`);
  } else {
    // إضافة تقرير جديد
    attendanceReports.push(newReport);
    console.log(`✅ New report saved for session ${newReport.sessionId}`);
  }
  
  // حفظ في الملف
  saveJSON('attendance_reports.json', attendanceReports);
  
  res.json({ 
    success: true, 
    message: 'Report saved successfully',
    report: newReport,
    isNew: existingIndex === -1
  });
});

// GET: جلب جميع التقارير لدكتور معين (مع فلترة)
app.get('/api/attendance-reports/doctor/:doctorId', authenticateToken, (req, res) => {
  const doctorId = parseInt(req.params.doctorId);
  
  // فلترة التقارير الخاصة بالدكتور
  let doctorReports = attendanceReports.filter(r => r.doctorId === doctorId);
  
  // إضافة معلومات إضافية للتصحيح
  console.log(`📊 Found ${doctorReports.length} reports for doctor ${doctorId}`);
  
  res.json(doctorReports);
});

// GET: جلب تقرير محدد
app.get('/api/attendance-reports/session/:sessionId', authenticateToken, (req, res) => {
  const sessionId = req.params.sessionId;
  const report = attendanceReports.find(r => r.sessionId === sessionId);
  
  if (report) {
    res.json(report);
  } else {
    res.status(404).json({ error: 'Report not found' });
  }
});

// DELETE: حذف تقرير (اختياري)
app.delete('/api/attendance-reports/:id', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const index = attendanceReports.findIndex(r => r.id === id);
  
  if (index >= 0) {
    const deleted = attendanceReports[index];
    attendanceReports.splice(index, 1);
    saveJSON('attendance_reports.json', attendanceReports);
    res.json({ success: true, message: 'Report deleted', report: deleted });
  } else {
    res.status(404).json({ error: 'Report not found' });
  }
});

//=============================================================sd=sds=d=s=ds=d=s=\
// ============================================
// CAMERA REQUEST API - للتحكم في فتح الكاميرا على جهاز الهوست
// ============================================

// تخزين اتصالات WebSocket من جهاز الهوست
const hostConnections = new Set();

// API لطلب فتح الكاميرا على جهاز الهوست
app.post('/api/camera/request', authenticateToken, (req, res) => {
    const { sessionId, lectureId, doctorName } = req.body;
    const clientIp = req.ip || req.socket.remoteAddress.replace('::ffff:', '');

    console.log('='.repeat(50));
    console.log(`📷 Camera request received:`);
    console.log(`   - From: ${clientIp}`);
    console.log(`   - Session: ${sessionId}`);
    console.log(`   - Lecture: ${lectureId}`);
    console.log(`   - Doctor: ${doctorName}`);
    console.log(`   - Host Connections: ${hostConnections.size}`);

    // إرسال الأمر إلى جهاز الهوست فقط عبر WebSocket
    if (hostConnections.size > 0) {
        const message = JSON.stringify({
            type: 'OPEN_CAMERA',
            payload: {
                sessionId,
                lectureId,
                doctorName,
                requestedBy: clientIp,
                doctorId: req.user.id,
                token: req.headers['authorization'].split(' ')[1],
                timestamp: Date.now()
            }
        });

        let sentCount = 0;
        // أرسل إلى جميع اتصالات الهوست
        hostConnections.forEach(ws => {
            if (ws.readyState === 1) { // WebSocket.OPEN = 1
                ws.send(message);
                sentCount++;
                console.log(`📨 Command sent to host device.`);
            } else {
                console.log(`⚠️ WebSocket not open, state: ${ws.readyState}`);
            }
        });

        if (sentCount > 0) {
            console.log(`✅ Camera request sent to ${sentCount} host device(s)`);
            res.json({ 
                success: true, 
                message: 'Camera activation request sent to host device.',
                cameraOnHost: true 
            });
        } else {
            console.log('❌ No open WebSocket connections to host');
            res.status(503).json({ 
                success: false, 
                error: 'Host device is connected but WebSocket is not open.' 
            });
        }

    } else {
        console.log('❌ No host device connected via WebSocket.');
        console.log('   Please ensure host_listener.html is open on the host machine.');
        res.status(503).json({ 
            success: false, 
            error: 'Host device is not connected. Please ensure the host listener page is open on the server machine.' 
        });
    }
});

// ============================================
// DEVELOPER LOGIN - FOR SYSTEM DASHBOARD
// ============================================

app.post('/api/dev/login', (req, res) => {
  const { username, password } = req.body || {};
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  // البحث عن مستخدم dev
  const devUser = users.find(u => u.username === username && u.password === password);
  
  if (devUser && devUser.role === 'admin') {
    const token = jwt.sign(
      { 
        id: devUser.id, 
        username: devUser.username, 
        role: devUser.role 
      }, 
      JWT_SECRET, 
      { expiresIn: '8h' }
    );
    
    return res.json({ 
      token, 
      user: { 
        id: devUser.id,
        username: devUser.username, 
        role: devUser.role 
      } 
    });
  }
  
  return res.status(401).json({ error: 'Invalid developer credentials' });
});

// ============================================
// SYSTEM MONITORING APIs - FOR DEV DASHBOARD
// ============================================


// Get all students (بدون توكن - للقراءة فقط)
app.get('/api/students-public', (req, res) => {
  res.json(students);
});

// Get all doctors (بدون توكن - للقراءة فقط)
app.get('/api/doctors-public', (req, res) => {
  res.json(doctors);
});

// Get all subjects (بدون توكن - للقراءة فقط)
app.get('/api/subjects-public', (req, res) => {
  const enriched = subjects.map(s => ({
    ...s,
    doctor_name: doctors.find(d => d.id === s.doctor_id)?.name || 'Not Assigned'
  }));
  res.json(enriched);
});

// Get all lectures (بدون توكن - للقراءة فقط)
app.get('/api/lectures-public', (req, res) => {
  res.json(lectures);
});

// Get all users (بدون توكن - للقراءة فقط)
app.get('/api/users-public', (req, res) => {
  const safeUsers = users.map(u => ({ 
    id: u.id, 
    username: u.username, 
    role: u.role
  }));
  res.json(safeUsers);
});

// Get system stats (بدون توكن)
app.get('/api/system-stats', (req, res) => {
  const stats = {
    version: '2.0.0',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    database: {
      students: students.length,
      doctors: doctors.length,
      subjects: subjects.length,
      lectures: lectures.length,
      users: users.length
    }
  };
  
  // Get last backup if exists
  if (fs.existsSync(BACKUPS_DIR)) {
    const backups = fs.readdirSync(BACKUPS_DIR).filter(f => f.endsWith('.zip'));
    if (backups.length > 0) {
      const lastBackup = backups.sort().reverse()[0];
      const backupStats = fs.statSync(path.join(BACKUPS_DIR, lastBackup));
      stats.lastBackup = {
        name: lastBackup,
        time: backupStats.birthtime
      };
    }
  }
  
  res.json(stats);
});



// GET: جلب الـ blacklist
app.get('/api/blacklist', (req, res) => {
    const blacklistPath = path.join(DB_DIR, 'ip_blacklist.json');
    let blacklist = [];
    
    if (fs.existsSync(blacklistPath)) {
        try {
            blacklist = JSON.parse(fs.readFileSync(blacklistPath, 'utf8'));
        } catch(e) {}
    }
    
    res.json({ blacklist });
});

// POST: إضافة IP إلى الـ blacklist
app.post('/api/blacklist', (req, res) => {
    const { ip } = req.body;
    if (!ip) return res.status(400).json({ error: 'IP required' });
    
    const blacklistPath = path.join(DB_DIR, 'ip_blacklist.json');
    let blacklist = [];
    
    if (fs.existsSync(blacklistPath)) {
        try {
            blacklist = JSON.parse(fs.readFileSync(blacklistPath, 'utf8'));
        } catch(e) {}
    }
    
    if (!blacklist.includes(ip)) {
        blacklist.push(ip);
        fs.writeFileSync(blacklistPath, JSON.stringify(blacklist, null, 2));
        console.log(`🔒 IP ${ip} added to blacklist`);
        // تحديث الذاكرة
        ipBlacklist = blacklist;
        res.json({ success: true, message: `IP ${ip} blacklisted`, blacklist });
    } else {
        res.json({ success: false, message: 'IP already blacklisted' });
    }
});

// DELETE: إزالة IP من الـ blacklist
app.delete('/api/blacklist/:ip', (req, res) => {
    const ip = req.params.ip;
    const blacklistPath = path.join(DB_DIR, 'ip_blacklist.json');
    let blacklist = [];
    
    if (fs.existsSync(blacklistPath)) {
        try {
            blacklist = JSON.parse(fs.readFileSync(blacklistPath, 'utf8'));
        } catch(e) {}
    }
    
    const newBlacklist = blacklist.filter(i => i !== ip);
    fs.writeFileSync(blacklistPath, JSON.stringify(newBlacklist, null, 2));
    ipBlacklist = newBlacklist;
    console.log(`🔓 IP ${ip} removed from blacklist`);
    
    res.json({ success: true, message: `IP ${ip} removed from blacklist`, blacklist: newBlacklist });
});

// ============================================
// ACTIVE SESSIONS TRACKING - REAL-TIME
// ============================================

let activeSessionsStore = [];

// Middleware لتسجيل الجلسات من جميع الطلبات المحمية
app.use((req, res, next) => {
    const clientIp = req.ip || req.socket.remoteAddress.replace('::ffff:', '');
    
    // التحقق من وجود توكن في الطلب
    if (req.headers.authorization) {
        const token = req.headers.authorization.split(' ')[1];
        if (token) {
            try {
                let userData = null;
                
                // محاولة فك JWT
                try {
                    userData = jwt.verify(token, JWT_SECRET);
                } catch (jwtError) {
                    // محاولة فك Base64
                    try {
                        const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
                        if (decoded.exp && decoded.exp > Date.now()) {
                            userData = decoded;
                        }
                    } catch (base64Error) {}
                }
                
                if (userData && userData.id) {
                    // تحديد نوع المستخدم
                    let userType = 'User';
                    let displayName = userData.username || userData.name || `User_${userData.id}`;
                    
                    if (userData.role === 'doctor' || userData.userType === 'doctor') {
                        userType = 'Doctor';
                        displayName = userData.name || userData.username;
                    } else if (userData.role === 'student' || userData.userType === 'student') {
                        userType = 'Student';
                        displayName = userData.name || userData.username;
                    } else if (userData.role === 'admin') {
                        userType = 'Admin';
                    } else if (userData.role === 'it') {
                        userType = 'IT';
                    } else if (userData.userType === 'teaching-assistant') {
                        userType = 'Teaching Assistant';
                        displayName = userData.name || userData.username;
                    }
                    
                    // البحث عن جلسة موجودة
                    const existingIndex = activeSessionsStore.findIndex(s => s.userId === userData.id && s.isActive);
                    
                    if (existingIndex === -1) {
                        // إضافة جلسة جديدة
                        const newSession = {
                            sessionId: `${userData.id}_${Date.now()}`,
                            userId: userData.id,
                            username: displayName,
                            role: userData.role || userData.userType || 'user',
                            type: userType,
                            ip: clientIp,
                            userAgent: req.headers['user-agent'] || 'Unknown',
                            loginTime: new Date().toISOString(),
                            lastActive: new Date().toISOString(),
                            isActive: true
                        };
                        activeSessionsStore.push(newSession);
                        console.log(`✅ [NEW SESSION] ${userType}: ${displayName} from ${clientIp}`);
                    } else {
                        // تحديث آخر نشاط و IP
                        activeSessionsStore[existingIndex].lastActive = new Date().toISOString();
                        activeSessionsStore[existingIndex].ip = clientIp;
                        console.log(`🔄 [UPDATE] ${userType}: ${displayName} active at ${new Date().toLocaleTimeString()}`);
                    }
                }
            } catch (e) {
                // تجاهل أخطاء فك التوكن
            }
        }
    }
    
    next();
});

// GET: جلب جميع الجلسات النشطة (مع تنظيف الجلسات المنتهية)
app.get('/api/active-sessions-all', (req, res) => {
    // تنظيف الجلسات القديمة (أكثر من 30 دقيقة بدون نشاط)
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
    const beforeCount = activeSessionsStore.length;
    
    activeSessionsStore = activeSessionsStore.filter(session => 
        session.isActive && new Date(session.lastActive) > thirtyMinutesAgo
    );
    
    if (beforeCount !== activeSessionsStore.length) {
        console.log(`🧹 Cleaned ${beforeCount - activeSessionsStore.length} expired sessions`);
    }
    
    console.log(`📊 Current active sessions: ${activeSessionsStore.length}`);
    activeSessionsStore.forEach(s => {
        console.log(`   - ${s.type}: ${s.username} (${s.ip}) - Last active: ${new Date(s.lastActive).toLocaleTimeString()}`);
    });
    
    res.json({ 
        sessions: activeSessionsStore,
        count: activeSessionsStore.length,
        timestamp: new Date().toISOString()
    });
});

// POST: إنهاء جلسة حسب username
app.post('/api/terminate-session-by-name/:username', (req, res) => {
    const username = decodeURIComponent(req.params.username);
    let terminatedCount = 0;
    
    activeSessionsStore = activeSessionsStore.map(session => {
        if (session.username === username && session.isActive) {
            terminatedCount++;
            return { ...session, isActive: false };
        }
        return session;
    });
    
    // إزالة الجلسات المنتهية من المصفوفة
    activeSessionsStore = activeSessionsStore.filter(s => s.isActive);
    
    console.log(`🔴 Terminated ${terminatedCount} session(s) for ${username}`);
    res.json({ success: true, message: `${terminatedCount} session(s) terminated` });
});

// POST: إنهاء جميع الجلسات
app.post('/api/terminate-all-sessions', (req, res) => {
    const count = activeSessionsStore.length;
    activeSessionsStore = [];
    console.log(`🔴 All ${count} sessions terminated`);
    res.json({ success: true, message: `All ${count} sessions terminated` });
});


// ============================================
// IP BLACKLIST MIDDLEWARE
// ============================================

let ipBlacklist = [];

// تحميل الـ blacklist من الملف
function loadIpBlacklist() {
    const blacklistPath = path.join(DB_DIR, 'ip_blacklist.json');
    if (fs.existsSync(blacklistPath)) {
        try {
            const content = fs.readFileSync(blacklistPath, 'utf8');
            ipBlacklist = JSON.parse(content);
            console.log(`📋 Loaded ${ipBlacklist.length} IPs to blacklist`);
        } catch(e) {
            ipBlacklist = [];
        }
    } else {
        fs.writeFileSync(blacklistPath, JSON.stringify([], null, 2));
        ipBlacklist = [];
    }
}

// Middleware لمنع الـ IPs المحظورة
app.use((req, res, next) => {
    loadIpBlacklist();
    const clientIp = req.ip || req.socket.remoteAddress.replace('::ffff:', '');
    
    if (ipBlacklist.includes(clientIp)) {
        console.log(`🚫 Blocked request from blacklisted IP: ${clientIp} to ${req.path}`);
        return res.status(403).json({ 
            error: 'Access denied. Your IP has been blacklisted.',
            ip: clientIp
        });
    }
    next();
});

// تحميل الـ blacklist عند بدء التشغيل
loadIpBlacklist();

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on:`);
  console.log(`   - Local:   http://localhost:${PORT}`);
  console.log(`   - Network: http://${getLocalIP()}:${PORT}`);
  console.log(`📂 Database directory: ${DB_DIR}`);
  console.log(`📦 Backups directory: ${BACKUPS_DIR}`);
  console.log(`🗑️ Recycle Bin enabled with ${recycleBin.length} entries`);
  console.log(`🔑 Default users: admin/admin, it/it, mng/mng, emp/emp`);
  console.log(`📊 Initial data counts:`);
  console.log(`   - Users: ${users.length}`);
  console.log(`   - Students: ${students.length}`);
  console.log(`   - Doctors: ${doctors.length}`);
  console.log(`   - Subjects: ${subjects.length}`);
  console.log(`   - Lectures: ${lectures.length}`);
  console.log(`   - Recycle Bin: ${recycleBin.length}`);
  
  // تحقق من وجود مجلدات أساسية
  if (!fs.existsSync(DB_DIR)) {
    console.warn(`⚠️ Database directory does not exist: ${DB_DIR}`);
    console.log(`📝 Creating database directory...`);
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
});

// دالة مساعدة لجلب الـ IP المحلي
function getLocalIP() {
  const interfaces = require('os').networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return '127.0.0.1';
}

// Logging middleware - معدل
app.use((req, res, next) => {
  const clientIP = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  console.log(`${new Date().toISOString()} [${clientIP}] ${req.method} ${req.url}`);
  next();
});