// update_student_passwords.js
// تشغيل هذا الملف مرة واحدة لتحديث جميع كلمات مرور الطلاب إلى آخر 4 أرقام

const fs = require('fs');
const path = require('path');

const DB_DIR = path.join(__dirname, 'database');
const STUDENTS_FILE = path.join(DB_DIR, 'students.json');
const STUDENT_LOGIN_FILE = path.join(DB_DIR, 'student_login.json');

// قراءة بيانات الطلاب
let students = [];
try {
  students = JSON.parse(fs.readFileSync(STUDENTS_FILE, 'utf8'));
  console.log(`📚 Loaded ${students.length} students`);
} catch (error) {
  console.error('❌ Error loading students.json:', error);
  process.exit(1);
}

// قراءة بيانات تسجيل الدخول الحالية
let studentLoginData = [];
try {
  if (fs.existsSync(STUDENT_LOGIN_FILE)) {
    studentLoginData = JSON.parse(fs.readFileSync(STUDENT_LOGIN_FILE, 'utf8'));
    console.log(`🔑 Loaded ${studentLoginData.length} existing login records`);
  }
} catch (error) {
  console.log('📝 No existing login records found, creating new file');
  studentLoginData = [];
}

// إنشاء خريطة للحسابات الموجودة
const existingAccounts = new Map();
studentLoginData.forEach(account => {
  existingAccounts.set(account.student_id, account);
});

let newAccounts = [];
let updatedAccounts = [];

// المرور على جميع الطلاب
students.forEach(student => {
  const studentId = student.student_id.toString();
  const defaultPassword = studentId.slice(-4); // آخر 4 أرقام
  
  if (!existingAccounts.has(student.student_id)) {
    // إنشاء حساب جديد
    const newAccount = {
      id: studentLoginData.length + newAccounts.length + 1,
      student_id: student.student_id,
      student_name: student.name,
      student_level: student.level || 1,
      student_department: student.department || 'General',
      password: defaultPassword,
      created_at: new Date().toISOString(),
      last_login: null,
      login_count: 0,
      is_default_password: true
    };
    newAccounts.push(newAccount);
    console.log(`✅ Created: ${student.name} (${student.student_id}) -> Password: ${defaultPassword}`);
  } else {
    // تحديث الحساب الموجود
    const existingAccount = existingAccounts.get(student.student_id);
    if (existingAccount.password !== defaultPassword) {
      const accountIndex = studentLoginData.findIndex(a => a.student_id === student.student_id);
      if (accountIndex !== -1) {
        studentLoginData[accountIndex].password = defaultPassword;
        studentLoginData[accountIndex].updated_at = new Date().toISOString();
        studentLoginData[accountIndex].is_default_password = true;
        updatedAccounts.push(student.student_id);
        console.log(`🔄 Updated: ${student.name} (${student.student_id}) -> New Password: ${defaultPassword}`);
      }
    }
  }
});

// إضافة الحسابات الجديدة
studentLoginData = [...studentLoginData, ...newAccounts];

// حفظ الملف
fs.writeFileSync(STUDENT_LOGIN_FILE, JSON.stringify(studentLoginData, null, 2));
console.log('\n==========================================');
console.log(`✅ Total students: ${students.length}`);
console.log(`✅ Existing accounts updated: ${updatedAccounts.length}`);
console.log(`✅ New accounts created: ${newAccounts.length}`);
console.log(`✅ Total login records: ${studentLoginData.length}`);
console.log('==========================================');

// عرض نموذج لبعض الحسابات
console.log('\n📋 Sample of first 5 accounts:');
studentLoginData.slice(0, 5).forEach(account => {
  console.log(`   ${account.student_id} -> ${account.password} (${account.student_name})`);
});





//جزء خاص بالسيرفير 

// ============================================
// AUTO-CREATE DEFAULT STUDENT LOGIN CREDENTIALS
// ============================================

// دالة لإنشاء حسابات افتراضية لجميع الطلاب
function initializeDefaultStudentLogins() {
  console.log('🔄 Initializing default student login credentials...');
  
  // تحميل بيانات تسجيل الدخول الحالية
  let studentLoginData = [];
  try {
    studentLoginData = loadJSON('student_login.json');
  } catch (error) {
    studentLoginData = [];
  }

  // إنشاء خريطة للحسابات الموجودة
  const existingAccounts = new Map();
  studentLoginData.forEach(account => {
    existingAccounts.set(account.student_id, account);
  });

  let newAccountsCount = 0;
  let updatedCount = 0;

  // المرور على جميع الطلاب
  students.forEach(student => {
    // استخراج آخر 4 أرقام من student_id
    const studentIdStr = student.student_id.toString();
    const last4Digits = studentIdStr.slice(-4); // آخر 4 أرقام
    
    // التأكد من أن آخر 4 أرقام تحتوي على أرقام فقط
    const defaultPassword = last4Digits.replace(/[^0-9]/g, '');
    
    // إذا كان الطالب لا يملك حساباً
    if (!existingAccounts.has(student.student_id)) {
      // إنشاء حساب جديد
      const newLogin = {
        id: studentLoginData.length + newAccountsCount + 1,
        student_id: student.student_id,
        student_name: student.name,
        student_level: student.level || 1,
        student_department: student.department || 'General',
        password: defaultPassword, // آخر 4 أرقام من student_id
        created_at: new Date().toISOString(),
        last_login: null,
        login_count: 0,
        is_default_password: true // علامة تشير إلى أن هذه كلمة مرور افتراضية
      };
      
      studentLoginData.push(newLogin);
      newAccountsCount++;
      console.log(`   ✅ Created account for ${student.name} (${student.student_id}) with default password: ${defaultPassword}`);
    } else {
      // تحديث الحساب الموجود إذا كان لا يزال يستخدم كلمة المرور الافتراضية
      const existingAccount = existingAccounts.get(student.student_id);
      
      // إذا كان الحساب موجوداً ولكن لم يتم تحديثه بعد
      if (existingAccount.password !== defaultPassword && existingAccount.is_default_password !== false) {
        // تحديث كلمة المرور إلى آخر 4 أرقام
        const accountIndex = studentLoginData.findIndex(a => a.student_id === student.student_id);
        if (accountIndex !== -1) {
          studentLoginData[accountIndex].password = defaultPassword;
          studentLoginData[accountIndex].updated_at = new Date().toISOString();
          studentLoginData[accountIndex].is_default_password = true;
          updatedCount++;
          console.log(`   🔄 Updated password for ${student.name} (${student.student_id}) to: ${defaultPassword}`);
        }
      }
    }
  });

  // حفظ التغييرات إذا وجدت
  if (newAccountsCount > 0 || updatedCount > 0) {
    saveJSON('student_login.json', studentLoginData);
    console.log(`✅ Created ${newAccountsCount} new accounts, updated ${updatedCount} accounts`);
  } else {
    console.log('✅ All student login credentials are up to date');
  }

  return studentLoginData;
}

// استدعاء الدالة بعد تحميل جميع البيانات
setTimeout(() => {
  if (students && students.length > 0) {
    initializeDefaultStudentLogins();
  }
}, 1000);
