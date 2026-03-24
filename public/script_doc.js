<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Traxa Doctor Management System</title>
  <!-- QR Code and PDF Libraries -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"></script>
  <!-- إضافة مكتبة SheetJS لقراءة وكتابة ملفات Excel -->
<script src="https://cdn.sheetjs.com/xlsx-0.20.2/package/dist/xlsx.full.min.js"></script>
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"/>
<!-- استبدل قسم Style بالكامل بهذا الكود -->
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }
    
    body {
        font-family: 'Inter', sans-serif;
        background: linear-gradient(135deg, #0f172a, #1e293b);
        color: white;
        min-height: 100vh;
    }
    
    .login-container {
        background: rgba(15, 23, 42, 0.9);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 2rem;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    }
    
    .btn-primary {
        background: linear-gradient(90deg, #0ea5e9, #0284c7);
        transition: all 0.3s;
        border-radius: 14px;
    }
    
    .btn-primary:hover {
        background: linear-gradient(90deg, #0284c7, #0369a1);
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(14, 165, 233, 0.4);
    }
    
    .card {
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
        background: rgba(30, 41, 59, 0.8);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 24px;
    }
    
    .card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        border-color: #0ea5e9;
    }
    
    .toast {
        animation: slideIn 0.3s ease forwards;
        border-radius: 16px;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .stat-card {
        border-radius: 24px;
        backdrop-filter: blur(8px);
        box-shadow: 0 15px 30px -12px rgba(0, 0, 0, 0.6);
        transition: all 0.3s ease;
        border: 1px solid rgba(255, 255, 255, 0.1);
        padding: 20px;
        background: linear-gradient(135deg, #0ea5e9, #0284c7);
    }
    
    .stat-card:hover {
        transform: translateY(-6px) scale(1.02);
        box-shadow: 0 25px 40px -12px rgba(14, 165, 233, 0.5);
    }
    
    .stat-card.purple {
        background: linear-gradient(135deg, #8b5cf6, #6d28d9);
    }
    
    .stat-card.green {
        background: linear-gradient(135deg, #10b981, #059669);
    }
    
    .stat-card.orange {
        background: linear-gradient(135deg, #f59e0b, #d97706);
    }
    
    .table-container {
        background: rgba(15, 23, 42, 0.7);
        backdrop-filter: blur(10px);
        border-radius: 24px;
        padding: 24px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 15px 35px -15px rgba(0, 0, 0, 0.5);
        transition: all 0.3s ease;
    }
    
    .table-container:hover {
        border-color: rgba(14, 165, 233, 0.3);
    }
    
    table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0 8px;
    }
    
    thead tr {
        background: linear-gradient(90deg, #0ea5e9, #0284c7);
        border-radius: 16px !important;
        overflow: hidden;
    }
    
    th {
        padding: 16px;
        text-align: left;
        font-weight: 600;
        color: white;
        font-size: 0.85rem;
        letter-spacing: 0.3px;
        text-transform: uppercase;
    }
    
    th:first-child {
        border-top-left-radius: 16px;
        border-bottom-left-radius: 16px;
    }
    
    th:last-child {
        border-top-right-radius: 16px;
        border-bottom-right-radius: 16px;
    }
    
    td {
        padding: 16px;
        background: rgba(255, 255, 255, 0.03);
        border-bottom: none;
        border-radius: 12px !important;
        transition: all 0.2s ease;
    }
    
    tr:hover td {
        background: rgba(14, 165, 233, 0.15);
        transform: scale(1.01);
        box-shadow: 0 4px 12px rgba(14, 165, 233, 0.2);
    }
    
    input,
    select {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: white;
        border-radius: 14px;
        padding: 12px 16px;
        font-size: 0.95rem;
        transition: all 0.2s ease;
    }
    
    input:focus,
    select:focus {
        border-color: #0ea5e9;
        outline: none;
        box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.2);
    }
    
    .nav-btn {
        transition: all 0.3s ease;
        border-radius: 14px;
        font-weight: 500;
        position: relative;
        overflow: hidden;
    }
    
    .nav-btn:hover {
        background: rgba(14, 165, 233, 0.2);
        transform: translateX(5px);
    }
    
    .nav-btn.active {
        background: linear-gradient(90deg, rgba(14, 165, 233, 0.3), rgba(2, 132, 199, 0.3));
        border-left: 4px solid #0ea5e9;
        box-shadow: 0 4px 12px rgba(14, 165, 233, 0.3);
    }
    
    .sidebar {
        background: linear-gradient(180deg, #1e293b, #0f172a);
        width: 280px;
        box-shadow: 4px 0 10px rgba(0, 0, 0, 0.3);
        border-right: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    .badge {
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
    }
    
    .badge-present {
        background: rgba(16, 185, 129, 0.2);
        color: #10b981;
    }
    
    .badge-absent {
        background: rgba(239, 68, 68, 0.2);
        color: #ef4444;
    }
    
    .badge-live {
        background: rgba(239, 68, 68, 0.2);
        color: #ef4444;
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
    }
    
    .spinner {
        border: 4px solid rgba(255, 255, 255, 0.1);
        border-left-color: #0ea5e9;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    .profile-card {
        background: rgba(17, 25, 40, 0.80);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(14, 165, 233, 0.25);
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05) inset;
        border-radius: 2rem;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        animation: profileEntrance 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        transform-origin: top center;
    }
    
    @keyframes profileEntrance {
        0% {
            opacity: 0;
            transform: translateY(20px) scale(0.98);
        }
        100% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
    
    .profile-card:hover {
        box-shadow: 0 30px 60px -12px rgba(14, 165, 233, 0.3);
    }
    
    .profile-avatar-wrapper {
        position: relative;
        display: inline-block;
    }
    
    .profile-avatar {
        width: 140px;
        height: 140px;
        border-radius: 50%;
        background: linear-gradient(135deg, #0ea5e9, #0284c7);
        border: 4px solid rgba(255, 255, 255, 0.15);
        box-shadow: 0 20px 35px -8px rgba(14, 165, 233, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 4rem;
        font-weight: 700;
        color: white;
        transition: all 0.3s ease;
    }
    
    .avatar-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease, transform 0.3s ease;
        backdrop-filter: blur(4px);
        border: 4px solid rgba(255, 255, 255, 0.2);
        cursor: default;
        transform: scale(0.9);
    }
    
    .profile-avatar-wrapper:hover .avatar-overlay {
        opacity: 1;
        transform: scale(1);
    }
    
    .status-badge {
        background: rgba(16, 185, 129, 0.15);
        border: 1px solid rgba(16, 185, 129, 0.4);
        color: #10b981;
        padding: 0.35rem 1.2rem;
        border-radius: 100px;
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 0.3px;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        box-shadow: 0 0 15px rgba(16, 185, 129, 0.2);
        backdrop-filter: blur(4px);
    }
    
    .info-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1.75rem;
        margin-top: 2.5rem;
    }
    
    .info-field {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(14, 165, 233, 0.2);
        border-radius: 1.5rem;
        padding: 1.5rem 1.75rem;
        backdrop-filter: blur(4px);
        transition: all 0.2s ease;
    }
    
    .info-field:hover {
        background: rgba(14, 165, 233, 0.1);
        border-color: #0ea5e9;
        transform: translateY(-2px);
    }
    
    .field-label {
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #94a3b8;
        margin-bottom: 0.5rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .field-label i {
        color: #0ea5e9;
        font-size: 0.875rem;
    }
    
    .field-value {
        font-size: 1.35rem;
        font-weight: 600;
        color: white;
        line-height: 1.4;
        word-break: break-word;
    }
    
    .collapse-panel {
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        margin-top: 2.75rem;
        padding-top: 2rem;
    }
    
    .collapse-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        user-select: none;
        padding: 0.9rem 1.5rem;
        border-radius: 1.25rem;
        transition: all 0.2s ease;
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid transparent;
    }
    
    .collapse-header:hover {
        background: rgba(14, 165, 233, 0.15);
        border-color: rgba(14, 165, 233, 0.3);
        padding-left: 2rem;
        padding-right: 2rem;
    }
    
    .collapse-header i {
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        font-size: 1.3rem;
        color: #0ea5e9;
    }
    
    .collapse-header.open i {
        transform: rotate(90deg);
    }
    
    .collapse-content {
        max-height: 0;
        opacity: 0;
        overflow: hidden;
        transition: max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease, margin 0.3s;
        margin-top: 0;
    }
    
    .collapse-content.open {
        opacity: 1;
        margin-top: 2rem;
    }
    
    .password-field-wrapper {
        background: rgba(0, 0, 0, 0.3);
        border-radius: 1.5rem;
        border: 1px solid rgba(255, 255, 255, 0.08);
        padding: 0.2rem 0.2rem 0.2rem 1.75rem;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        backdrop-filter: blur(4px);
    }
    
    .password-field-wrapper:focus-within {
        border-color: #0ea5e9;
        box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.3);
        background: rgba(14, 165, 233, 0.1);
    }
    
    .password-field-wrapper input {
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0.9rem 0.5rem !important;
        flex: 1;
        font-size: 1rem;
    }
    
    .password-field-wrapper input::placeholder {
        color: rgba(255, 255, 255, 0.3);
    }
    
    .password-field-wrapper button {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 1.25rem;
        padding: 0.7rem 1.4rem;
        transition: all 0.15s ease;
        border: none;
        color: #94a3b8;
        cursor: pointer;
        margin-right: 0.2rem;
    }
    
    .password-field-wrapper button:hover {
        background: #0ea5e9;
        color: white;
    }
    
    .lecture-card {
        background: rgba(30, 41, 59, 0.7);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 24px;
        padding: 1.5rem;
        transition: all 0.3s ease;
    }
    
    .lecture-card:hover {
        border-color: #0ea5e9;
        transform: translateY(-4px);
        box-shadow: 0 20px 30px -10px rgba(14, 165, 233, 0.3);
    }
    
    .day-card {
        background: linear-gradient(135deg, rgba(14,165,233,0.2), rgba(2,132,199,0.1));
        border-left: 4px solid #0ea5e9;
        border-radius: 12px;
        padding: 1.5rem;
    }
    
    .filter-bar {
        background: rgba(15, 23, 42, 0.6);
        backdrop-filter: blur(8px);
        border-radius: 100px;
        padding: 6px;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .btn-saas {
        background: linear-gradient(90deg, #0ea5e9, #0284c7);
        border-radius: 40px;
        padding: 12px 24px;
        font-weight: 600;
        box-shadow: 0 8px 18px -6px #0ea5e9;
        transition: all 0.2s;
        border: none;
        color: white;
        cursor: pointer;
    }
    
    .btn-saas:hover {
        transform: translateY(-3px);
        box-shadow: 0 15px 25px -8px #0ea5e9;
    }
    
    .btn-outline-saas {
        background: transparent;
        border: 1px solid rgba(14, 165, 233, 0.6);
        border-radius: 40px;
        padding: 12px 24px;
        font-weight: 600;
        color: white;
        transition: all 0.2s;
    }
    
    .btn-outline-saas:hover {
        background: rgba(14, 165, 233, 0.2);
        border-color: #0ea5e9;
    }
    
    .section-header {
        font-size: 2rem;
        font-weight: 700;
        background: linear-gradient(135deg, #7dd3fc, #38bdf8);
        background-clip: text;
        -webkit-background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
        margin-bottom: 2rem;
        letter-spacing: -0.02em;
    }
    
    @media (max-width: 640px) {
        .info-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
        }
        .profile-card {
            padding: 2rem 1.5rem !important;
        }
        .profile-avatar {
            width: 120px;
            height: 120px;
            font-size: 3rem;
        }
        .field-value {
            font-size: 1.2rem;
        }
    }
    
    ::-webkit-scrollbar {
        width: 8px;
        height: 8px;
    }
    
    ::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.05);
    }
    
    ::-webkit-scrollbar-thumb {
        background: rgba(14, 165, 233, 0.5);
        border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
        background: #0ea5e9;
    }
    
    .subject-card {
        transition: all 0.3s ease;
    }
    
    .subject-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(14, 165, 233, 0.3);
    }
    
    .visibility-badge {
        transition: all 0.2s ease;
    }
    
    .visibility-badge:hover {
        transform: scale(1.05);
    }

    /* تحسينات للـ navigation */
.nav-btn {
    transition: all 0.3s ease;
    border-radius: 14px;
    font-weight: 500;
    position: relative;
    overflow: hidden;
    cursor: pointer;
}

.nav-btn:hover {
    background: rgba(14, 165, 233, 0.2);
    transform: translateX(5px);
}

.nav-btn.active {
    background: linear-gradient(90deg, rgba(14, 165, 233, 0.3), rgba(2, 132, 199, 0.3));
    border-left: 4px solid #0ea5e9;
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.3);
}

.nav-btn i {
    transition: transform 0.2s ease;
}

.nav-btn:hover i {
    transform: scale(1.1);
}
/* تحسينات لعرض التقارير */
#attendanceReportsTable {
    transition: all 0.3s ease;
}

#attendanceReportsTable table {
    border-collapse: separate;
    border-spacing: 0 4px;
}

#attendanceReportsTable tbody tr {
    transition: all 0.2s ease;
}

#attendanceReportsTable tbody tr:hover {
    background: rgba(14, 165, 233, 0.1);
    transform: translateX(4px);
}

/* تنسيق نافذة التفاصيل */
#reportDetailsModal {
    animation: fadeIn 0.3s ease;
}

#reportDetailsModal .bg-slate-800 {
    animation: slideUp 0.3s ease;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}

/* شريط التقدم للحضور */
.rate-bar {
    transition: width 0.3s ease;
}
/* Permissions hiding - يخفي الزرار بس مش القسم كله */
.permission-hidden {
    display: none !important;
}

/* إضافة transition أنيقة لما الزرار يختفي */
.nav-btn {
    transition: all 0.3s ease;
}
/* أضف هذا في قسم الـ Style */
.hidden {
    display: none !important;
}

/* تحسين الانتقالات */
.nav-btn, button, .lecture-card, .subject-card {
    transition: all 0.3s ease;
}

/* تلميح للمستخدم */
.permission-tooltip {
    position: relative;
}

.permission-tooltip:hover::after {
    content: "You don't have permission to access this";
    position: absolute;
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    white-space: nowrap;
    z-index: 1000;
}
</style>
</head>
<body class="min-h-screen">

  <!-- Doctor Login Screen -->
  <div id="doctorLoginScreen" class="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
    <div class="login-container rounded-2xl p-10 w-full max-w-md text-center shadow-2xl">
      <div class="mb-8">
        <div class="w-24 h-24 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl mx-auto mb-6 flex items-center justify-center">
          <i class="fas fa-stethoscope text-5xl text-white"></i>
        </div>
        <h1 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
          Traxa Doctor
        </h1>
        <p class="text-gray-400 mt-3">Professional Doctor Dashboard</p>
      </div>
      
      <form id="doctorLoginForm" class="space-y-6">
        <div class="space-y-2 text-left">
          <label class="text-sm font-medium text-gray-300">Username</label>
          <div class="relative">
            <i class="fas fa-user absolute left-4 top-4 text-gray-400"></i>
            <input type="text" id="doctorUsername" placeholder="Enter username" required 
                   class="w-full px-12 py-4 bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-sky-500 text-base border border-slate-600"/>
          </div>
        </div>
        
        <div class="space-y-2 text-left">
          <label class="text-sm font-medium text-gray-300">Password</label>
          <div class="relative">
            <i class="fas fa-lock absolute left-4 top-4 text-gray-400"></i>
            <input type="password" id="doctorPassword" placeholder="Enter password" required 
                   class="w-full px-12 py-4 bg-slate-800/50 rounded-xl focus:ring-2 focus:ring-sky-500 text-base border border-slate-600"/>
          </div>
        </div>
        
        <button type="submit" class="w-full btn-primary py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 flex items-center justify-center gap-3">
          <i class="fas fa-sign-in-alt"></i>
          <span>Login</span>
        </button>
      </form>
      
      <div id="loginLoading" class="hidden mt-6">
        <div class="flex justify-center">
          <div class="spinner"></div>
        </div>
        <p class="text-gray-400 mt-3">Verifying credentials...</p>
      </div>
    </div>
  </div>

  <!-- Doctor Dashboard -->
  <div id="doctorDashboard" class="hidden flex min-h-screen bg-slate-900">
    <!-- Sidebar -->
    <div class="sidebar p-6 flex flex-col">
  <div class="text-center mb-8">
    <div class="w-20 h-20 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
      <i class="fas fa-user-md text-3xl text-white"></i>
    </div>
    <div id="doctorInfo" class="p-4 bg-slate-800/50 rounded-xl">
      <p id="doctorName" class="font-bold text-lg text-sky-400"></p>
      <p id="doctorSpecialty" class="text-sm text-gray-400 mt-1"></p>
    </div>
  </div>
  
<!-- في قسم الـ Sidebar - تعديل الأزرار -->
<nav class="space-y-2 flex-1">
  <button data-section="overview" data-permission="ta.nav.overview" class="nav-btn w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center gap-3 active">
    <i class="fas fa-chart-pie w-6 text-sky-400"></i>
    <span class="font-medium">Overview</span>
  </button>
  <button data-section="subjects" data-permission="ta.nav.subjects" class="nav-btn w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center gap-3">
    <i class="fas fa-book w-6 text-sky-400"></i>
    <span class="font-medium">My Subjects</span>
  </button>
  <button data-section="lectures" data-permission="ta.nav.lectures" class="nav-btn w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center gap-3">
    <i class="fas fa-chalkboard-teacher w-6 text-sky-400"></i>
    <span class="font-medium">Weekly Lectures</span>
  </button>
  <button data-section="attendance" data-permission="ta.nav.attendance" class="nav-btn w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center gap-3">
    <i class="fas fa-fingerprint w-6 text-sky-400"></i>
    <span class="font-medium">Active Sessions</span>
  </button>
  <button data-section="reports" data-permission="ta.nav.reports" class="nav-btn w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center gap-3">
    <i class="fas fa-file-alt w-6 text-sky-400"></i>
    <span class="font-medium">Attendance Reports</span>
  </button>
  <button data-section="grading" data-permission="ta.nav.grading" class="nav-btn w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center gap-3">
    <i class="fas fa-graduation-cap w-6 text-sky-400"></i>
    <span class="font-medium">Student Grades</span>
  </button>
  <!-- زر Settings - مخفي للمعيدين -->
  <button data-section="settings" data-permission="ta.nav.settings" class="nav-btn w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center gap-3 hidden">
    <i class="fas fa-cog w-6 text-sky-400"></i>
    <span class="font-medium">Settings</span>
  </button>
</nav>
  
  <button id="doctorLogout" class="w-full bg-red-600/20 hover:bg-red-600/40 text-red-400 py-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-3 mt-6 border border-red-500/30">
    <i class="fas fa-sign-out-alt"></i>
    <span>Logout</span>
  </button>
</div>

    <!-- Main Content -->
    <div class="flex-1 p-8 overflow-y-auto bg-gradient-to-br from-slate-900 to-slate-800">
      <div class="flex justify-between items-center mb-8">
  <h1 id="doctorSectionTitle" class="section-header">
    Overview Dashboard
  </h1>
  <div class="flex items-center gap-4">
    <span class="px-5 py-3 bg-slate-800 rounded-xl shadow-lg border border-slate-700">
      <i class="fas fa-calendar mr-2 text-sky-400"></i>
      <span id="currentDateTime" class="font-medium"></span>
    </span>
  </div>
</div>

      <!-- Loading Overlay -->
      <div id="dashboardLoading" class="fixed inset-0 bg-black/90 flex items-center justify-center z-50 hidden">
        <div class="text-center">
          <div class="spinner mx-auto mb-6"></div>
          <p class="text-2xl font-bold text-sky-400">Loading Data...</p>
          <p class="text-gray-400 mt-3">Fetching subjects and lectures from database</p>
        </div>
      </div>

      <!-- Overview Section -->
      <div id="overviewSection">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="stat-card">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm opacity-90">My Subjects</p>
                <p id="totalSubjects" class="text-4xl font-bold mt-2">0</p>
              </div>
              <i class="fas fa-book text-5xl opacity-30"></i>
            </div>
          </div>
          <div class="stat-card" style="background: linear-gradient(135deg, #8b5cf6, #6d28d9);">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm opacity-90">Weekly Lectures</p>
                <p id="totalLectures" class="text-4xl font-bold mt-2">0</p>
              </div>
              <i class="fas fa-calendar-week text-5xl opacity-30"></i>
            </div>
          </div>
          <div class="stat-card" style="background: linear-gradient(135deg, #10b981, #059669);">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm opacity-90">Active Sessions</p>
                <p id="activeSessions" class="text-4xl font-bold mt-2">0</p>
              </div>
              <i class="fas fa-play-circle text-5xl opacity-30"></i>
            </div>
          </div>
          <div class="stat-card" style="background: linear-gradient(135deg, #f59e0b, #d97706);">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm opacity-90">Today's Attendance</p>
                <p id="attendanceToday" class="text-4xl font-bold mt-2">0</p>
              </div>
              <i class="fas fa-users text-5xl opacity-30"></i>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="card rounded-2xl p-6">
            <h3 class="text-xl font-bold mb-4 flex items-center gap-3">
              <i class="fas fa-chart-line text-sky-400"></i>
              Today's Schedule
            </h3>
            <div id="todaysLectures" class="space-y-3"></div>
          </div>
          <div class="card rounded-2xl p-6">
            <h3 class="text-xl font-bold mb-4 flex items-center gap-3">
              <i class="fas fa-clock text-sky-400"></i>
              Recent Attendance
            </h3>
            <div id="recentAttendance" class="space-y-3"></div>
          </div>
        </div>
      </div>

      <!-- في ملف traxa_doctor_management.html، ابحث عن قسم Subjects Section واستبدله بـ -->

      <!-- Subjects Section -->
      <div id="subjectsSection" class="hidden">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold">My Subjects</h2>
          <div class="flex gap-4">
            <input type="text" id="subjectSearch" placeholder="Search subjects..." 
                   class="px-4 py-3 bg-slate-800 rounded-xl focus:ring-2 focus:ring-sky-500 w-64 border border-slate-700"/>

            <!-- فلتر الترم الجديد -->
            <select id="subjectSemesterFilter" class="px-4 py-3 bg-slate-800 rounded-xl border border-slate-700">
              <option value="">All Semesters</option>
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
            </select>
          </div>
        </div>
        <div id="subjectsList" class="table-container"></div>
      </div>

      <!-- Lectures Section -->
      <div id="lecturesSection" class="hidden">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold">Weekly Lecture Schedule</h2>
          <!-- فلتر الترم للمحاضرات -->
          <div class="flex gap-4">
            <select id="lectureSemesterFilter" class="px-4 py-3 bg-slate-800 rounded-xl border border-slate-700">
              <option value="">All Semesters</option>
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
            </select>
          </div>
        </div>
        
        <div class="flex gap-3 mb-6 overflow-x-auto pb-3">
          <button onclick="filterByDay('all')" class="day-filter-btn px-6 py-3 bg-sky-600 rounded-xl font-semibold shadow-lg">All Days</button>
          <button onclick="filterByDay('Saturday')" class="day-filter-btn px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-medium">Saturday</button>
          <button onclick="filterByDay('Sunday')" class="day-filter-btn px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-medium">Sunday</button>
          <button onclick="filterByDay('Monday')" class="day-filter-btn px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-medium">Monday</button>
          <button onclick="filterByDay('Tuesday')" class="day-filter-btn px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-medium">Tuesday</button>
          <button onclick="filterByDay('Wednesday')" class="day-filter-btn px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-medium">Wednesday</button>
          <button onclick="filterByDay('Thursday')" class="day-filter-btn px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-medium">Thursday</button>
        </div>

        <div id="weeklySchedule" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
      </div>



      <!-- Active Sessions Section -->
      <div id="attendanceSection" class="hidden">
        <!-- أضف هذا بعد عنوان القسم في activeLecturesList -->
<div class="flex justify-between items-center mb-6">
  <h2 class="text-2xl font-bold">Active Sessions</h2>
  <div class="flex items-center gap-3">
    <span class="px-5 py-3 bg-red-600/20 text-red-400 rounded-xl border border-red-500/30 flex items-center gap-2">
      <i class="fas fa-circle animate-pulse"></i>
      <span>Live Sessions</span>
    </span>
    <span id="syncIndicator" class="px-3 py-2 bg-slate-800 rounded-xl text-xs text-gray-400 flex items-center gap-1">
      <i class="fas fa-sync-alt"></i>
      <span>Synced</span>
    </span>
  </div>
</div>
        
        <div id="activeLecturesList" class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"></div>
        <div id="attendanceRecordsTable" class="table-container"></div>
      </div>

      <!-- Reports Section -->
      <div id="reportsSection" class="hidden">
        <h2 class="text-2xl font-bold mb-6">Attendance Reports</h2>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div class="card rounded-2xl p-6">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 bg-sky-500/20 rounded-xl flex items-center justify-center">
                <i class="fas fa-users text-3xl text-sky-400"></i>
              </div>
              <div>
                <p class="text-sm text-gray-400">Total Attendance</p>
                <p id="totalAttendanceCount" class="text-3xl font-bold text-sky-400">0</p>
              </div>
            </div>
          </div>
          <div class="card rounded-2xl p-6">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center">
                <i class="fas fa-check-circle text-3xl text-green-400"></i>
              </div>
              <div>
                <p class="text-sm text-gray-400">Present Rate</p>
                <p id="presentRate" class="text-3xl font-bold text-green-400">0%</p>
              </div>
            </div>
          </div>
          <div class="card rounded-2xl p-6">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <i class="fas fa-book text-3xl text-purple-400"></i>
              </div>
              <div>
                <p class="text-sm text-gray-400">Total Subjects</p>
                <p id="reportSubjectsCount" class="text-3xl font-bold text-purple-400">0</p>
              </div>
            </div>
          </div>
        </div>

        <div class="flex gap-4 mb-6 flex-wrap">
          <select id="reportSubjectFilter" class="px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 min-w-[200px]">
            <option value="">All Subjects</option>
          </select>
          <select id="reportLevelFilter" class="px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 min-w-[150px]">
            <option value="">All Levels</option>
          </select>
          <input type="date" id="reportDateFilter" class="px-4 py-3 bg-slate-800 rounded-xl border border-slate-700"/>
          <button onclick="exportAttendanceReport()" class="btn-primary px-6 py-3 rounded-xl flex items-center gap-2 font-semibold">
           <i class="fas fa-download"></i>
              Export PDF
           </button>
        </div>

        <div id="attendanceReportsTable" class="table-container"></div>
      </div>
      <!-- أضف هذا القسم بعد Reports Section -->
<!-- Student Grades Section -->
<div id="gradingSection" class="hidden">
  <div class="flex justify-between items-center mb-6">
    <h2 class="text-2xl font-bold">Student Grades Management</h2>
    <span class="px-5 py-3 bg-purple-600/20 text-purple-400 rounded-xl border border-purple-500/30 flex items-center gap-2">
      <i class="fas fa-chart-line"></i>
      <span>Grading System</span>
    </span>
  </div>
  
  <!-- Subject Buttons Grid -->
  <div class="mb-8">
    <h3 class="text-xl font-bold mb-4 text-purple-400">Your Subjects</h3>
    <div id="subjectGradesButtons" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <!-- سيتم تعبئتها ديناميكياً بمواد الدكتور -->
    </div>
  </div>
  
  <!-- Students List for Selected Subject -->
  <div id="selectedSubjectInfo" class="hidden">
    <div class="flex justify-between items-center mb-4">
      <div>
        <h3 id="selectedSubjectTitle" class="text-xl font-bold text-purple-400"></h3>
        <p id="selectedSubjectDetails" class="text-sm text-gray-400 mt-1"></p>
      </div>
      <button onclick="exportSubjectGrades()" class="btn-primary px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
        <i class="fas fa-download"></i>
        Export Grades
      </button>
    </div>
    <!-- في قسم selectedSubjectInfo، بعد زر Export Grades -->
<div class="flex justify-between items-center mb-4">
  <div>
    <h3 id="selectedSubjectTitle" class="text-xl font-bold text-purple-400"></h3>
    <p id="selectedSubjectDetails" class="text-sm text-gray-400 mt-1"></p>
  </div>
<div class="flex gap-2">
  <!-- أضف هذا الزر في قسم selectedSubjectInfo بعد أزرار Excel -->
<!-- أضف هذا الزر في قسم selectedSubjectInfo بجانب الأزرار الأخرى -->
<button onclick="forceReorderStudents()" 
        class="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
  <i class="fas fa-sort-amount-down"></i>
  Force Reorder
</button>
  <button onclick="downloadExcelTemplate()" 
          class="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
    <i class="fas fa-file-excel"></i>
      download Template
  </button>
  <button onclick="importGradesExcel()" 
          class="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
    <i class="fas fa-file-import"></i>
    Import Excel
  </button>
  <button onclick="exportGradesExcel()" 
          class="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
    <i class="fas fa-file-export"></i>
    Export Excel
  </button>
</div>
</div>

<!-- إضافة input خفي لرفع ملف Excel -->
<input type="file" id="excelFileInput" accept=".xlsx, .xls, .csv" class="hidden" />
    
    <!-- Subject Stats -->
    <div id="subjectStats" class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
      <div class="bg-purple-600/20 p-3 rounded-xl border border-purple-500/30 text-center">
        <p class="text-xs text-gray-400">Total Students</p>
        <p id="statTotalStudents" class="text-xl font-bold text-purple-400">0</p>
      </div>
      <div class="bg-blue-600/20 p-3 rounded-xl border border-blue-500/30 text-center">
        <p class="text-xs text-gray-400">Average</p>
        <p id="statAverage" class="text-xl font-bold text-blue-400">0</p>
      </div>
      <div class="bg-green-600/20 p-3 rounded-xl border border-green-500/30 text-center">
        <p class="text-xs text-gray-400">Passed</p>
        <p id="statPassed" class="text-xl font-bold text-green-400">0</p>
      </div>
      <div class="bg-red-600/20 p-3 rounded-xl border border-red-500/30 text-center">
        <p class="text-xs text-gray-400">Failed</p>
        <p id="statFailed" class="text-xl font-bold text-red-400">0</p>
      </div>
      <div class="bg-yellow-600/20 p-3 rounded-xl border border-yellow-500/30 text-center">
        <p class="text-xs text-gray-400">Max Grade</p>
        <p id="statMax" class="text-xl font-bold text-yellow-400">0</p>
      </div>
    </div>
    
    <!-- Students Table -->
    <div id="subjectStudentsList" class="table-container">
      <!-- سيتم تعبئتها بطلاب القسم -->
    </div>
  </div>
</div>
<!-- Settings Section -->
<!-- Settings Section - تظهر للدكتور فقط -->
<div id="settingsSection" class="hidden">
  <div class="flex justify-between items-center mb-6">
    <h2 class="text-2xl font-bold">Settings & Management</h2>
    <span class="px-5 py-3 bg-purple-600/20 text-purple-400 rounded-xl border border-purple-500/30 flex items-center gap-2">
      <i class="fas fa-shield-alt"></i>
      <span>TA Management</span>
    </span>
  </div>
  
  <!-- Doctor Info Card -->
  <div class="bg-gradient-to-r from-sky-600 to-blue-600 rounded-2xl p-6 mb-8">
    <div class="flex items-center gap-4">
      <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
        <i class="fas fa-user-md text-4xl text-white"></i>
      </div>
      <div>
        <h3 class="text-2xl font-bold" id="doctorProfileName">Dr. Name</h3>
        <p class="text-sm opacity-90 mt-1" id="doctorProfileEmail">email@university.edu</p>
        <p class="text-xs opacity-75 mt-2" id="doctorProfileId">ID: 1</p>
      </div>
    </div>
  </div>
  
  <!-- Teaching Assistants List -->
  <div class="mb-8">
    <h3 class="text-xl font-bold mb-4 flex items-center gap-2">
      <i class="fas fa-users text-sky-400"></i>
      Your Teaching Assistants
    </h3>
    
    <div id="taListContainer" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <!-- سيتم تعبئتها ديناميكياً -->
    </div>
  </div>
  
  <!-- TA Permissions Modal -->
  <div id="taPermissionsModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50 hidden">
    <div class="bg-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6">
      <div class="flex justify-between items-center mb-6 sticky top-0 bg-slate-800 pb-4 border-b border-white/10">
        <div>
          <h2 class="text-2xl font-bold text-sky-400">TA Permissions Control</h2>
          <p id="taPermissionsName" class="text-sm text-gray-400 mt-1"></p>
        </div>
        <button onclick="closeTAPermissionsModal()" class="text-gray-400 hover:text-white text-2xl">&times;</button>
      </div>
      
      <div class="space-y-6">
        <!-- Navigation Permissions - التحكم في ظهور أقسام الشريط الجانبي -->
        <div class="bg-slate-900/50 rounded-xl p-4">
          <h3 class="text-lg font-bold mb-3 text-sky-400 flex items-center gap-2">
            <i class="fas fa-bars"></i>
            Navigation Sidebar
          </h3>
          <p class="text-xs text-gray-400 mb-3">Control which sections appear in the sidebar</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-chart-pie text-sky-400 w-5"></i>
                Overview Dashboard
              </span>
              <input type="checkbox" id="perm_nav_overview" class="w-5 h-5 accent-sky-500">
            </label>
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-book text-sky-400 w-5"></i>
                Subjects
              </span>
              <input type="checkbox" id="perm_nav_subjects" class="w-5 h-5 accent-sky-500">
            </label>
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-chalkboard-teacher text-sky-400 w-5"></i>
                Lectures
              </span>
              <input type="checkbox" id="perm_nav_lectures" class="w-5 h-5 accent-sky-500">
            </label>
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-fingerprint text-sky-400 w-5"></i>
                Active Sessions
              </span>
              <input type="checkbox" id="perm_nav_attendance" class="w-5 h-5 accent-sky-500">
            </label>
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-file-alt text-sky-400 w-5"></i>
                Attendance Reports
              </span>
              <input type="checkbox" id="perm_nav_reports" class="w-5 h-5 accent-sky-500">
            </label>
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-graduation-cap text-sky-400 w-5"></i>
                Student Grades
              </span>
              <input type="checkbox" id="perm_nav_grading" class="w-5 h-5 accent-sky-500">
            </label>
          </div>
        </div>
        
        <!-- Attendance Actions - التحكم في أزرار الجلسات -->
        <div class="bg-slate-900/50 rounded-xl p-4">
          <h3 class="text-lg font-bold mb-3 text-green-400 flex items-center gap-2">
            <i class="fas fa-calendar-check"></i>
            Session Controls
          </h3>
          <p class="text-xs text-gray-400 mb-3">Control attendance session buttons</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-play text-green-400 w-5"></i>
                Activate Session
              </span>
              <input type="checkbox" id="perm_attendance_start" class="w-5 h-5 accent-green-500">
            </label>
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-stop text-red-400 w-5"></i>
                End Session
              </span>
              <input type="checkbox" id="perm_attendance_end" class="w-5 h-5 accent-green-500">
            </label>
          </div>
        </div>
        
        <!-- Reports Permissions - التحكم في التقارير -->
        <div class="bg-slate-900/50 rounded-xl p-4">
          <h3 class="text-lg font-bold mb-3 text-purple-400 flex items-center gap-2">
            <i class="fas fa-chart-bar"></i>
            Reports Controls
          </h3>
          <p class="text-xs text-gray-400 mb-3">Control report viewing and exporting</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-eye text-blue-400 w-5"></i>
                View Reports
              </span>
              <input type="checkbox" id="perm_reports_view" class="w-5 h-5 accent-purple-500">
            </label>
            <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
              <span class="flex items-center gap-2">
                <i class="fas fa-download text-purple-400 w-5"></i>
                Export Reports
              </span>
              <input type="checkbox" id="perm_reports_export" class="w-5 h-5 accent-purple-500">
            </label>
          </div>
        </div>
      </div>
      
      <div class="flex justify-end gap-3 mt-6 pt-4 border-t border-white/10">
        <button onclick="resetTAPermissions()" class="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg text-sm flex items-center gap-2">
          <i class="fas fa-undo"></i>
          Reset to Default
        </button>
        <button onclick="saveTAPermissions()" class="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm flex items-center gap-2">
          <i class="fas fa-save"></i>
          Save Permissions
        </button>
        <button onclick="closeTAPermissionsModal()" class="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm">
          Cancel
        </button>
      </div>
    </div>
  </div>
</div>
<!-- Grade Entry Modal - نسخة محسنة -->
<div id="gradeModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50 hidden">
  <div class="bg-slate-800 rounded-2xl w-full max-w-md mx-4 p-6 border border-purple-500/30 shadow-2xl">
    <!-- Header -->
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-bold text-purple-400 flex items-center gap-2">
        <i class="fas fa-pen-alt"></i>
        Edit Grades
      </h2>
      <button onclick="closeGradeModal()" class="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
    </div>
    
    <!-- Student Info -->
    <div id="gradeStudentInfo" class="mb-4 p-3 bg-slate-900/50 rounded-xl border border-slate-700">
      <p id="gradeStudentName" class="font-bold text-base text-white"></p>
      <p id="gradeStudentDetails" class="text-xs text-gray-400 mt-1"></p>
    </div>
    
    <!-- Grade Form -->
    <form id="gradeForm" class="space-y-3">
      <input type="hidden" id="gradeStudentId">
      <input type="hidden" id="gradeSubjectId">
      <input type="hidden" id="gradeId">
      
      <!-- Grading Grid - 5 أعمدة متساوية -->
      <div class="grid grid-cols-5 gap-2">
        <!-- Midterm -->
        <div>
          <label class="block text-xs font-medium text-gray-300 mb-1 text-center">Mid</label>
          <label class="block text-[10px] text-gray-400 mb-1 text-center">(10)</label>
          <input type="number" id="gradeMidterm" min="0" max="10" step="0.5" value="0"
                 class="w-full px-2 py-2 text-sm bg-slate-700 rounded-lg border border-slate-600 focus:border-purple-500 text-center"
                 oninput="validateGrade(this, 10)">
        </div>
        
        <!-- Oral -->
        <div>
          <label class="block text-xs font-medium text-gray-300 mb-1 text-center">Oral</label>
          <label class="block text-[10px] text-gray-400 mb-1 text-center">(5)</label>
          <input type="number" id="gradeOral" min="0" max="5" step="0.5" value="0"
                 class="w-full px-2 py-2 text-sm bg-slate-700 rounded-lg border border-slate-600 focus:border-purple-500 text-center"
                 oninput="validateGrade(this, 5)">
        </div>
        
        <!-- Practical -->
        <div>
          <label class="block text-xs font-medium text-gray-300 mb-1 text-center">Prac</label>
          <label class="block text-[10px] text-gray-400 mb-1 text-center">(20)</label>
          <input type="number" id="gradePractical" min="0" max="20" step="0.5" value="0"
                 class="w-full px-2 py-2 text-sm bg-slate-700 rounded-lg border border-slate-600 focus:border-purple-500 text-center"
                 oninput="validateGrade(this, 20)">
        </div>
        
        <!-- Attendance -->
        <div>
          <label class="block text-xs font-medium text-gray-300 mb-1 text-center">Att</label>
          <label class="block text-[10px] text-gray-400 mb-1 text-center">(5)</label>
          <input type="number" id="gradeAttendance" min="0" max="5" step="0.5" value="0"
                 class="w-full px-2 py-2 text-sm bg-slate-700 rounded-lg border border-slate-600 focus:border-purple-500 text-center"
                 oninput="validateGrade(this, 5)">
        </div>
        
        <!-- Assignment -->
        <div>
          <label class="block text-xs font-medium text-gray-300 mb-1 text-center">Assgn</label>
          <label class="block text-[10px] text-gray-400 mb-1 text-center">(10)</label>
          <input type="number" id="gradeAssignment" min="0" max="10" step="0.5" value="0"
                 class="w-full px-2 py-2 text-sm bg-slate-700 rounded-lg border border-slate-600 focus:border-purple-500 text-center"
                 oninput="validateGrade(this, 10)">
        </div>
      </div>
      
      <!-- Total Preview -->
      <div class="bg-slate-900/50 p-3 rounded-lg mt-3 flex justify-between items-center">
        <span class="text-sm text-gray-300">Total:</span>
        <span id="gradeTotalPreview" class="text-xl font-bold text-purple-400">0.0</span>
      </div>
      
      <!-- Action Buttons -->
      <div class="flex gap-3 pt-3">
        <button type="submit" class="flex-1 bg-purple-600 hover:bg-purple-700 py-2.5 rounded-lg text-sm font-semibold transition-colors">
          <i class="fas fa-save mr-1"></i> Save
        </button>
        <button type="button" onclick="closeGradeModal()" class="flex-1 bg-slate-700 hover:bg-slate-600 py-2.5 rounded-lg text-sm font-semibold transition-colors">
          <i class="fas fa-times mr-1"></i> Cancel
        </button>
      </div>
    </form>
  </div>
</div>
    </div>
  </div>

  <!-- Lecture Activation Modal -->
  <div id="activateLectureModal" class="fixed inset-0 bg-black/90 flex items-center justify-center z-50 hidden">
    <div class="bg-slate-800 rounded-2xl w-full max-w-2xl p-8 border border-sky-500/30 shadow-2xl">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-sky-400">Activate Lecture</h2>
        <button onclick="closeActivateModal()" class="text-gray-400 hover:text-white text-3xl">&times;</button>
      </div>
      
      <div id="lectureDetails" class="mb-6 p-5 bg-slate-900/50 rounded-xl border border-slate-700"></div>
      
      <div class="bg-gradient-to-r from-sky-600 to-blue-600 rounded-xl p-6 mb-6">
        <h3 class="text-lg font-bold mb-3 flex items-center gap-2">
          <i class="fas fa-qrcode text-2xl"></i>
          Session QR Code
        </h3>
        <p class="text-sm opacity-90 mb-4">Students can scan this QR code to mark attendance</p>
        <div id="sessionQRCode" class="flex justify-center bg-white p-5 rounded-xl"></div>
        <div class="mt-4 text-center">
          <p class="text-sm">Session ID: <span id="sessionIdDisplay" class="font-mono bg-black/30 px-3 py-1.5 rounded-lg"></span></p>
          <p class="text-xs mt-3 opacity-75">Valid for: <span id="sessionTimer">60:00</span> minutes</p>
        </div>
      </div>
      
      <div class="flex gap-4">
        <button onclick="startLectureSession()" class="flex-1 bg-green-600 hover:bg-green-700 py-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2">
          <i class="fas fa-play"></i>
          Start Session
        </button>
        <button onclick="closeActivateModal()" class="flex-1 bg-slate-700 hover:bg-slate-600 py-4 rounded-xl font-bold transition-all duration-200">
          Cancel
        </button>
      </div>
    </div>
  </div>

  <!-- End Lecture Modal -->
  <div id="endLectureModal" class="fixed inset-0 bg-black/90 flex items-center justify-center z-50 hidden">
    <div class="bg-slate-800 rounded-2xl w-full max-w-md p-8 border border-red-500/30">
      <div class="text-center">
        <div class="w-20 h-20 bg-red-500/20 rounded-full mx-auto mb-6 flex items-center justify-center">
          <i class="fas fa-stop-circle text-5xl text-red-500"></i>
        </div>
        <h2 class="text-2xl font-bold mb-3">End Session</h2>
        <p class="text-gray-400 mb-6">Are you sure you want to end this session?</p>
        <div id="endLectureInfo" class="bg-slate-900/50 p-5 rounded-xl mb-6 border border-slate-700"></div>
        <div class="flex gap-4">
          <button onclick="confirmEndLecture()" class="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl font-bold">Yes, End Session</button>
          <button onclick="closeEndModal()" class="flex-1 bg-slate-700 hover:bg-slate-600 py-3 rounded-xl font-bold">Cancel</button>
        </div>
      </div>
    </div>
  </div>

<!-- Custom Confirmation Modal للدكتور -->
<div id="doctorConfirmationModal" class="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] hidden">
  <div class="bg-slate-900 rounded-2xl w-full max-w-md p-8 border border-sky-500/30 shadow-2xl transform transition-all duration-300 scale-95" id="doctorConfirmationModalContent">
    <div class="text-center mb-6">
      <div class="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center">
        <i id="doctorConfirmationIcon" class="fas fa-exclamation-triangle text-5xl text-yellow-400"></i>
      </div>
      <h3 id="doctorConfirmationTitle" class="text-2xl font-bold text-white mb-2">Confirm Action</h3>
      <p id="doctorConfirmationMessage" class="text-gray-300 text-base"></p>
    </div>
    
    <div id="doctorConfirmationCommentSection" class="mb-6 hidden">
      <label for="doctorConfirmationComment" class="block text-sm font-medium text-gray-300 mb-2">
        <i class="fas fa-pen mr-1"></i> Please provide a comment:
      </label>
      <textarea 
        id="doctorConfirmationComment" 
        rows="3" 
        class="w-full px-4 py-3 bg-slate-800 rounded-xl border border-slate-600 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 text-white text-sm"
        placeholder="Enter your comment here..."
      ></textarea>
      <p id="doctorCommentError" class="text-red-400 text-xs mt-1 hidden">Comment is required</p>
    </div>
    
    <div class="flex gap-4">
      <button id="doctorConfirmCancelBtn" class="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-xl font-semibold transition-all duration-200">
        <i class="fas fa-times mr-2"></i> Cancel
      </button>
      <button id="doctorConfirmActionBtn" class="flex-1 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white py-3 rounded-xl font-semibold transition-all duration-200">
        <i class="fas fa-check mr-2"></i> Confirm
      </button>
    </div>
  </div>
</div>

<!-- Custom Toast Notification للدكتور -->
<div id="doctorCustomToast" class="fixed bottom-6 right-6 z-[9999] hidden">
  <div class="bg-slate-800 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 toast border border-slate-700">
    <i id="doctorCustomToastIcon" class="text-2xl"></i>
    <span id="doctorCustomToastMessage" class="text-base"></span>
  </div>
</div>


// ============================================
    // TRAXA DOCTOR MANAGEMENT - DYNAMIC DOCTOR LOGIN
    // ============================================
    // ✅ LOGIN: 100% DYNAMIC from doctors.json
    // ✅ SUBJECTS: 100% from subjects.json
    // ✅ LECTURES: 100% from lectures.json
    // ✅ NO HARDCODED DOCTORS - 100% DATABASE DRIVEN
    // ============================================

    const DB_URL = '/database';
    
    // Global state
    let currentDoctor = null;
    
    // Database collections - all from JSON files
    let doctors = [];
    let subjects = [];
    let lectures = [];
    let students = [];
    let locations = [];
    let timeslots = [];

    const days = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
    
    // Doctor's filtered data
    let doctorSubjects = [];
    let doctorLectures = [];
    
    // Attendance records
    let attendanceRecords = [];
    let activeSessions = [];
    let currentSession = null;

    // ============================================
    // INITIALIZATION - LOAD ALL FROM DATABASE
    // ============================================
// بعد تحميل جميع البيانات، تأكد من إظهار القسم الافتراضي
document.addEventListener('DOMContentLoaded', async () => {
  console.log('🚀 Doctor Management System - DYNAMIC DATABASE LOGIN');
  console.log(`📂 Loading all data from: ${DB_URL}`);
  
  // Show loading overlay while fetching data
  document.getElementById('dashboardLoading').classList.remove('hidden');
  
  await loadAllData();
  
  // Hide loading overlay
  document.getElementById('dashboardLoading').classList.add('hidden');
  
  setupUI();
  checkStoredSession();
  
  // إضافة مستمع لإعادة تحميل التقارير عند العودة للصفحة
  window.addEventListener('focus', () => {
    const activeSection = document.querySelector('.nav-btn.active')?.dataset.section;
    if (activeSection === 'reports') {
      filterReports();
    } else if (activeSection === 'attendance') {
      renderActiveSessions();
    }
  });
  
  console.log('✅ DOM Content Loaded - Ready');
});

    // ============================================
    // LOAD ALL JSON FILES - 100% FROM DATABASE
    // ============================================
    async function loadAllData() {
      console.log('📂 Loading database files...');
      
      // Load doctors FIRST - this is critical for login
      await loadDoctors();
      
      // Then load all other data
      await Promise.all([
        loadSubjects(),
        loadLectures(),
        loadLocations(),
        loadTimeslots(),
        loadStudents()
      ]);
      
      console.log('✅ All database files loaded successfully!');
      console.log(`   - Doctors: ${doctors.length}`);
      console.log(`   - Subjects: ${subjects.length}`);
      console.log(`   - Lectures: ${lectures.length}`);
      console.log(`   - Locations: ${locations.length}`);
      console.log(`   - Timeslots: ${timeslots.length}`);
      console.log(`   - Students: ${students.length}`);
    }
// ============================================
// TEST: عرض الدكاترة المتاحين للتأكد من البيانات
// ============================================
async function testAvailableDoctors() {
    try {
        const response = await fetch('/database/doctors.json');
        if (response.ok) {
            const docs = await response.json();
            console.log('👨‍⚕️ Available doctors for login:', docs.map(d => ({
                username: d.username,
                name: d.name,
                id: d.id
            })));
        }
    } catch (e) {
        console.error('Error fetching doctors:', e);
    }
}

// استدعاء الدالة بعد تحميل الصفحة
setTimeout(testAvailableDoctors, 2000);
    // ============================================
    // LOAD DOCTORS - NO FALLBACK, ONLY FROM JSON
    // ============================================
    async function loadDoctors() {
      try {
        const response = await fetch(`${DB_URL}/doctors.json`);
        if (response.ok) {
          doctors = await response.json();
          console.log(`✅ Loaded ${doctors.length} doctors from /database/doctors.json`);
          
          // Log available usernames for debugging
          const usernames = doctors.map(d => d.username).join(', ');
          console.log(`   👨‍⚕️ Available usernames: ${usernames}`);
        } else {
          // IMPORTANT: NO FALLBACK DATA - Show error if file not found
          console.error('❌ CRITICAL: Could not load doctors.json from database!');
          console.error('   Make sure the file exists at: http://localhost:3000/database/doctors.json');
          console.error('   And that server.js has: app.use("/database", express.static(path.join(__dirname, "database")));');
          
          // Show error to user
          showToast('❌ Database Error: Could not load doctors.json', 'error');
          doctors = []; // Empty array - no hardcoded data
        }
      } catch (error) {
        console.error('❌ CRITICAL: Error loading doctors.json:', error);
        console.error('   Make sure your server is running on port 3000');
        showToast('❌ Server Connection Error', 'error');
        doctors = []; // Empty array - no hardcoded data
      }
    }

    async function loadSubjects() {
      try {
        const response = await fetch(`${DB_URL}/subjects.json`);
        if (response.ok) {
          subjects = await response.json();
          console.log(`✅ Loaded ${subjects.length} subjects from /database/subjects.json`);
        } else {
          console.warn('⚠️ Could not load subjects.json');
          subjects = [];
        }
      } catch (error) {
        console.error('❌ Error loading subjects:', error);
        subjects = [];
      }
    }

    async function loadLectures() {
      try {
        const response = await fetch(`${DB_URL}/lectures.json`);
        if (response.ok) {
          lectures = await response.json();
          console.log(`✅ Loaded ${lectures.length} lectures from /database/lectures.json`);
        } else {
          console.warn('⚠️ Could not load lectures.json');
          lectures = [];
        }
      } catch (error) {
        console.error('❌ Error loading lectures:', error);
        lectures = [];
      }
    }

    async function loadLocations() {
      try {
        const response = await fetch(`${DB_URL}/locations.json`);
        if (response.ok) {
          locations = await response.json();
          console.log(`✅ Loaded ${locations.length} locations`);
        }
      } catch (error) {
        locations = [];
      }
    }

    async function loadTimeslots() {
      try {
        const response = await fetch(`${DB_URL}/timeslots.json`);
        if (response.ok) {
          timeslots = await response.json();
          console.log(`✅ Loaded ${timeslots.length} timeslots`);
        }
      } catch (error) {
        timeslots = [];
      }
    }

    async function loadStudents() {
      try {
        const response = await fetch(`${DB_URL}/students.json`);
        if (response.ok) {
          students = await response.json();
          console.log(`✅ Loaded ${students.length} students`);
        }
      } catch (error) {
        students = [];
      }
    }
// ============================================
// دالة تسجيل الدخول المحسنة
// ============================================
async function handleDoctorLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('doctorUsername')?.value.trim() || '';
    const password = document.getElementById('doctorPassword')?.value || '';
    
    console.log('🔑 Login attempt:', { username, password: '***' });
    
    if (!username || !password) {
        showDoctorToast('Please enter username and password', 'error');
        return;
    }
    
    // Show loading
    document.getElementById('loginLoading').classList.remove('hidden');
    
    try {
        const response = await fetch('/api/doctor/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        console.log('📥 Login response:', data);
        
        if (response.ok) {
            // تخزين معلومات المستخدم
            currentUser = data.user;
            
            // تخزين التوكن في localStorage
            localStorage.setItem('doctorToken', data.token);
            
            // تخزين جلسة المستخدم
            localStorage.setItem('doctorSession', JSON.stringify({
                id: data.user.id,
                username: data.user.username,
                name: data.user.name,
                role: data.user.role,
                userType: data.user.userType,
                supervisorDoctorId: data.user.supervisorDoctorId,
                loginTime: new Date().toISOString()
            }));
            
            // إعداد currentDoctor
            if (data.user.userType === 'teaching-assistant') {
                currentDoctor = {
                    id: data.user.supervisorDoctorId || data.user.id,
                    name: data.user.supervisorDoctorName || data.user.name,
                    userType: 'teaching-assistant',
                    taId: data.user.id,
                    taName: data.user.name
                };
                console.log('👨‍🏫 Teaching Assistant logged in, using doctor ID:', currentDoctor.id);
            } else {
                currentDoctor = {
                    id: data.user.id,
                    name: data.user.name,
                    userType: 'doctor'
                };
            }
            
            // إخفاء شاشة تسجيل الدخول وإظهار لوحة التحكم
            document.getElementById('doctorLoginScreen').classList.add('hidden');
            document.getElementById('doctorDashboard').classList.remove('hidden');
            
            // عرض معلومات المستخدم
            let userInfo = '';
            
            if (data.user.userType === 'teaching-assistant') {
                userInfo = `
                    <div class="flex items-center gap-2 text-sm text-gray-400 mt-2">
                        <i class="fas fa-user-graduate text-sky-400"></i>
                        <span>Teaching Assistant</span>
                    </div>
                    <div class="text-xs text-gray-500 mt-1">
                        <i class="fas fa-user-md mr-1 text-sky-400"></i>
                        Supervised by: ${data.user.supervisorDoctorName || 'N/A'}
                    </div>
                `;
                
                // تحميل الصلاحيات للمعيد
                setTimeout(async () => {
                    try {
                        const taId = data.user.id;
                        const token = localStorage.getItem('doctorToken');
                        const permResponse = await fetch(`/api/teaching-assistant/${taId}/permissions`, {
                            headers: { 'Authorization': `Bearer ${token}` }
                        });
                        
                        if (permResponse.ok) {
                            const permData = await permResponse.json();
                            console.log('📋 Loaded TA permissions:', permData.permissions);
                            window.currentTAPermissions = permData.permissions;
                            
                            setTimeout(() => {
                                if (typeof applyTAPermissions === 'function') {
                                    applyTAPermissions(permData.permissions);
                                }
                            }, 1000);
                        }
                    } catch (error) {
                        console.error('Error loading TA permissions:', error);
                    }
                }, 1500);
            } else {
                userInfo = `
                    <div class="flex items-center gap-2 text-sm text-gray-400 mt-2">
                        <i class="fas fa-user-md text-sky-400"></i>
                        <span>Doctor</span>
                    </div>
                    <div class="text-xs text-gray-500 mt-1">
                        <i class="fas fa-id-card mr-1"></i> ID: ${data.user.id}
                    </div>
                `;
            }
            
            document.getElementById('doctorName').innerHTML = `
                <div class="font-bold text-lg text-sky-400">${data.user.name}</div>
                ${userInfo}
            `;
            document.getElementById('doctorSpecialty').innerHTML = `
                <i class="fas fa-envelope mr-1"></i> ${data.user.email || 'No email'}
            `;
            
            // إخفاء شاشة التحميل
            document.getElementById('loginLoading').classList.add('hidden');
            
            // تصفية وعرض بيانات الدكتور
            await loadDoctorData();
            
            // عرض جميع الأقسام
            renderAllSections();
            
            showDoctorToast(`Welcome ${data.user.name}`, 'success');
            
        } else {
            // فشل تسجيل الدخول
            document.getElementById('loginLoading').classList.add('hidden');
            showDoctorToast(data.error || 'Invalid username or password', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        document.getElementById('loginLoading').classList.add('hidden');
        showDoctorToast('Server connection error', 'error');
    }
}


// دالة مساعدة لإنشاء توكن للدكتور (مؤقتة لحين تفعيل JWT كامل)
// دالة مساعدة لإنشاء توكن للدكتور
function generateDoctorToken(doctor) {
  // إنشاء توكن بسيط (base64) يحتوي على معلومات الدكتور
  const tokenData = {
    id: doctor.id,
    username: doctor.username,
    role: 'doctor',
    iat: Date.now(),
    exp: Date.now() + 8 * 60 * 60 * 1000 // 8 ساعات
  };
  
  // تحويل إلى base64
  const token = btoa(JSON.stringify(tokenData));
  console.log('Generated token for doctor:', doctor.username, token.substring(0, 20) + '...');
  
  return token;
}
// ============================================
// UPDATED CHECK STORED SESSION
// ============================================
function checkStoredSession() {
  console.log('Checking stored session...');
  
  const stored = localStorage.getItem('doctorSession');
  const token = localStorage.getItem('doctorToken');
  
  if (stored && token) {
    try {
      const session = JSON.parse(stored);
      console.log('Found stored session for:', session.name, 'Type:', session.userType);
      
      // إعداد currentUser و currentDoctor
      currentUser = session;
      
      // في دالة checkStoredSession، بعد تحميل بيانات الدكتور
if (session.userType === 'teaching-assistant') {
  // تحميل الصلاحيات وتطبيقها
  setTimeout(async () => {
    try {
      const taId = session.id;
      const token = localStorage.getItem('doctorToken');
      const permResponse = await fetch(`/api/teaching-assistant/${taId}/permissions`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (permResponse.ok) {
        const permData = await permResponse.json();
        window.currentTAPermissions = permData.permissions;
        
        setTimeout(() => {
          applyTAPermissions(permData.permissions);
          setupTAPermissionsObserver(permData.permissions);
        }, 1000);
      }
    } catch (error) {
      console.error('Error loading TA permissions from session:', error);
    }
  }, 2000);
} else {
        // دكتور عادي
        currentDoctor = {
          id: session.id,
          name: session.name,
          userType: 'doctor'
        };
      }
      
      // إخفاء شاشة تسجيل الدخول وإظهار لوحة التحكم
      document.getElementById('doctorLoginScreen').classList.add('hidden');
      document.getElementById('doctorDashboard').classList.remove('hidden');
      
      // عرض معلومات المستخدم
      let userInfo = '';
      if (session.userType === 'teaching-assistant') {
        userInfo = `
          <div class="flex items-center gap-2 text-sm text-gray-400 mt-2">
            <i class="fas fa-user-graduate text-sky-400"></i>
            <span>Teaching Assistant</span>
          </div>
          <div class="text-xs text-gray-500 mt-1">
            <i class="fas fa-user-md mr-1 text-sky-400"></i>
            Supervised by: ${session.supervisorDoctorName || 'N/A'}
          </div>
        `;
      } else {
        userInfo = `
          <div class="flex items-center gap-2 text-sm text-gray-400 mt-2">
            <i class="fas fa-user-md text-sky-400"></i>
            <span>Doctor</span>
          </div>
          <div class="text-xs text-gray-500 mt-1">
            <i class="fas fa-id-card mr-1"></i> ID: ${session.id}
          </div>
        `;
      }
      
      document.getElementById('doctorName').innerHTML = `
        <div class="font-bold text-lg text-sky-400">${session.name}</div>
        ${userInfo}
      `;
      
      // تحميل بيانات الدكتور
      loadDoctorData().then(() => {
        console.log('✅ Doctor data loaded successfully');
        
        // إظهار القسم الافتراضي (Overview)
        setTimeout(() => {
          const overviewBtn = document.querySelector('[data-section="overview"]');
          if (overviewBtn) {
            overviewBtn.click();
          }
        }, 500);
      });
      
    } catch (e) {
      console.error('Error parsing session:', e);
      localStorage.removeItem('doctorSession');
      localStorage.removeItem('doctorToken');
    }
  } else {
    console.log('No stored session found');
  }
}

// ============================================
// دالة loadDoctorData المحسنة
// ============================================
async function loadDoctorData() {
    console.log('Loading doctor data...');
    
    if (!currentDoctor) {
        console.error('No currentDoctor found');
        
        // محاولة استرجاع الجلسة
        const stored = localStorage.getItem('doctorSession');
        if (stored) {
            try {
                const session = JSON.parse(stored);
                if (session.userType === 'teaching-assistant') {
                    currentDoctor = {
                        id: session.supervisorDoctorId || session.id,
                        name: session.supervisorDoctorName || session.name,
                        userType: 'teaching-assistant',
                        taId: session.id,
                        taName: session.name
                    };
                } else {
                    currentDoctor = {
                        id: session.id,
                        name: session.name,
                        userType: 'doctor'
                    };
                }
                console.log('✅ Restored doctor from session:', currentDoctor);
            } catch (e) {
                console.error('Error parsing session:', e);
                return;
            }
        } else {
            console.error('No stored session found');
            return;
        }
    }
    
    // تحديد ID الدكتور المستخدم في الفلترة
    const filterDoctorId = currentDoctor.id;
    
    if (!filterDoctorId) {
        console.error('No doctor ID for filtering');
        return;
    }
    
    console.log(`🔍 Filtering data for doctor ID: ${filterDoctorId} (User type: ${currentDoctor.userType})`);
    
    try {
        // إعادة تحميل جميع البيانات من الملفات
        await Promise.all([
            loadSubjects(),
            loadLectures(),
            loadLocations(),
            loadTimeslots(),
            loadStudents()
        ]);
        
        // تصفية بيانات الدكتور
        doctorSubjects = subjects.filter(s => s.doctor_id === filterDoctorId);
        doctorLectures = lectures.filter(l => l.doctor_id === filterDoctorId);
        
        console.log(`📊 Filtered data:`, {
            subjects: doctorSubjects.length,
            lectures: doctorLectures.length,
            totalSubjects: subjects.length,
            totalLectures: lectures.length
        });
        
        // تحميل الدرجات
        await loadDoctorGrades();
        
        // تحميل الحضور والجلسات
        loadAttendanceFromStorage();
        loadSessionsFromStorage();
        
        console.log('✅ Doctor data loaded successfully');
        
        // عرض جميع الأقسام
        renderAllSections();
        
        // تحديث الإحصائيات في صفحة Overview
        updateOverviewStats();
        
    } catch (error) {
        console.error('Error loading doctor data:', error);
        showDoctorToast('Error loading data', 'error');
    }
}

// ============================================
// تحديث إحصائيات صفحة Overview
// ============================================
function updateOverviewStats() {
    document.getElementById('totalSubjects').textContent = doctorSubjects.length;
    document.getElementById('totalLectures').textContent = doctorLectures.length;
    document.getElementById('activeSessions').textContent = activeSessions.length;
    
    const today = new Date().toISOString().split('T')[0];
    const todayAttendance = attendanceRecords.filter(r => r.date === today).length;
    document.getElementById('attendanceToday').textContent = todayAttendance;
}

// ============================================
// التحقق من البيانات بعد تسجيل الدخول
// ============================================
function debugDataAfterLogin() {
    console.log('=== DATA DEBUG AFTER LOGIN ===');
    console.log('currentDoctor:', currentDoctor);
    console.log('doctorSubjects:', doctorSubjects?.length || 0);
    console.log('doctorLectures:', doctorLectures?.length || 0);
    console.log('students:', students?.length || 0);
    console.log('subjects:', subjects?.length || 0);
    console.log('lectures:', lectures?.length || 0);
    
    if (doctorSubjects?.length > 0) {
        console.log('Sample subject:', doctorSubjects[0]);
    }
    
    if (doctorLectures?.length > 0) {
        console.log('Sample lecture:', doctorLectures[0]);
    }
}

// استدعاء الدالة بعد تسجيل الدخول
// أضف هذا السطر في نهاية handleDoctorLogin بعد loadDoctorData()
// await loadDoctorData();
// debugDataAfterLogin();
// ============================================
// دالة Logout المعدلة - مع التحقق من وجود المتغيرات
// ============================================
function doctorLogout() {
    console.log('🚪 Logging out...');
    
    // التحقق من وجود المتغيرات قبل استخدامها
    if (typeof currentDoctor !== 'undefined') {
        currentDoctor = null;
    }
    
    if (typeof currentUser !== 'undefined') {
        currentUser = null;
    }
    
    if (typeof subjectGrades !== 'undefined') {
        subjectGrades = [];
    }
    
    if (typeof currentSubject !== 'undefined') {
        currentSubject = null;
    }
    
    if (typeof currentTAPermissions !== 'undefined') {
        currentTAPermissions = { ...DEFAULT_TA_PERMISSIONS };
    }
    
    // تنظيف التخزين المحلي
    try {
        localStorage.removeItem('doctorSession');
        localStorage.removeItem('doctorToken');
        
        // تنظيف أي بيانات جلسة أخرى
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && (key.startsWith('attendance_') || key.startsWith('sessions_') || key.includes('report'))) {
                keysToRemove.push(key);
            }
        }
        
        keysToRemove.forEach(key => {
            try {
                localStorage.removeItem(key);
            } catch (e) {
                console.warn(`Could not remove ${key}:`, e);
            }
        });
        
    } catch (e) {
        console.error('Error clearing localStorage:', e);
    }
    
    // إخفاء لوحة التحكم وإظهار شاشة تسجيل الدخول
    const dashboard = document.getElementById('doctorDashboard');
    const loginScreen = document.getElementById('doctorLoginScreen');
    
    if (dashboard) {
        dashboard.classList.add('hidden');
    }
    
    if (loginScreen) {
        loginScreen.classList.remove('hidden');
    }
    
    // تنظيف حقول تسجيل الدخول
    const usernameField = document.getElementById('doctorUsername');
    const passwordField = document.getElementById('doctorPassword');
    
    if (usernameField) usernameField.value = '';
    if (passwordField) passwordField.value = '';
    
    // إيقاف أي مؤقتات
    if (window.activeSessionsSyncInterval) {
        clearInterval(window.activeSessionsSyncInterval);
        window.activeSessionsSyncInterval = null;
    }
    
    if (window.reportsSyncInterval) {
        clearInterval(window.reportsSyncInterval);
        window.reportsSyncInterval = null;
    }
    
    if (window.permissionObserver) {
        try {
            window.permissionObserver.disconnect();
        } catch (e) {
            console.warn('Error disconnecting observer:', e);
        }
        window.permissionObserver = null;
    }
    
    console.log('✅ Logout completed');
    
    // إظهار رسالة نجاح
    if (typeof showDoctorToast === 'function') {
        showDoctorToast('Logged out successfully', 'success');
    } else if (typeof showToast === 'function') {
        showToast('Logged out successfully', 'success');
    }
}

    // ============================================
    // FILTER DOCTOR'S DATA
    // ============================================
function filterDoctorData() {
  if (!currentDoctor) return;
  
  // استخدام ID الدكتور المشرف
  const doctorId = currentDoctor.id;
  
  doctorSubjects = subjects.filter(s => s.doctor_id === doctorId);
  doctorLectures = lectures.filter(l => l.doctor_id === doctorId);
  
  console.log(`Filtered data for doctor ${doctorId}:`, {
    subjects: doctorSubjects.length,
    lectures: doctorLectures.length
  });
  
  // Enhance lecture data
  doctorLectures = doctorLectures.map(lecture => {
    const location = locations.find(l => l.id === lecture.location_id);
    const timeslot = timeslots.find(t => t.id === lecture.timeslot_id);
    
    return {
      ...lecture,
      location_name: location?.name || 'Unknown',
      location_capacity: location?.capacity || 'N/A',
      time_display: timeslot?.display || `${timeslot?.start || ''} - ${timeslot?.end || ''}` || lecture.time_display || 'N/A'
    };
  });
}

    
    // ============================================
    // ATTENDANCE & SESSIONS STORAGE (LocalStorage)
    // ============================================
    function loadAttendanceFromStorage() {
      if (!currentDoctor) return;
      const stored = localStorage.getItem(`attendance_${currentDoctor.id}`);
      attendanceRecords = stored ? JSON.parse(stored) : [];
    }

    function saveAttendanceToStorage() {
      if (currentDoctor) {
        localStorage.setItem(`attendance_${currentDoctor.id}`, JSON.stringify(attendanceRecords));
      }
    }

// تحديث دالة loadSessionsFromStorage
function loadSessionsFromStorage() {
  if (!currentDoctor) return;
  const stored = localStorage.getItem(`sessions_${currentDoctor.id}`);
  activeSessions = stored ? JSON.parse(stored) : [];
  
  // إضافة sync indicator
  setTimeout(() => {
    syncActiveSessions();
  }, 1000);
}
    function saveSessionsToStorage() {
      if (currentDoctor) {
        localStorage.setItem(`sessions_${currentDoctor.id}`, JSON.stringify(activeSessions));
      }
    }

// ============================================
// تعديل دالة setupUI لتأكيد ربط زر Logout
// ============================================
function setupUI() {
    console.log('Setting up UI...');
    
    // إعداد نموذج تسجيل الدخول
    const loginForm = document.getElementById('doctorLoginForm');
    if (loginForm) {
        // إزالة أي مستمع قديم
        const newLoginForm = loginForm.cloneNode(true);
        loginForm.parentNode.replaceChild(newLoginForm, loginForm);
        
        newLoginForm.addEventListener('submit', handleDoctorLogin);
        console.log('✅ Login form handler attached');
    }
    
    // إعداد زر تسجيل الخروج - بطريقة مضمونة
    const logoutBtn = document.getElementById('doctorLogout');
    if (logoutBtn) {
        // إزالة أي مستمع قديم
        const newLogoutBtn = logoutBtn.cloneNode(true);
        logoutBtn.parentNode.replaceChild(newLogoutBtn, logoutBtn);
        
        newLogoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Logout button clicked');
            doctorLogout();
        });
        console.log('✅ Logout button handler attached');
    } else {
        console.error('Logout button not found!');
    }
    
    // إعداد التنقل
    setupNavigation();
    
    // إعداد الفلاتر
    setupFilters();
    
    // تحديث التاريخ والوقت
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    console.log('UI setup completed');
}

// ============================================
// UPDATED SETUP NAVIGATION - FIXED BUTTON ERROR
// ============================================
function setupNavigation() {
  console.log('Setting up navigation...');
  
  const navButtons = document.querySelectorAll('.nav-btn');
  console.log(`Found ${navButtons.length} navigation buttons`);
  
  navButtons.forEach(btn => {
    // إزالة أي مستمع قديم
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    
    newBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // إزالة الكلاسات النشطة من جميع الأزرار
      document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('active', 'bg-white/20');
      });
      
      // إضافة الكلاس النشط للزر الحالي
      newBtn.classList.add('active', 'bg-white/20');
      
      const section = newBtn.dataset.section;
      console.log(`Navigating to section: ${section}`);
      
      // إخفاء جميع الأقسام
      document.querySelectorAll('[id$="Section"]').forEach(sec => {
        sec.classList.add('hidden');
      });
      
      // إظهار القسم المطلوب
      const targetSection = document.getElementById(section + 'Section');
      if (targetSection) {
        targetSection.classList.remove('hidden');
        console.log(`✅ Showing section: ${section}Section`);
        
        // تحديث العنوان
        updateTitle(section);
        
        // تحميل البيانات حسب القسم
        if (section === 'reports') {
          console.log('Loading reports section...');
          setTimeout(() => filterReports(), 100);
        } else if (section === 'grading') {
          console.log('Loading grading section...');
          setTimeout(() => {
            renderSubjectGradeButtons();
            document.getElementById('selectedSubjectInfo')?.classList.add('hidden');
          }, 100);
        }if (section === 'settings') {
          console.log('Loading settings section...');
          setTimeout(() => {
            loadDoctorProfile();
            loadDoctorTAs();
          }, 100);
         } else if (section === 'attendance') {
          console.log('Loading attendance section...');
          setTimeout(() => {
            renderActiveSessions();
            renderAttendanceTable();
          }, 100);
        } else if (section === 'lectures') {
          console.log('Loading lectures section...');
          setTimeout(() => renderWeeklySchedule(), 100);
        } else if (section === 'subjects') {
          console.log('Loading subjects section...');
          setTimeout(() => renderSubjects(), 100);
        } else if (section === 'overview') {
          console.log('Loading overview section...');
          setTimeout(() => renderOverview(), 100);
        }
      } else {
        console.error(`Section not found: ${section}Section`);
      }
    });
  });
  
  console.log('Navigation setup completed');
}


// تحديث دالة updateTitle
function updateTitle(section) {
  const titles = {
    overview: 'Overview Dashboard',
    subjects: 'My Subjects',
    lectures: 'Weekly Lectures',
    attendance: 'Active Sessions',
    reports: 'Attendance Reports',
    grading: 'Student Grades Management'
  };
  
  const titleElement = document.getElementById('doctorSectionTitle');
  if (titleElement) {
    titleElement.textContent = titles[section] || 'Dashboard';
  }
}

// ============================================
// UPDATED RENDER ALL SECTIONS
// ============================================
function renderAllSections() {
  document.getElementById('settingsSection')?.classList.add('hidden');
  console.log('Rendering all sections...');
  
  try {
    renderOverview();
    renderSubjects();
    renderWeeklySchedule();
    renderActiveSessions();
    renderAttendanceTable();
    renderReportsFilters();
    
    document.getElementById('activeSessions').textContent = activeSessions.length;
    
    console.log('✅ All sections rendered');
  } catch (error) {
    console.error('Error rendering sections:', error);
  }
}

    function renderOverview() {
      document.getElementById('totalSubjects').textContent = doctorSubjects.length;
      document.getElementById('totalLectures').textContent = doctorLectures.length;
      document.getElementById('activeSessions').textContent = activeSessions.length;
      
      const today = new Date().toISOString().split('T')[0];
      const todayAttendance = attendanceRecords.filter(r => r.date === today).length;
      document.getElementById('attendanceToday').textContent = todayAttendance;
      
      const todayName = getTodayDayName();
      const todaysLectures = doctorLectures.filter(l => l.day === todayName);
      
      const todaysContainer = document.getElementById('todaysLectures');
      if (todaysContainer) {
        if (todaysLectures.length === 0) {
          todaysContainer.innerHTML = '<p class="text-gray-400 text-center py-8">No lectures scheduled for today</p>';
        } else {
          todaysContainer.innerHTML = todaysLectures.map(l => `
            <div class="lecture-card flex items-center justify-between">
              <div>
                <h4 class="font-bold text-lg">${l.subject_name}</h4>
                <p class="text-sm text-gray-400 mt-1">
                  <i class="fas fa-clock mr-1"></i> ${l.time_display}
                  <i class="fas fa-map-marker-alt ml-3 mr-1"></i> ${l.location_name}
                </p>
                <p class="text-xs text-gray-500 mt-1">Level ${l.level} • ${l.department || 'N/A'}</p>
              </div>
              <span class="px-4 py-2 bg-sky-600 rounded-lg text-sm font-bold">Today</span>
            </div>
          `).join('');
        }
      }
      
      const recentContainer = document.getElementById('recentAttendance');
      if (recentContainer) {
        const recent = attendanceRecords.slice(-5).reverse();
        if (recent.length === 0) {
          recentContainer.innerHTML = '<p class="text-gray-400 text-center py-8">No attendance records</p>';
        } else {
          recentContainer.innerHTML = recent.map(r => `
            <div class="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl">
              <div>
                <p class="font-medium">${r.student_name}</p>
                <p class="text-xs text-gray-400">${r.subject_name}</p>
              </div>
              <span class="badge-present">${r.time}</span>
            </div>
          `).join('');
        }
      }
    }


// ============================================
// تحديث دالة renderSubjects الأصلية
// ============================================
function renderSubjects() {
  const container = document.getElementById('subjectsList');
  if (!container) return;
  
  // تحديث قائمة المستويات في الفلتر
  const levelFilter = document.getElementById('subjectLevelFilter');
  if (levelFilter) {
    const levels = [...new Set(doctorSubjects.map(s => s.level))].sort((a, b) => a - b);
    levelFilter.innerHTML = '<option value="">All Levels</option>' + 
      levels.map(l => `<option value="${l}">Level ${l}</option>`).join('');
  }
  
  // تحديث قائمة الترم في الفلتر
  const semesterFilter = document.getElementById('subjectSemesterFilter');
  if (semesterFilter) {
    const semesters = [...new Set(doctorSubjects.map(s => s.semester))].sort((a, b) => a - b);
    semesterFilter.innerHTML = '<option value="">All Semesters</option>' + 
      semesters.map(s => `<option value="${s}">Semester ${s}</option>`).join('');
  }
  
  if (doctorSubjects.length === 0) {
    container.innerHTML = '<p class="text-2xl text-gray-400 text-center py-16">No subjects assigned</p>';
    return;
  }
  
  // عرض جميع المواد بدون فلتر
  renderFilteredSubjects(doctorSubjects);
}
// ============================================
// تحديث دالة filterSubjects لتعمل بشكل صحيح
// ============================================
function filterSubjects() {
  const search = document.getElementById('subjectSearch')?.value.toLowerCase() || '';
  const level = document.getElementById('subjectLevelFilter')?.value || '';
  const semester = document.getElementById('subjectSemesterFilter')?.value || '';
  
  // تصفية المواد بناءً على جميع المعايير
  let filtered = doctorSubjects.filter(subject => {
    let match = true;
    
    // فلتر البحث
    if (search) {
      const nameMatch = subject.name.toLowerCase().includes(search);
      const codeMatch = subject.code && subject.code.toLowerCase().includes(search);
      match = match && (nameMatch || codeMatch);
    }
    
    // فلتر المستوى
    if (level && match) {
      match = subject.level == level;
    }
    
    // فلتر الترم
    if (semester && match) {
      match = subject.semester == semester;
    }
    
    return match;
  });
  
  // عرض المواد المصفاة
  renderFilteredSubjects(filtered);
}


// ============================================
// دالة جديدة لعرض المواد المصفاة
// ============================================
function renderFilteredSubjects(filteredSubjects) {
  const container = document.getElementById('subjectsList');
  if (!container) return;
  
  if (filteredSubjects.length === 0) {
    container.innerHTML = '<p class="text-2xl text-gray-400 text-center py-16">No subjects match your filters</p>';
    return;
  }
  
  // تجميع حسب المستوى ثم الترم
  const grouped = {};
  filteredSubjects.forEach(s => {
    const level = s.level || 0;
    if (!grouped[level]) grouped[level] = {};
    const semester = s.semester || 1;
    if (!grouped[level][semester]) grouped[level][semester] = [];
    grouped[level][semester].push(s);
  });
  
  let html = '';
  
  // ترتيب المستويات تصاعدياً
  Object.keys(grouped).sort((a, b) => parseInt(a) - parseInt(b)).forEach(level => {
    html += `<h3 class="text-xl font-bold mt-8 mb-4 text-sky-400">Level ${level}</h3>`;
    
    // عرض الترم الأول والثاني بشكل منفصل
    [1, 2].forEach(semester => {
      if (grouped[level][semester] && grouped[level][semester].length > 0) {
        html += `<h4 class="text-lg font-semibold mb-3 text-sky-300">Semester ${semester}</h4>`;
        html += `<div class="overflow-x-auto mb-8"><table class="w-full"><thead><tr>
                  <th>Code</th><th>Subject Name</th><th>Department</th><th>Lectures</th>
                </tr></thead><tbody>`;
        
        // ترتيب المواد أبجدياً
        grouped[level][semester].sort((a, b) => a.name.localeCompare(b.name)).forEach(s => {
          const lectureCount = doctorLectures.filter(l => l.subject_id === s.id).length;
          html += `<tr>
              <td class="font-mono font-bold text-sky-400">${s.code || 'N/A'}</td>
              <td>${s.name}</td>
              <td>${s.department || 'N/A'}</td>
              <td><span class="px-3 py-1 bg-sky-600 rounded-full">${lectureCount}</span></td>
            </tr>`;
        });
        
        html += `</tbody></table></div>`;
      }
    });
  });
  
  container.innerHTML = html;
}


    function renderWeeklySchedule() {
      const container = document.getElementById('weeklySchedule');
      if (!container) return;
      
      let html = '';
      
      days.forEach(day => {
        const dayLectures = doctorLectures.filter(l => l.day === day);
        
        html += `<div class="day-card p-5">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-xl font-bold">${day}</h3>
              <span class="px-3 py-1 bg-slate-700 rounded-full text-sm">${dayLectures.length}</span>
            </div>
            <div class="space-y-3">`;
        
        if (dayLectures.length === 0) {
          html += `<p class="text-gray-400 text-sm py-3">No lectures</p>`;
        } else {
          dayLectures.forEach(lecture => {
            const isActive = activeSessions.some(s => s.lecture_id === lecture.id);
            
            html += `<div class="bg-slate-800/50 rounded-xl p-4 ${isActive ? 'border-l-4 border-green-500' : ''}">
                <div class="flex justify-between items-start">
                  <div class="flex-1">
                    <h4 class="font-bold text-lg">${lecture.subject_name}</h4>
                    <p class="text-sm text-gray-400 mt-1">
                      <i class="fas fa-clock mr-1"></i> ${lecture.time_display}
                      <i class="fas fa-map-marker-alt ml-3 mr-1"></i> ${lecture.location_name}
                    </p>
                    <p class="text-xs text-gray-500 mt-2">Level ${lecture.level} • ${lecture.department || 'N/A'}</p>
                  </div>
                  <div>
                    ${isActive ? 
                      `<button onclick="openEndModal(${lecture.id})" class="px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg text-sm font-semibold border border-red-500/30">
                        <i class="fas fa-stop mr-1"></i> End
                      </button>` : 
                      `<button onclick="openActivateModal(${lecture.id})" class="px-4 py-2 bg-green-600/20 hover:bg-green-600/40 text-green-400 rounded-lg text-sm font-semibold border border-green-500/30">
                        <i class="fas fa-play mr-1"></i> Activate
                      </button>`
                    }
                  </div>
                </div>
                ${isActive ? `<div class="mt-3 text-xs text-green-400 flex items-center gap-2"><i class="fas fa-circle animate-pulse"></i> Session Active</div>` : ''}
              </div>`;
          });
        }
        
        html += `</div></div>`;
      });
      
      container.innerHTML = html;
      // بعد الانتهاء من renderWeeklySchedule، أعد تطبيق الصلاحيات
if (window.currentTAPermissions) {
  setTimeout(() => {
    applyTAPermissions(window.currentTAPermissions);
  }, 200);
}
    }

    function filterByDay(day) {
      document.querySelectorAll('.day-filter-btn').forEach(btn => {
        btn.classList.remove('bg-sky-600');
        btn.classList.add('bg-slate-800');
      });
      
      event.target.classList.remove('bg-slate-800');
      event.target.classList.add('bg-sky-600');
      
      if (day === 'all') {
        renderWeeklySchedule();
      } else {
        const container = document.getElementById('weeklySchedule');
        const filtered = doctorLectures.filter(l => l.day === day);
        
        let html = `<div class="day-card p-5 col-span-full">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-xl font-bold">${day}</h3>
              <span class="px-3 py-1 bg-slate-700 rounded-full text-sm">${filtered.length}</span>
            </div>
            <div class="space-y-3">`;
        
        if (filtered.length === 0) {
          html += `<p class="text-gray-400 text-sm py-3">No lectures</p>`;
        } else {
          filtered.forEach(lecture => {
            const isActive = activeSessions.some(s => s.lecture_id === lecture.id);
            
            html += `<div class="bg-slate-800/50 rounded-xl p-4">
                <div class="flex justify-between items-start">
                  <div>
                    <h4 class="font-bold text-lg">${lecture.subject_name}</h4>
                    <p class="text-sm text-gray-400 mt-1">
                      <i class="fas fa-clock mr-1"></i> ${lecture.time_display}
                      <i class="fas fa-map-marker-alt ml-3 mr-1"></i> ${lecture.location_name}
                    </p>
                  </div>
                  <div>
                    ${isActive ? 
                      `<button onclick="openEndModal(${lecture.id})" class="px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg text-sm font-semibold">
                        <i class="fas fa-stop"></i> End
                      </button>` : 
                      `<button onclick="openActivateModal(${lecture.id})" class="px-4 py-2 bg-green-600/20 hover:bg-green-600/40 text-green-400 rounded-lg text-sm font-semibold">
                        <i class="fas fa-play"></i> Activate
                      </button>`
                    }
                  </div>
                </div>
              </div>`;
          });
        }
        
        html += `</div></div>`;
        container.innerHTML = html;
      }
    }

// ============================================
// تحديث دالة renderActiveSessions لعرض قائمة الطلاب
// ============================================
function renderActiveSessions() {
  const container = document.getElementById('activeLecturesList');
  if (!container) return;
  
  if (activeSessions.length === 0) {
    container.innerHTML = `<div class="col-span-2 text-center py-16 bg-slate-800/50 rounded-2xl">
        <i class="fas fa-video-slash text-6xl text-gray-600 mb-4"></i>
        <p class="text-2xl text-gray-400">No active sessions</p>
        <p class="text-sm text-gray-500 mt-3">Activate a lecture to start attendance</p>
      </div>`;
    return;
  }
  
  let html = '';
  
  activeSessions.forEach(session => {
    const lecture = doctorLectures.find(l => l.id === session.lecture_id);
    if (!lecture) return;
    
    // Get students for this subject
    const subjectStudents = students.filter(s => 
      s.level === lecture.level && 
      s.department === lecture.department
    );
    
    // Get attendance data
    let attendanceData = { records: [], pending: [] };
    try {
      const stored = localStorage.getItem(`attendance_${session.session_id}`);
      if (stored) {
        attendanceData = JSON.parse(stored);
      } else {
        // Initialize attendance records
        attendanceData = {
          records: subjectStudents.map(s => ({
            studentId: s.id,
            studentName: s.name,
            student_id: s.student_id,
            status: 'absent',
            confirmed: false,
            confirmedByQR: false
          })),
          pending: []
        };
        localStorage.setItem(`attendance_${session.session_id}`, JSON.stringify(attendanceData));
      }
    } catch (e) {
      console.error('Error reading attendance data:', e);
    }
    
    const pendingCount = attendanceData.pending ? attendanceData.pending.length : 0;
    const confirmedCount = attendanceData.records ? attendanceData.records.filter(r => r.confirmed).length : 0;
    const totalStudents = subjectStudents.length;
    
    html += `<div class="bg-gradient-to-br from-sky-600 to-blue-600 rounded-2xl p-6 shadow-xl">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-xl font-bold">${lecture.subject_name}</h3>
            <p class="text-sm opacity-90 mt-2">
              <i class="fas fa-clock mr-1"></i> ${lecture.time_display}
              <i class="fas fa-map-marker-alt ml-3 mr-1"></i> ${lecture.location_name}
            </p>
            <p class="text-xs opacity-75 mt-2">Level ${lecture.level} • ${lecture.department}</p>
          </div>
          <span class="badge-live">LIVE</span>
        </div>
        
        <div class="grid grid-cols-3 gap-3 mb-4">
          <div class="bg-white/10 rounded-xl p-3 text-center">
            <p class="text-2xl font-bold">${totalStudents}</p>
            <p class="text-xs opacity-75 mt-1">Total</p>
          </div>
          <div class="bg-white/10 rounded-xl p-3 text-center">
            <p class="text-2xl font-bold text-green-300">${confirmedCount}</p>
            <p class="text-xs opacity-75 mt-1">Confirmed</p>
          </div>
          <div class="bg-white/10 rounded-xl p-3 text-center">
            <p class="text-2xl font-bold text-yellow-300">${pendingCount}</p>
            <p class="text-xs opacity-75 mt-1">Pending</p>
          </div>
        </div>
        
        <button onclick="toggleStudentsList(${lecture.id}, '${session.session_id}')" 
                class="w-full bg-white/20 hover:bg-white/30 py-3 rounded-xl text-sm font-semibold transition-all mb-3">
          <i class="fas fa-users mr-1"></i> View Students (${totalStudents})
        </button>
        
        <div id="students-list-${lecture.id}" class="hidden mt-4 max-h-96 overflow-y-auto bg-slate-900/50 rounded-xl p-3">
          <!-- سيتم تعبئتها ديناميكياً -->
        </div>
        
        <div class="flex gap-3 mt-3">
          <button onclick="openCameraSession('${session.session_id}', ${lecture.id})" class="flex-1 bg-white/20 hover:bg-white/30 py-3 rounded-xl text-sm font-semibold transition-all">
            <i class="fas fa-camera mr-1"></i> Open Camera
          </button>
          <button onclick="openEndModal(${lecture.id})" class="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl text-sm font-semibold transition-all">
            <i class="fas fa-stop mr-1"></i> End
          </button>
        </div>
      </div>`;
  });
  
  container.innerHTML = html;
  if (window.currentTAPermissions) {
  setTimeout(() => {
    applyTAPermissions(window.currentTAPermissions);
  }, 200);
}
}

// ============================================
// دالة جديدة لعرض قائمة الطلاب
// ============================================
function toggleStudentsList(lectureId, sessionId) {
  const listDiv = document.getElementById(`students-list-${lectureId}`);
  
  if (listDiv.classList.contains('hidden')) {
    // Show and load students
    const lecture = doctorLectures.find(l => l.id === lectureId);
    if (!lecture) return;
    
    // Get students for this subject
    const subjectStudents = students.filter(s => 
      s.level === lecture.level && 
      s.department === lecture.department
    );
    
    // Get attendance data
    let attendanceData = { records: [], pending: [] };
    try {
      const stored = localStorage.getItem(`attendance_${sessionId}`);
      if (stored) {
        attendanceData = JSON.parse(stored);
      }
    } catch (e) {}
    
    // Sort students by student_id
    const sortedStudents = [...subjectStudents].sort((a, b) => {
      const numA = parseInt(a.student_id.replace(/[^0-9]/g, '')) || 0;
      const numB = parseInt(b.student_id.replace(/[^0-9]/g, '')) || 0;
      return numA - numB;
    });
    
    let tableHTML = `
      <table class="w-full text-sm">
        <thead>
          <tr class="text-xs text-gray-300 border-b border-white/10">
            <th class="p-2 text-left">Student ID</th>
            <th class="p-2 text-left">Name</th>
            <th class="p-2 text-center">Status</th>
            <th class="p-2 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
    `;
    
    sortedStudents.forEach(student => {
      const record = attendanceData.records?.find(r => r.studentId === student.id);
      const status = record?.confirmed ? '✅ Confirmed' : 
                     attendanceData.pending?.some(p => p.studentId === student.id) ? '⏳ Pending' : '❌ Absent';
      const statusClass = record?.confirmed ? 'text-green-400' : 
                          attendanceData.pending?.some(p => p.studentId === student.id) ? 'text-yellow-400' : 'text-red-400';
      
      tableHTML += `
        <tr class="border-b border-white/5 hover:bg-white/5">
          <td class="p-2 font-mono text-xs">${student.student_id}</td>
          <td class="p-2">${student.name}</td>
          <td class="p-2 text-center ${statusClass}">${status}</td>
          <td class="p-2 text-center">
            ${attendanceData.pending?.some(p => p.studentId === student.id) ? `
              <button onclick="confirmPendingStudent(${lecture.id}, '${sessionId}', ${student.id}, true)" 
                      class="px-2 py-1 bg-green-600/20 hover:bg-green-600/40 text-green-400 rounded text-xs mx-1">
                <i class="fas fa-check"></i>
              </button>
              <button onclick="confirmPendingStudent(${lecture.id}, '${sessionId}', ${student.id}, false)" 
                      class="px-2 py-1 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded text-xs mx-1">
                <i class="fas fa-times"></i>
              </button>
            ` : record?.confirmed ? `
              <span class="text-green-400 text-xs"><i class="fas fa-check-circle"></i> Confirmed</span>
            ` : ''}
          </td>
        </tr>
      `;
    });
    
    tableHTML += `</tbody></table>`;
    listDiv.innerHTML = tableHTML;
    listDiv.classList.remove('hidden');
  } else {
    listDiv.classList.add('hidden');
  }
}
// ============================================
// دالة جديدة لتأكيد أو رفض الطلاب pending
// ============================================
function confirmPendingStudent(lectureId, sessionId, studentId, confirm) {
  try {
    const stored = localStorage.getItem(`attendance_${sessionId}`);
    if (!stored) return;
    
    const attendanceData = JSON.parse(stored);
    
    // Find student in records
    const recordIndex = attendanceData.records.findIndex(r => r.studentId === studentId);
    if (recordIndex === -1) return;
    
    if (confirm) {
      // Confirm the student
      attendanceData.records[recordIndex].confirmed = true;
      attendanceData.records[recordIndex].status = 'confirmed';
      attendanceData.records[recordIndex].confirmedAt = new Date().toLocaleTimeString();
      attendanceData.records[recordIndex].confirmedByQR = false;
      
      // Remove from pending
      attendanceData.pending = attendanceData.pending.filter(p => p.studentId !== studentId);
      
      showDoctorToast('Student confirmed successfully', 'success');
    } else {
      // Reject the student
      attendanceData.records[recordIndex].confirmed = false;
      attendanceData.records[recordIndex].status = 'absent';
      
      // Remove from pending
      attendanceData.pending = attendanceData.pending.filter(p => p.studentId !== studentId);
      
      showDoctorToast('Student rejected', 'warning');
    }
    
    // Save back
    localStorage.setItem(`attendance_${sessionId}`, JSON.stringify(attendanceData));
    
    // Refresh the list
    toggleStudentsList(lectureId, sessionId);
    renderActiveSessions();
    
  } catch (error) {
    console.error('Error confirming pending:', error);
    showDoctorToast('Error updating student status', 'error');
  }
}
// ============================================
// OPEN CAMERA SESSION
// ============================================
function openCameraSession(sessionId, lectureId) {
  const token = localStorage.getItem('doctorToken');
  
  window.open(
    `camera.html?sessionId=${sessionId}&lectureId=${lectureId}&doctorId=${currentDoctor.id}&token=${token}`,
    'AttendanceCamera',
    'width=1400,height=900,menubar=no,toolbar=no,location=no,status=no'
  );
}


    function renderAttendanceTable() {
      const container = document.getElementById('attendanceRecordsTable');
      if (!container) return;
      
      const recent = attendanceRecords.slice(-10).reverse();
      
      if (recent.length === 0) {
        container.innerHTML = '<p class="text-gray-400 text-center py-8">No attendance records</p>';
        return;
      }
      
      container.innerHTML = `<div class="overflow-x-auto"><table class="w-full"><thead><tr>
                <th>Student</th><th>Student ID</th><th>Subject</th><th>Date & Time</th><th>Status</th>
              </tr></thead><tbody>
              ${recent.map(r => `<tr>
                  <td class="font-medium">${r.student_name}</td>
                  <td class="font-mono text-sm">${r.student_id}</td>
                  <td>${r.subject_name}</td>
                  <td>${r.date} ${r.time}</td>
                  <td><span class="badge-present">Present</span></td>
                </tr>`).join('')}
            </tbody></table></div>`;
    }



// تحديث دالة renderReportsFilters لعرض جميع التقارير عند التحميل
function renderReportsFilters() {
  const levelFilter = document.getElementById('reportLevelFilter');
  if (levelFilter) {
    const levels = [...new Set(doctorSubjects.map(s => s.level))].sort();
    levelFilter.innerHTML = '<option value="">All Levels</option>' + 
      levels.map(l => `<option value="${l}">Level ${l}</option>`).join('');
  }
  
  const subjectFilter = document.getElementById('reportSubjectFilter');
  if (subjectFilter) {
    subjectFilter.innerHTML = '<option value="">All Subjects</option>' + 
      doctorSubjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  }
  
  const dateFilter = document.getElementById('reportDateFilter');
  if (dateFilter) dateFilter.value = '';
  
  // عرض جميع التقارير عند التحميل
  setTimeout(() => {
    filterReports();
  }, 500);
}
// ============================================
// UPDATED FILTER REPORTS - SHOW ALL BY DEFAULT
// ============================================
async function filterReports() {
  const container = document.getElementById('attendanceReportsTable');
  if (!container) return;
  
  showDoctorToast('Loading reports...', 'info');
  
  const reports = await loadAttendanceReports();
  
  // الحصول على قيم الفلاتر
  const subjectId = document.getElementById('reportSubjectFilter')?.value;
  const level = document.getElementById('reportLevelFilter')?.value;
  const date = document.getElementById('reportDateFilter')?.value;
  
  // تطبيق الفلاتر على كل التقارير
  let filtered = [...reports];
  
  if (subjectId) {
    filtered = filtered.filter(r => r.lectureId == subjectId);
  }
  
  if (level) {
    filtered = filtered.filter(r => r.level == level);
  }
  
  if (date) {
    filtered = filtered.filter(r => r.date === date);
  }
  
  console.log(`📊 Found ${reports.length} total reports, showing ${filtered.length} after filters`);
  
  // تحديث الإحصائيات
  updateReportStats(filtered, reports);
  
  // عرض التقارير المصفاة
  renderReportsTable(filtered);
}

// دالة جديدة لتحديث إحصائيات التقارير
function updateReportStats(filteredReports, allReports) {
  // إجمالي عدد التقارير (الكل)
  document.getElementById('totalAttendanceCount').textContent = allReports.length;
  
  // عدد التقارير بعد التصفية
  const filteredCount = filteredReports.length;
  
  // حساب نسبة الحضور
  let totalPresent = filteredReports.reduce((sum, r) => sum + (r.present || 0), 0);
  let totalPossible = filteredReports.reduce((sum, r) => sum + (r.totalStudents || 0), 0);
  const rate = totalPossible > 0 ? Math.round((totalPresent / totalPossible) * 100) : 0;
  document.getElementById('presentRate').textContent = `${rate}%`;
  
  // عدد المواد (فريدة)
  const uniqueSubjects = new Set(filteredReports.map(r => r.subjectName)).size;
  document.getElementById('reportSubjectsCount').textContent = uniqueSubjects;
  
  // عرض معلومات إضافية عن التصفية
  const filterInfo = document.getElementById('reportFilterInfo');
  if (!filterInfo) {
    // إنشاء عنصر لعرض معلومات التصفية إذا لم يكن موجوداً
    const filterBar = document.querySelector('.flex.gap-4.mb-6.flex-wrap');
    if (filterBar) {
      const infoDiv = document.createElement('div');
      infoDiv.id = 'reportFilterInfo';
      infoDiv.className = 'w-full mt-2 text-sm text-gray-400';
      filterBar.parentNode.insertBefore(infoDiv, filterBar.nextSibling);
    }
  }
  
  const filterInfoEl = document.getElementById('reportFilterInfo');
  if (filterInfoEl) {
    if (filteredReports.length === allReports.length) {
      filterInfoEl.innerHTML = `<i class="fas fa-info-circle mr-1 text-blue-400"></i> Showing all ${allReports.length} reports`;
    } else {
      filterInfoEl.innerHTML = `<i class="fas fa-filter mr-1 text-yellow-400"></i> Showing ${filteredReports.length} of ${allReports.length} reports (filtered)`;
    }
  }
}



// دوال مساعدة للتنسيق
function formatDate(dateString) {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  } catch {
    return dateString;
  }
}

function formatTime(timeString) {
  if (!timeString) return 'N/A';
  if (timeString.includes('T')) {
    return timeString.split('T')[1]?.substring(0, 5) || 'N/A';
  }
  return timeString;
}

function getDateRange(reports) {
  if (reports.length === 0) return 'N/A';
  
  const dates = reports.map(r => new Date(r.date)).filter(d => !isNaN(d));
  if (dates.length === 0) return 'N/A';
  
  const minDate = new Date(Math.min(...dates));
  const maxDate = new Date(Math.max(...dates));
  
  if (minDate.toDateString() === maxDate.toDateString()) {
    return formatDate(minDate);
  }
  
  return `${formatDate(minDate)} - ${formatDate(maxDate)}`;
}

// ============================================
// VIEW REPORT DETAILS - عرض جميع الطلاب
// ============================================
function viewReportDetails(sessionId) {
  const reports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  const report = reports.find(r => r.sessionId === sessionId);
  
  if (!report) {
    showDoctorToast('Report not found', 'error');
    return;
  }
  
  // ترتيب الطلاب حسب رقم الطالب
  const sortedStudents = [...(report.students || [])].sort((a, b) => {
    const numA = parseInt((a.student_id || '').replace(/[^0-9]/g, '')) || 0;
    const numB = parseInt((b.student_id || '').replace(/[^0-9]/g, '')) || 0;
    return numA - numB;
  });
  
  // إحصائيات التقرير
  const present = sortedStudents.filter(s => s.status === 'confirmed').length;
  const pending = sortedStudents.filter(s => s.status === 'pending').length;
  const absent = sortedStudents.filter(s => s.status === 'absent').length;
  
  const modalHTML = `
    <div id="reportDetailsModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onclick="this.remove()">
      <div class="bg-slate-800 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto p-6 m-4" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center mb-6 sticky top-0 bg-slate-800 pb-4 border-b border-white/10">
          <div>
            <h2 class="text-2xl font-bold text-sky-400">Attendance Report Details</h2>
            <p class="text-sm text-gray-400 mt-1">
              ${report.subjectName || report.subject_name || 'N/A'} • 
              <span class="text-sky-400">${report.date ? new Date(report.date).toLocaleDateString() : 'N/A'}</span> • 
              <span class="text-sky-400">Level ${report.level || 'N/A'}</span> • 
              <span class="text-sky-400">${report.department || 'N/A'}</span>
            </p>
          </div>
          <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-white text-2xl">&times;</button>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Total Students</p>
            <p class="text-2xl font-bold text-white">${sortedStudents.length}</p>
          </div>
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Present</p>
            <p class="text-2xl font-bold text-green-400">${present}</p>
          </div>
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Pending</p>
            <p class="text-2xl font-bold text-yellow-400">${pending}</p>
          </div>
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Absent</p>
            <p class="text-2xl font-bold text-red-400">${absent}</p>
          </div>
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Rate</p>
            <p class="text-2xl font-bold ${present > 0 ? 'text-green-400' : 'text-red-400'}">
              ${sortedStudents.length > 0 ? Math.round((present / sortedStudents.length) * 100) : 0}%
            </p>
          </div>
        </div>
        
        <div class="mb-4">
          <h3 class="text-lg font-bold mb-3 flex items-center gap-2">
            <i class="fas fa-users text-sky-400"></i>
            Students List (${sortedStudents.length})
          </h3>
          <div class="bg-slate-900/50 rounded-xl p-4 max-h-96 overflow-y-auto">
            <table class="w-full text-sm">
              <thead class="sticky top-0 bg-slate-800">
                <tr class="text-left text-xs text-gray-400 border-b border-white/10">
                  <th class="pb-2">#</th>
                  <th class="pb-2">Student ID</th>
                  <th class="pb-2">Name</th>
                  <th class="pb-2 text-center">Status</th>
                  <th class="pb-2 text-center">Method</th>
                  <th class="pb-2 text-center">Time</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5">
  `;
  
  let studentsHTML = '';
  
  sortedStudents.forEach((student, index) => {
    const statusColor = student.status === 'confirmed' ? 'text-green-400' : 
                       student.status === 'pending' ? 'text-yellow-400' : 'text-red-400';
    const statusIcon = student.status === 'confirmed' ? 'fa-check-circle' : 
                      student.status === 'pending' ? 'fa-clock' : 'fa-times-circle';
    const statusText = student.status === 'confirmed' ? 'Present' : 
                      student.status === 'pending' ? 'Pending' : 'Absent';
    
    const method = student.confirmedBy || '-';
    const time = student.confirmedAt || student.detectedAt || '-';
    
    studentsHTML += `
      <tr class="hover:bg-white/5">
        <td class="py-2 text-xs text-gray-400">${index + 1}</td>
        <td class="py-2 font-mono text-xs font-bold text-sky-400">${student.student_id || 'N/A'}</td>
        <td class="py-2">${student.studentName || student.student_name || 'N/A'}</td>
        <td class="py-2 text-center ${statusColor}">
          <i class="fas ${statusIcon} mr-1"></i>
          ${statusText}
        </td>
        <td class="py-2 text-center text-xs">${method}</td>
        <td class="py-2 text-center text-xs text-gray-400">${time}</td>
      </tr>
    `;
  });
  
  const fullModalHTML = modalHTML + studentsHTML + `
              </tbody>
            </table>
          </div>
        </div>
        
        <div class="border-t border-white/10 pt-4 mt-4 flex justify-end gap-3">
          <button onclick="exportSingleReportPDF('${sessionId}')" 
                  class="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm flex items-center gap-2">
            <i class="fas fa-file-pdf"></i>
            Export PDF
          </button>
          <button onclick="this.closest('.fixed').remove()" 
                  class="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm">
            Close
          </button>
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', fullModalHTML);
}

// دالة لعرض نافذة تفاصيل التقرير - مع زر PDF في الأسفل
function showReportDetailsModal(report) {
  const modalHTML = `
    <div id="reportDetailsModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onclick="this.remove()">
      <div class="bg-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 m-4" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center mb-6 sticky top-0 bg-slate-800 pb-4 border-b border-white/10">
          <div>
            <h2 class="text-2xl font-bold text-sky-400">Attendance Report Details</h2>
            <p class="text-sm text-gray-400 mt-1">
              ${report.subjectName || 'N/A'} • 
              <span class="text-sky-400">${report.date ? new Date(report.date).toLocaleDateString() : 'N/A'}</span> • 
              <span class="text-sky-400">Level ${report.level || 'N/A'}</span>
            </p>
          </div>
          <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-white text-2xl">&times;</button>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Date</p>
            <p class="text-lg font-bold">${report.date ? new Date(report.date).toLocaleDateString() : 'N/A'}</p>
            <p class="text-xs text-gray-500">${report.date || ''}</p>
          </div>
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Time</p>
            <p class="text-lg font-bold">${formatTime(report.endTime)}</p>
            <p class="text-xs text-gray-500">to attendance</p>
          </div>
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Level</p>
            <p class="text-lg font-bold text-sky-400">${report.level || 'N/A'}</p>
          </div>
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Present</p>
            <p class="text-lg font-bold text-green-400">${report.present || 0}</p>
            <p class="text-xs text-gray-500">/ ${report.totalStudents || 0}</p>
          </div>
          <div class="bg-slate-900/50 p-3 rounded-xl">
            <p class="text-xs text-gray-400">Rate</p>
            <p class="text-lg font-bold ${report.totalStudents > 0 && (report.present / report.totalStudents) >= 0.75 ? 'text-green-400' : 'text-yellow-400'}">
              ${report.totalStudents > 0 ? Math.round((report.present / report.totalStudents) * 100) : 0}%
            </p>
          </div>
        </div>
        
        <div class="mb-4">
          <h3 class="text-lg font-bold mb-3">Students List</h3>
          <div class="bg-slate-900/50 rounded-xl p-4 max-h-96 overflow-y-auto">
            <table class="w-full text-sm">
              <thead>
                <tr class="text-left text-xs text-gray-400 border-b border-white/10">
                  <th class="pb-2">#</th>
                  <th class="pb-2">Student ID</th>
                  <th class="pb-2">Name</th>
                  <th class="pb-2 text-center">Status</th>
                  <th class="pb-2 text-center">Method</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5">
  `;
  
  // إضافة صفوف الطلاب
  let studentsHTML = '';
  
  if (report.students && report.students.length > 0) {
    // ترتيب الطلاب حسب رقم الطالب
    const sortedStudents = [...report.students].sort((a, b) => {
      const idA = parseInt((a.student_id || '').replace(/[^0-9]/g, '')) || 0;
      const idB = parseInt((b.student_id || '').replace(/[^0-9]/g, '')) || 0;
      return idA - idB;
    });
    
    sortedStudents.forEach((student, index) => {
      const statusColor = student.status === 'confirmed' ? 'text-green-400' : 
                         student.status === 'pending' ? 'text-yellow-400' : 'text-red-400';
      const statusIcon = student.status === 'confirmed' ? 'fa-check-circle' : 
                        student.status === 'pending' ? 'fa-clock' : 'fa-times-circle';
      const statusText = student.status === 'confirmed' ? 'Present' : 
                        student.status === 'pending' ? 'Pending' : 'Absent';
      
      studentsHTML += `
        <tr>
          <td class="py-2 text-xs text-gray-400">${index + 1}</td>
          <td class="py-2 font-mono text-xs font-bold text-sky-400">${student.student_id || 'N/A'}</td>
          <td class="py-2">${student.studentName || 'N/A'}</td>
          <td class="py-2 text-center ${statusColor}">
            <i class="fas ${statusIcon} mr-1"></i>
            ${statusText}
          </td>
          <td class="py-2 text-center text-xs">
            ${student.confirmedBy ? 
              `<span class="px-2 py-1 bg-slate-700 rounded-full">${student.confirmedBy}</span>` : 
              '-'
            }
          </td>
        </tr>
      `;
    });
  } else {
    studentsHTML += `
      <tr>
        <td colspan="5" class="py-8 text-center text-gray-400">
          <i class="fas fa-users-slash text-3xl mb-2"></i>
          <p>No student data available</p>
        </td>
      </tr>
    `;
  }
  
  // إكمال الـ HTML مع أزرار PDF في الأسفل
  const fullModalHTML = modalHTML + studentsHTML + `
              </tbody>
            </table>
          </div>
        </div>
        
        <div class="border-t border-white/10 pt-4 mt-4">
          <div class="flex flex-wrap gap-3 justify-end">
            <!-- زر تصدير PDF للتقريـر الحالي -->
            <button onclick="exportSingleReport('${report.sessionId}')" 
                    class="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm flex items-center gap-2">
              <i class="fas fa-file-pdf"></i>
              Export This Report (PDF)
            </button>
            
            <!-- زر تصدير PDF مع خيارات إضافية -->
            <button onclick="exportReportWithOptions('${report.sessionId}')" 
                    class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm flex items-center gap-2">
              <i class="fas fa-cog"></i>
              Export with Options
            </button>
            
            <button onclick="this.closest('.fixed').remove()" 
                    class="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', fullModalHTML);
}

// دالة لتصدير التقرير مع خيارات إضافية
function exportReportWithOptions(sessionId) {
  const reports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  const report = reports.find(r => r.sessionId === sessionId);
  
  if (!report) return;
  
  // إنشاء نافذة اختيار الخيارات
  const optionsHTML = `
    <div id="exportOptionsModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-[60]" onclick="this.remove()">
      <div class="bg-slate-800 rounded-2xl w-full max-w-md p-6 m-4" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold text-purple-400">Export Options</h3>
          <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-white text-2xl">&times;</button>
        </div>
        
        <div class="space-y-4 mb-6">
          <label class="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <input type="checkbox" id="includeHeader" checked class="w-4 h-4">
            <span>Include header with logo</span>
          </label>
          
          <label class="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <input type="checkbox" id="includeStats" checked class="w-4 h-4">
            <span>Include statistics summary</span>
          </label>
          
          <label class="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <input type="checkbox" id="includeStudentList" checked class="w-4 h-4">
            <span>Include student list</span>
          </label>
          
          <label class="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <input type="checkbox" id="landscapeMode" class="w-4 h-4">
            <span>Landscape mode (wider table)</span>
          </label>
        </div>
        
        <div class="flex gap-3">
          <button onclick="exportReportWithSelectedOptions('${report.sessionId}')" 
                  class="flex-1 bg-purple-600 hover:bg-purple-700 py-2 rounded-lg text-sm font-semibold">
            <i class="fas fa-file-pdf mr-2"></i> Export PDF
          </button>
          <button onclick="this.closest('.fixed').remove()" 
                  class="flex-1 bg-slate-700 hover:bg-slate-600 py-2 rounded-lg text-sm font-semibold">
            Cancel
          </button>
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', optionsHTML);
}

// دالة لتصدير التقرير بالخيارات المحددة
function exportReportWithSelectedOptions(sessionId) {
  const reports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  const report = reports.find(r => r.sessionId === sessionId);
  
  if (!report) return;
  
  const includeHeader = document.getElementById('includeHeader')?.checked ?? true;
  const includeStats = document.getElementById('includeStats')?.checked ?? true;
  const includeStudentList = document.getElementById('includeStudentList')?.checked ?? true;
  const landscapeMode = document.getElementById('landscapeMode')?.checked ?? false;
  
  // إغلاق نافذة الخيارات
  document.getElementById('exportOptionsModal')?.remove();
  
  // تصدير التقرير بالخيارات
  exportReportPDF(report, { includeHeader, includeStats, includeStudentList, landscapeMode });
}

// دالة محسنة لتصدير التقرير كـ PDF
function exportReportPDF(report, options = {}) {
  const {
    includeHeader = true,
    includeStats = true,
    includeStudentList = true,
    landscapeMode = false
  } = options;
  
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF(landscapeMode ? 'l' : 'p', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 10;
  
  let yPos = margin;
  
  // الهيدر
  if (includeHeader) {
    doc.setFillColor(14, 165, 233);
    doc.rect(0, 0, pageWidth, 30, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Attendance Report', margin, 18);
    
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth - margin, 18, { align: 'right' });
    
    yPos = 40;
  }
  
  // معلومات التقرير
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(`Subject: ${report.subjectName || 'N/A'}`, margin, yPos);
  yPos += 7;
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(`Date: ${report.date ? new Date(report.date).toLocaleDateString() : 'N/A'}`, margin, yPos);
  yPos += 6;
  doc.text(`Time: ${formatTime(report.startTime)} - ${formatTime(report.endTime)}`, margin, yPos);
  yPos += 6;
  doc.text(`Level: ${report.level || 'N/A'}`, margin, yPos);
  yPos += 6;
  doc.text(`Doctor: ${report.doctorName || currentDoctor?.name || 'N/A'}`, margin, yPos);
  yPos += 10;
  
  // الإحصائيات
  if (includeStats) {
    doc.setFillColor(240, 240, 240);
    doc.roundedRect(margin, yPos, pageWidth - 2 * margin, 30, 3, 3, 'F');
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Session Statistics', margin + 5, yPos + 8);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Present: ${report.present || 0}`, margin + 5, yPos + 16);
    doc.text(`Total: ${report.totalStudents || 0}`, margin + 50, yPos + 16);
    
    const rate = report.totalStudents > 0 ? Math.round((report.present / report.totalStudents) * 100) : 0;
    doc.text(`Rate: ${rate}%`, margin + 100, yPos + 16);
    
    yPos += 40;
  }
  
  // قائمة الطلاب
  if (includeStudentList && report.students && report.students.length > 0) {
    const tableData = report.students.map(s => [
      s.student_id || 'N/A',
      s.studentName || 'N/A',
      s.status === 'confirmed' ? 'Present' : (s.status === 'pending' ? 'Pending' : 'Absent'),
      s.confirmedBy || '-'
    ]);
    
    doc.autoTable({
      startY: yPos,
      head: [['Student ID', 'Name', 'Status', 'Method']],
      body: tableData,
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [14, 165, 233], textColor: 255 },
      margin: { left: margin, right: margin }
    });
  }
  
  // حفظ الملف
  const filename = `attendance_${report.subjectName || 'report'}_${report.date || Date.now()}.pdf`;
  doc.save(filename);
  
  showDoctorToast('Report exported successfully', 'success');
}

// دالة لتصدير تقرير واحد
function exportSingleReport(sessionId) {
  const reports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  const report = reports.find(r => r.sessionId === sessionId);
  
  if (!report) return;
  
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  doc.setFillColor(14, 165, 233);
  doc.rect(0, 0, doc.internal.pageSize.width, 30, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Attendance Report', 15, 18);
  
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, doc.internal.pageSize.width - 15, 18, { align: 'right' });
  
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.text(`Subject: ${report.subjectName || 'N/A'}`, 15, 45);
  doc.text(`Date: ${report.date}`, 15, 53);
  doc.text(`Time: ${formatTime(report.startTime)} - ${formatTime(report.endTime)}`, 15, 61);
  
  doc.text(`Present: ${report.present || 0} / ${report.totalStudents || 0}`, 15, 77);
  
  if (report.students && report.students.length > 0) {
    const tableData = report.students.map(s => [
      s.student_id,
      s.studentName,
      s.status === 'confirmed' ? 'Present' : (s.status === 'pending' ? 'Pending' : 'Absent'),
      s.confirmedBy || '-'
    ]);
    
    doc.autoTable({
      startY: 85,
      head: [['Student ID', 'Name', 'Status', 'Method']],
      body: tableData,
      theme: 'grid',
      styles: { fontSize: 8 },
      headStyles: { fillColor: [14, 165, 233] }
    });
  }
  
  doc.save(`attendance_${report.date}_${report.subjectName}.pdf`);
  showDoctorToast('Report exported successfully', 'success');
}


// ============================================
// دالة جديدة لعرض تفاصيل الحضور
// ============================================
// تحديث دالة showAttendanceDetails لعرض تفاصيل أكثر
function showAttendanceDetails(lectureId) {
  const reports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  const lectureReports = reports.filter(r => r.lectureId === lectureId);
  
  if (lectureReports.length === 0) {
    showDoctorToast('No details available', 'warning');
    return;
  }
  
  // Get lecture info
  const lecture = doctorLectures.find(l => l.id === lectureId);
  if (!lecture) return;
  
  // Get all students for this lecture
  const subjectStudents = students.filter(s => 
    s.level === lecture.level && 
    s.department === lecture.department
  );
  
  // Create attendance summary for each student
  const studentSummary = {};
  subjectStudents.forEach(s => {
    studentSummary[s.student_id] = {
      id: s.id,
      name: s.name,
      student_id: s.student_id,
      present: 0,
      sessions: []
    };
  });
  
  lectureReports.forEach(report => {
    if (report.students) {
      report.students.forEach(student => {
        if (student.status === 'confirmed' && studentSummary[student.student_id]) {
          studentSummary[student.student_id].present++;
          studentSummary[student.student_id].sessions.push({
            date: report.date,
            time: report.startTime?.split('T')[1]?.substring(0, 5) || 'N/A',
            method: student.confirmedBy || 'face'
          });
        }
      });
    }
  });
  
  // Sort students by student_id
  const sortedStudents = Object.values(studentSummary).sort((a, b) => {
    const numA = parseInt(a.student_id.replace(/[^0-9]/g, '')) || 0;
    const numB = parseInt(b.student_id.replace(/[^0-9]/g, '')) || 0;
    return numA - numB;
  });
  
  // Build details HTML
  let detailsHTML = `
    <div class="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onclick="this.remove()">
      <div class="bg-slate-800 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto p-6 m-4" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center mb-6 sticky top-0 bg-slate-800 pb-4 border-b border-white/10">
          <div>
            <h2 class="text-2xl font-bold text-sky-400">${lecture.subject_name}</h2>
            <p class="text-sm text-gray-400 mt-1">Level ${lecture.level} • ${lecture.department}</p>
          </div>
          <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-white text-2xl">&times;</button>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div class="bg-slate-900/50 p-4 rounded-xl">
            <p class="text-sm text-gray-400">Total Students</p>
            <p class="text-2xl font-bold">${subjectStudents.length}</p>
          </div>
          <div class="bg-slate-900/50 p-4 rounded-xl">
            <p class="text-sm text-gray-400">Sessions</p>
            <p class="text-2xl font-bold">${lectureReports.length}</p>
          </div>
          <div class="bg-slate-900/50 p-4 rounded-xl">
            <p class="text-sm text-gray-400">Total Attendances</p>
            <p class="text-2xl font-bold">${lectureReports.reduce((sum, r) => sum + (r.present || 0), 0)}</p>
          </div>
          <div class="bg-slate-900/50 p-4 rounded-xl">
            <p class="text-sm text-gray-400">Average Rate</p>
            <p class="text-2xl font-bold text-green-400">
              ${subjectStudents.length > 0 ? Math.round((lectureReports.reduce((sum, r) => sum + (r.present || 0), 0) / (subjectStudents.length * lectureReports.length)) * 100) : 0}%
            </p>
          </div>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gradient-to-r from-sky-600 to-blue-600">
                <th class="p-3 text-left text-sm">#</th>
                <th class="p-3 text-left text-sm">Student ID</th>
                <th class="p-3 text-left text-sm">Student Name</th>
                <th class="p-3 text-center text-sm">Present</th>
                <th class="p-3 text-center text-sm">Rate</th>
                <th class="p-3 text-center text-sm">Last Session</th>
                <th class="p-3 text-center text-sm">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/10">
  `;
  
  sortedStudents.forEach((student, index) => {
    const rate = lectureReports.length > 0 ? 
      Math.round((student.present / lectureReports.length) * 100) : 0;
    
    const lastSession = student.sessions.length > 0 ? 
      student.sessions.sort((a, b) => new Date(b.date) - new Date(a.date))[0] : null;
    
    detailsHTML += `
      <tr class="hover:bg-white/5 transition-colors">
        <td class="p-3 font-mono text-sm">${index + 1}</td>
        <td class="p-3 font-mono text-sm font-bold text-sky-400">${student.student_id}</td>
        <td class="p-3 font-medium">${student.name}</td>
        <td class="p-3 text-center font-bold ${student.present > 0 ? 'text-green-400' : 'text-red-400'}">
          ${student.present}/${lectureReports.length}
        </td>
        <td class="p-3 text-center">
          <div class="flex items-center gap-2">
            <div class="w-16 bg-slate-700 rounded-full h-2">
              <div class="${rate >= 75 ? 'bg-green-400' : rate >= 50 ? 'bg-yellow-400' : 'bg-red-400'} h-2 rounded-full" 
                   style="width: ${rate}%"></div>
            </div>
            <span class="text-xs ${rate >= 75 ? 'text-green-400' : rate >= 50 ? 'text-yellow-400' : 'text-red-400'}">
              ${rate}%
            </span>
          </div>
        </td>
        <td class="p-3 text-center text-sm">
          ${lastSession ? `
            <span class="text-xs text-gray-400">
              ${lastSession.date}<br>
              ${lastSession.time}
            </span>
          ` : '-'}
        </td>
        <td class="p-3 text-center">
          <button onclick="exportStudentAttendance('${student.student_id}', ${lectureId})" 
                  class="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded-lg text-xs transition-colors">
            <i class="fas fa-download mr-1"></i> Export
          </button>
        </td>
      </tr>
    `;
  });
  
  detailsHTML += `</tbody></table></div>`;
  
  // Add session summary
  detailsHTML += `
    <div class="mt-8 border-t border-white/10 pt-6">
      <h3 class="text-lg font-bold mb-4 text-sky-400">Session Details</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  `;
  
  lectureReports.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(report => {
    const sessionRate = report.totalStudents > 0 ? 
      Math.round((report.present / report.totalStudents) * 100) : 0;
    
    detailsHTML += `
      <div class="bg-slate-900/50 p-4 rounded-xl">
        <div class="flex justify-between items-start">
          <div>
            <p class="text-sm font-semibold">${report.date}</p>
            <p class="text-xs text-gray-400 mt-1">${report.startTime?.split('T')[1]?.substring(0, 5) || 'N/A'} - ${report.endTime?.split('T')[1]?.substring(0, 5) || 'N/A'}</p>
          </div>
          <span class="px-2 py-1 ${sessionRate > 75 ? 'bg-green-600/20 text-green-400' : sessionRate > 50 ? 'bg-yellow-600/20 text-yellow-400' : 'bg-red-600/20 text-red-400'} rounded-full text-xs">
            ${sessionRate}%
          </span>
        </div>
        <div class="mt-3 grid grid-cols-2 gap-2 text-center">
          <div>
            <p class="text-lg font-bold text-green-400">${report.present || 0}</p>
            <p class="text-xs text-gray-400">Present</p>
          </div>
          <div>
            <p class="text-lg font-bold text-yellow-400">${report.pending || 0}</p>
            <p class="text-xs text-gray-400">Pending</p>
          </div>
        </div>
      </div>
    `;
  });
  
  detailsHTML += `</div></div></div></div>`;
  
  document.body.insertAdjacentHTML('beforeend', detailsHTML);
}
// دالة لتصدير تقرير طالب معين
function exportStudentAttendance(studentId, lectureId) {
  const reports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  const lecture = doctorLectures.find(l => l.id === lectureId);
  const student = students.find(s => s.student_id === studentId);
  
  if (!lecture || !student) return;
  
  const studentReports = reports
    .filter(r => r.lectureId === lectureId && r.students)
    .map(r => {
      const studentRecord = r.students.find(s => s.student_id === studentId);
      return {
        date: r.date,
        status: studentRecord?.status || 'absent',
        method: studentRecord?.confirmedBy || 'none',
        time: r.startTime?.split('T')[1]?.substring(0, 5) || 'N/A'
      };
    })
    .filter(r => r.status === 'confirmed');
  
  const presentCount = studentReports.length;
  const totalSessions = reports.filter(r => r.lectureId === lectureId).length;
  const rate = totalSessions > 0 ? Math.round((presentCount / totalSessions) * 100) : 0;
  
  // Create PDF
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  doc.setFillColor(14, 165, 233);
  doc.rect(0, 0, doc.internal.pageSize.width, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Student Attendance Report', 15, 25);
  
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.text(`Student: ${student.name}`, 15, 55);
  doc.text(`Student ID: ${student.student_id}`, 15, 63);
  doc.text(`Subject: ${lecture.subject_name}`, 15, 71);
  doc.text(`Level ${lecture.level} • ${lecture.department}`, 15, 79);
  
  doc.text(`Present: ${presentCount} / ${totalSessions}`, 15, 95);
  doc.text(`Attendance Rate: ${rate}%`, 15, 103);
  
  if (studentReports.length > 0) {
    let yPos = 120;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Attendance Dates:', 15, yPos);
    yPos += 8;
    
    doc.setFont('helvetica', 'normal');
    studentReports.forEach(report => {
      doc.text(`• ${report.date} at ${report.time} (${report.method})`, 20, yPos);
      yPos += 6;
    });
  }
  
  doc.save(`attendance_${student.student_id}_${lecture.subject_name}.pdf`);
}

// ============================================
// دوال تحميل وعرض التقارير المحفوظة
// ============================================

// تحميل التقارير من السيرفر
async function loadAttendanceReports() {
  if (!currentDoctor) return;
  
  try {
    const token = localStorage.getItem('doctorToken');
    
    // محاولة التحميل من السيرفر
    const response = await fetch(`/api/attendance-reports/doctor/${currentDoctor.id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    // بعد تحميل التقارير من السيرفر أو localStorage
if (response.ok) {
  const serverReports = await response.json();
  console.log(`✅ Loaded ${serverReports.length} reports from server`);
  
  // إضافة المستوى لكل تقرير إذا لم يكن موجوداً
  const enrichedReports = serverReports.map(report => {
    if (!report.level && report.lectureId) {
      // البحث عن المحاضرة للحصول على المستوى
      const lecture = doctorLectures.find(l => l.id === report.lectureId);
      if (lecture) {
        report.level = lecture.level;
      }
    }
    return report;
  });
  
  // دمج مع التقارير المحلية
  const localReports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  const allReports = [...enrichedReports, ...localReports];
  
  // إزالة التكرار بناءً على sessionId
  const uniqueReports = [];
  const seen = new Set();
  
  allReports.forEach(report => {
    if (!seen.has(report.sessionId)) {
      seen.add(report.sessionId);
      uniqueReports.push(report);
    }
  });
  
  // حفظ في localStorage للاستخدام
  localStorage.setItem(`attendance_reports_${currentDoctor.id}`, JSON.stringify(uniqueReports));
  
  return uniqueReports;
} else {
      // استخدام التقارير المحلية فقط
      const localReports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
      console.log(`📁 Using local reports: ${localReports.length}`);
      return localReports;
    }
  } catch (error) {
    console.error('Error loading reports:', error);
    // Fallback to local
    return JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  }
}

// ============================================
// UPDATED LECTURE ACTIVATION - مع التأكد من وجود التوكن
// ============================================
function openActivateModal(lectureId) {
  const lecture = doctorLectures.find(l => l.id === lectureId);
  if (!lecture) {
    showDoctorToast('Lecture not found', 'error');
    return;
  }

  // التحقق من وجود التوكن قبل أي شيء
  const token = localStorage.getItem('doctorToken');
  if (!token) {
    showDoctorToast('❌ You are not logged in. Please login again.', 'error');
    // توجيه المستخدم إلى شاشة تسجيل الدخول
    document.getElementById('doctorDashboard').classList.add('hidden');
    document.getElementById('doctorLoginScreen').classList.remove('hidden');
    return;
  }

  const subjectStudents = students.filter(s => 
    s.level === lecture.level && 
    s.department === lecture.department
  );

  if (subjectStudents.length === 0) {
    showDoctorToast('No students found for this subject', 'warning');
    return;
  }

  showDoctorConfirmationModal({
    title: 'Start Live Session',
    message: `Start face recognition attendance for ${lecture.subject_name}?<br><br>
              <span class="text-sm text-gray-400">Level ${lecture.level} • ${lecture.department}<br>
              ${subjectStudents.length} students enrolled</span>
              <br><br>
              <span class="text-sm text-yellow-400">
                <i class="fas fa-info-circle mr-1"></i>
                Camera will open on the HOST machine (${window.location.hostname})
              </span>`,
    icon: 'fa-video',
    iconColor: 'text-sky-400',
    requireComment: false,
    confirmText: 'Start Session',
    cancelText: 'Cancel',
    onConfirm: async () => {
      const sessionId = `LEC-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
      
      // إظهار رسالة "جاري التفعيل"
      showDoctorToast('🔄 Requesting camera on host device...', 'info');

      try {
        // إرسال طلب إلى السيرفر لفتح الكاميرا على جهاز الهوست
        const response = await fetch('/api/camera/request', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            sessionId: sessionId,
            lectureId: lecture.id,
            doctorName: currentDoctor.name
          })
        });

        const data = await response.json();

        if (response.ok && data.success) {
          showDoctorToast('✅ Camera is opening on the host machine.', 'success');

          // تسجيل الجلسة محلياً
          activeSessions.push({
            id: activeSessions.length + 1,
            session_id: sessionId,
            lecture_id: lecture.id,
            date: new Date().toISOString().split('T')[0],
            start_time: new Date().toLocaleTimeString(),
            subject_name: lecture.subject_name,
            level: lecture.level,
            department: lecture.department,
            attendees: 0
          });

          saveSessionsToStorage();
          renderWeeklySchedule();
          renderActiveSessions();
          document.getElementById('activeSessions').textContent = activeSessions.length;

        } else {
          showDoctorToast(`❌ Failed: ${data.error || 'Could not reach host device'}`, 'error');
        }
      } catch (error) {
        console.error('Error requesting camera:', error);
        showDoctorToast('❌ Network error while requesting camera.', 'error');
      }
    }
  });
}


    function startLectureSession() {
      if (!currentSession) return;
      
      activeSessions.push({
        id: activeSessions.length + 1,
        session_id: currentSession.sessionId,
        lecture_id: currentSession.lecture_id,
        date: currentSession.date,
        start_time: new Date().toLocaleTimeString(),
        attendees: 0
      });
      
      saveSessionsToStorage();
      closeActivateModal();
      showToast('Lecture activated successfully', 'success');
      
      renderWeeklySchedule();
      renderActiveSessions();
      document.getElementById('activeSessions').textContent = activeSessions.length;
    }

// ============================================
// END SESSION - نسخة مع الحفاظ على "confirmed"
// ============================================
function openEndModal(lectureId) {
  const lecture = doctorLectures.find(l => l.id === lectureId);
  if (!lecture) return;
  
  // البحث عن الجلسة النشطة
  const session = activeSessions.find(s => s.lecture_id === lectureId);
  
  // جلب بيانات الحضور
  let pendingList = [];
  let confirmedCount = 0;
  let total = 0;
  let attendanceData = { records: [], pending: [] };
  
  if (session) {
    try {
      const stored = localStorage.getItem(`attendance_${session.session_id}`);
      if (stored) {
        attendanceData = JSON.parse(stored);
        confirmedCount = attendanceData.records ? attendanceData.records.filter(r => r.confirmed).length : 0;
        total = attendanceData.records ? attendanceData.records.length : 0;
        pendingList = attendanceData.pending || [];
      }
    } catch (e) {
      console.error('Error reading attendance:', e);
    }
  }
  
  let message = `End session for ${lecture.subject_name}?<br><br>`;
  message += `<span class="text-sm">Confirmed: <strong class="text-green-400">${confirmedCount}</strong> / ${total || '?'} students</span><br>`;
  
  if (pendingList.length > 0) {
    message += `<span class="text-sm text-yellow-400 mt-2"><strong>⚠️ ${pendingList.length} pending students:</strong><br>`;
    pendingList.slice(0, 5).forEach(p => {
      message += `• ${p.studentName}<br>`;
    });
    if (pendingList.length > 5) {
      message += `• and ${pendingList.length - 5} more...<br>`;
    }
    message += `</span>`;
    message += `<span class="text-sm text-gray-400 mt-3 block">These students will be marked as absent when ending.</span>`;
  }
  
  showDoctorConfirmationModal({
    title: 'End Session',
    message: message,
    icon: 'fa-stop-circle',
    iconColor: 'text-red-400',
    requireComment: false,
    confirmText: 'End Session',
    cancelText: 'Cancel',
    onConfirm: async () => {
      try {
        // جلب جميع طلاب المادة
        const subjectStudents = students.filter(s => 
          s.level === lecture.level && 
          s.department === lecture.department
        );
        
        // إنشاء خريطة للطلاب المسجلين
        const attendanceMap = new Map();
        if (attendanceData.records) {
          attendanceData.records.forEach(r => {
            attendanceMap.set(r.studentId, r);
          });
        }
        
        // إنشاء قائمة pending
        const pendingSet = new Set();
        if (attendanceData.pending) {
          attendanceData.pending.forEach(p => {
            pendingSet.add(p.studentId);
          });
        }
        
        // حساب عدد المؤكدين (confirmed)
        let totalConfirmed = 0;
        
        // إنشاء قائمة الطلاب للتقرير - باستخدام for...of بدلاً من map
        const studentsList = [];
        
        for (const student of subjectStudents) {
          const record = attendanceMap.get(student.id);
          const isPending = pendingSet.has(student.id);
          const isConfirmed = record?.confirmed || false;
          
          if (isConfirmed) totalConfirmed++;
          
          studentsList.push({
            studentId: student.id,
            studentName: student.name,
            student_id: student.student_id,
            status: isConfirmed ? 'confirmed' : (isPending ? 'pending' : 'absent'),
            confirmedBy: record?.confirmedByQR ? 'QR Code' : (record?.confirmed ? 'Face Recognition' : null),
            confirmedAt: record?.confirmedAt || null,
            detectedAt: record?.detectedAt || null
          });
        }
        
        // إنشاء التقرير النهائي بعد تجهيز كل البيانات
        const finalReport = {
          sessionId: session?.session_id || `LEC-${Date.now()}`,
          lectureId: lecture.id,
          subjectName: lecture.subject_name,
          subjectCode: lecture.subject_code || 'N/A',
          doctorId: currentDoctor.id,
          doctorName: currentDoctor.name,
          level: lecture.level,
          department: lecture.department,
          date: new Date().toISOString().split('T')[0],
          startTime: session?.start_time || new Date().toLocaleTimeString(),
          endTime: new Date().toLocaleTimeString(),
          totalStudents: subjectStudents.length,
          confirmed: totalConfirmed,  // confirmed وليس present
          pending: pendingList.length,
          absent: subjectStudents.length - totalConfirmed - pendingList.length,
          students: studentsList
        };
        
        console.log('📊 Final report summary:', {
          total: finalReport.totalStudents,
          confirmed: finalReport.confirmed,
          pending: finalReport.pending,
          absent: finalReport.absent
        });
        
        // حفظ التقرير في localStorage أولاً
        const reports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
        reports.push(finalReport);
        localStorage.setItem(`attendance_reports_${currentDoctor.id}`, JSON.stringify(reports));
        
        // محاولة حفظ في السيرفر
        const token = localStorage.getItem('doctorToken');
        
        if (session) {
          // إنهاء الجلسة في السيرفر
          try {
            await fetch(`/api/active-sessions/${session.session_id}`, {
              method: 'DELETE',
              headers: {
                'Authorization': `Bearer ${token}`
              }
            });
          } catch (err) {
            console.error('Error ending session on server:', err);
          }
          
          // حفظ تقرير الحضور
          try {
            const reportResponse = await fetch('/api/attendance-reports', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify(finalReport)
            });
            
            if (reportResponse.ok) {
              const result = await reportResponse.json();
              console.log('✅ Report saved to server:', result);
            }
          } catch (err) {
            console.error('Error saving report to server:', err);
          }
          
          // حذف بيانات الجلسة
          localStorage.removeItem(`attendance_${session.session_id}`);
        }
        
        // إزالة من الجلسات النشطة
        activeSessions = activeSessions.filter(s => s.lecture_id !== lectureId);
        saveSessionsToStorage();
        
        // محاولة إغلاق نوافذ الكاميرا
        try {
          if (window.opener && !window.opener.closed) {
            window.opener.postMessage('close-camera', '*');
          }
        } catch (e) {
          console.log('No opener window to close');
        }
        
        showDoctorToast(`✅ Session ended. Report saved with ${totalConfirmed} confirmed, ${finalReport.absent} absent`, 'success');
        
        // تحديث الواجهة
        renderWeeklySchedule();
        renderActiveSessions();
        document.getElementById('activeSessions').textContent = activeSessions.length;
        
        // تحديث التقارير إذا كان القسم مفتوحاً
        if (!document.getElementById('reportsSection').classList.contains('hidden')) {
          filterReports();
        }
        
      } catch (error) {
        console.error('Error ending session:', error);
        showDoctorToast('❌ Error ending session: ' + error.message, 'error');
      }
    }
  });
}

// ============================================
// دالة جديدة لحفظ الحضور النهائي
// ============================================
function saveFinalAttendance(session, lecture, comment) {
  try {
    const stored = localStorage.getItem(`attendance_${session.session_id}`);
    if (!stored) return;
    
    const data = JSON.parse(stored);
    
    // Convert to attendance records format
    const finalRecords = data.records
      .filter(r => r.confirmed)
      .map(r => ({
        session_id: session.session_id,
        lecture_id: lecture.id,
        subject_name: lecture.subject_name,
        student_id: r.student_id,
        student_name: r.studentName,
        level: lecture.level,
        department: lecture.department,
        status: 'confirmed',
        confirmed_by: r.confirmedByQR ? 'qr' : 'face',
        confirmed_at: r.confirmedAt,
        date: new Date().toISOString().split('T')[0],
        comment: comment || null
      }));
    
    // Save to main attendance records
    if (finalRecords.length > 0) {
      // Send to server
      finalRecords.forEach(record => {
        fetch('/api/attendance', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('doctorToken')}`
          },
          body: JSON.stringify(record)
        }).catch(err => console.error('Error saving attendance:', err));
      });
      
      // Save to localStorage reports
      const reports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
      reports.push({
        session_id: session.session_id,
        lecture_id: lecture.id,
        subject_name: lecture.subject_name,
        date: new Date().toISOString().split('T')[0],
        confirmed: finalRecords.length,
        total: data.records.length,
        records: finalRecords
      });
      localStorage.setItem(`attendance_reports_${currentDoctor.id}`, JSON.stringify(reports));
    }
    
    // Clear session data
    localStorage.removeItem(`attendance_${session.session_id}`);
    
    // Try to close camera window
    if (window.opener && !window.opener.closed) {
      try {
        window.opener.postMessage('close-camera', '*');
      } catch (e) {}
    }
    
  } catch (error) {
    console.error('Error saving final attendance:', error);
  }
}

// ============================================
// REFRESH DASHBOARD (called from camera window)
// ============================================
window.refreshDoctorDashboard = function() {
  loadSessionsFromStorage();
  renderActiveSessions();
  renderWeeklySchedule();
  document.getElementById('activeSessions').textContent = activeSessions.length;
};


    function confirmEndLecture() {
      const modal = document.getElementById('endLectureModal');
      const lectureId = parseInt(modal.dataset.lectureId);
      
      activeSessions = activeSessions.filter(s => s.lecture_id !== lectureId);
      saveSessionsToStorage();
      
      closeEndModal();
      showToast('Session ended', 'success');
      
      renderWeeklySchedule();
      renderActiveSessions();
      document.getElementById('activeSessions').textContent = activeSessions.length;
    }

    function showSessionQR(sessionId) {
      const session = activeSessions.find(s => s.id === sessionId);
      if (session) openActivateModal(session.lecture_id);
    }

    function closeActivateModal() {
      document.getElementById('activateLectureModal').classList.add('hidden');
      currentSession = null;
    }

    function closeEndModal() {
      document.getElementById('endLectureModal').classList.add('hidden');
    }

    function startTimer() {
      let minutes = 60;
      let seconds = 0;
      const timer = document.getElementById('sessionTimer');
      
      const interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            clearInterval(interval);
            timer.textContent = 'Expired';
            return;
          }
          minutes--;
          seconds = 59;
        } else {
          seconds--;
        }
        timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      }, 1000);
    }

// ============================================
// EXPORT ATTENDANCE REPORTS (TABLE VIEW)
// ============================================
async function exportAttendanceReport() {
  const reports = await loadAttendanceReports();
  
  // الحصول على قيم الفلاتر الحالية
  const subjectId = document.getElementById('reportSubjectFilter')?.value;
  const level = document.getElementById('reportLevelFilter')?.value;
  const date = document.getElementById('reportDateFilter')?.value;
  
  // تطبيق نفس الفلاتر المستخدمة في العرض
  let filtered = [...reports];
  
  if (subjectId) {
    filtered = filtered.filter(r => r.lectureId == subjectId);
  }
  
  if (level) {
    filtered = filtered.filter(r => r.level == level);
  }
  
  if (date) {
    filtered = filtered.filter(r => r.date === date);
  }
  
  // ترتيب التقارير من الأحدث إلى الأقدم (مثل العرض)
  const sortedReports = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  if (sortedReports.length === 0) {
    showDoctorToast('No data to export', 'warning');
    return;
  }

  showDoctorToast(`Generating PDF with ${sortedReports.length} reports...`, 'info');
  
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('l', 'mm', 'a4'); // Landscape mode لعرض أفضل
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 10;
    
    let currentPage = 1;
    let dataIndex = 0;
    const recordsPerPage = 20; // عدد التقارير في كل صفحة
    const totalPages = Math.ceil(sortedReports.length / recordsPerPage);
    
    while (dataIndex < sortedReports.length) {
      if (currentPage > 1) {
        doc.addPage();
      }
      
      // HEADER الموحد للصفحة
      doc.setFillColor(14, 165, 233);
      doc.rect(0, 0, pageWidth, 35, 'F');
      
      // محاولة إضافة اللوجو
      try {
        doc.addImage('logo.png', 'PNG', margin, 5, 25, 25);
      } catch (e) {
        doc.setFillColor(255, 255, 255);
        doc.circle(margin + 12.5, 5 + 12.5, 12, 'F');
        doc.setTextColor(14, 165, 233);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('T', margin + 9, 5 + 18);
      }
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('TRAXA DOCTOR MANAGEMENT', margin + 30, 15);
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text('Attendance Reports Summary', margin + 30, 22);
      
      // معلومات الصفحة
      const startRecord = dataIndex + 1;
      const endRecord = Math.min(dataIndex + recordsPerPage, sortedReports.length);
      doc.setFontSize(8);
      doc.text(`Page ${currentPage} of ${totalPages} | Reports ${startRecord} to ${endRecord} of ${sortedReports.length}`, 
               margin + 30, 28);
      
      // معلومات الفلاتر
      doc.setTextColor(200, 200, 255);
      doc.setFontSize(7);
      
      let filterText = '';
      if (subjectId) {
        const subject = doctorSubjects.find(s => s.id == subjectId);
        filterText += `Subject: ${subject?.name || subjectId} | `;
      }
      if (level) filterText += `Level: ${level} | `;
      if (date) filterText += `Date: ${date} | `;
      
      if (filterText) {
        doc.text(`Filters: ${filterText}`, margin + 30, 33);
      }
      
      doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth - margin, 28, { align: 'right' });
      
      doc.setDrawColor(255, 255, 255, 100);
      doc.setLineWidth(0.3);
      doc.line(margin, 35, pageWidth - margin, 35);
      
      // تجهيز بيانات الجدول للصفحة الحالية
      const pageReports = sortedReports.slice(dataIndex, dataIndex + recordsPerPage);
      
      const tableData = pageReports.map(report => {
        const attendanceRate = report.totalStudents > 0 
          ? Math.round((report.present / report.totalStudents) * 100) 
          : 0;
        
        return [
          report.date || 'N/A',
          report.subjectName || 'N/A',
          `Level ${report.level || 'N/A'}`,
          `${formatTime(report.startTime)} - ${formatTime(report.endTime)}`,
          report.present?.toString() || '0',
          report.totalStudents?.toString() || '0',
          `${attendanceRate}%`
        ];
      });
      
      // إنشاء الجدول
      doc.autoTable({
        startY: 45,
        head: [['Date', 'Subject', 'Level', 'Time', 'Present', 'Total', 'Rate']],
        body: tableData,
        theme: 'grid',
        styles: { 
          fontSize: 8, 
          cellPadding: 2,
          halign: 'center',
          valign: 'middle'
        },
        headStyles: { 
          fillColor: [14, 165, 233], 
          textColor: 255,
          fontStyle: 'bold',
          fontSize: 9
        },
        columnStyles: {
          0: { cellWidth: 25 }, // Date
          1: { cellWidth: 45, halign: 'left' }, // Subject
          2: { cellWidth: 20 }, // Level
          3: { cellWidth: 35 }, // Time
          4: { cellWidth: 20 }, // Present
          5: { cellWidth: 20 }, // Total
          6: { cellWidth: 20 }, // Rate
        },
        alternateRowStyles: { fillColor: [245, 245, 250] },
        margin: { left: margin, right: margin },
        didDrawPage: function(data) {
          // تذييل الصفحة
          doc.setFontSize(7);
          doc.setTextColor(128, 128, 128);
          doc.text(`Page ${currentPage} of ${totalPages}`, margin, pageHeight - 10);
          doc.text(`© ${new Date().getFullYear()} TRAXA System Management`, pageWidth / 2, pageHeight - 10, { align: 'center' });
          doc.text(new Date().toLocaleDateString(), pageWidth - margin, pageHeight - 10, { align: 'right' });
        }
      });
      
      dataIndex += recordsPerPage;
      currentPage++;
    }
    
    // إضافة صفحة ملخص في النهاية
    doc.addPage();
    
    // Header صفحة الملخص
    doc.setFillColor(14, 165, 233);
    doc.rect(0, 0, pageWidth, 35, 'F');
    
    try {
      doc.addImage('logo.png', 'PNG', margin, 5, 25, 25);
    } catch (e) {
      doc.setFillColor(255, 255, 255);
      doc.circle(margin + 12.5, 5 + 12.5, 12, 'F');
      doc.setTextColor(14, 165, 233);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('T', margin + 9, 5 + 18);
    }
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('TRAXA DOCTOR MANAGEMENT', margin + 30, 15);
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Attendance Reports - Summary', margin + 30, 22);
    
    doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth - margin, 28, { align: 'right' });
    
    doc.setDrawColor(255, 255, 255, 100);
    doc.setLineWidth(0.3);
    doc.line(margin, 35, pageWidth - margin, 35);
    
    // محتوى الملخص
    let yPos = 50;
    
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(14, 165, 233);
    doc.text('Summary Report', pageWidth / 2, yPos, { align: 'center' });
    
    yPos += 15;
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.text(`Total Reports: ${sortedReports.length}`, margin, yPos);
    yPos += 8;
    
    const totalPresent = sortedReports.reduce((sum, r) => sum + (r.present || 0), 0);
    const totalStudents = sortedReports.reduce((sum, r) => sum + (r.totalStudents || 0), 0);
    const overallRate = totalStudents > 0 ? Math.round((totalPresent / totalStudents) * 100) : 0;
    
    doc.text(`Total Present: ${totalPresent}`, margin, yPos);
    yPos += 8;
    doc.text(`Total Students: ${totalStudents}`, margin, yPos);
    yPos += 8;
    doc.text(`Overall Attendance Rate: ${overallRate}%`, margin, yPos);
    yPos += 15;
    
    // معلومات الفلاتر
    if (subjectId || level || date) {
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(14, 165, 233);
      doc.text('Applied Filters:', margin, yPos);
      yPos += 8;
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(60, 60, 60);
      
      if (subjectId) {
        const subject = doctorSubjects.find(s => s.id == subjectId);
        doc.text(`• Subject: ${subject?.name || subjectId}`, margin + 5, yPos);
        yPos += 6;
      }
      if (level) {
        doc.text(`• Level: ${level}`, margin + 5, yPos);
        yPos += 6;
      }
      if (date) {
        doc.text(`• Date: ${date}`, margin + 5, yPos);
        yPos += 6;
      }
    }
    
    // توزيع التقارير حسب الشهر
    yPos += 10;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(14, 165, 233);
    doc.text('Reports by Month:', margin, yPos);
    yPos += 8;
    
    const monthStats = {};
    sortedReports.forEach(report => {
      if (report.date) {
        const month = report.date.substring(0, 7); // YYYY-MM
        monthStats[month] = (monthStats[month] || 0) + 1;
      }
    });
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    Object.keys(monthStats).sort().reverse().forEach(month => {
      const [year, monthNum] = month.split('-');
      const monthName = new Date(year, monthNum - 1, 1).toLocaleString('default', { month: 'long' });
      doc.text(`• ${monthName} ${year}: ${monthStats[month]} reports`, margin + 5, yPos);
      yPos += 5;
    });
    
    // توقيع
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text(`Report generated by: Dr. ${currentDoctor?.name || 'N/A'}`, margin, pageHeight - 20);
    doc.text(`Generated on: ${new Date().toLocaleString('en-GB')}`, margin, pageHeight - 14);
    
    doc.setFontSize(7);
    doc.setTextColor(120);
    doc.text(`© ${new Date().getFullYear()} TRAXA System Management - Summary Page`, pageWidth / 2, pageHeight - 6, { align: 'center' });
    
    // حفظ الملف
    const timestamp = new Date().toISOString().split('T')[0];
    let filename = `attendance_reports_${timestamp}`;
    
    if (subjectId) {
      const subject = doctorSubjects.find(s => s.id == subjectId);
      filename += `_${subject?.code || subjectId}`;
    }
    if (level) filename += `_L${level}`;
    if (date) filename += `_${date}`;
    
    filename += `.pdf`;
    
    doc.save(filename);
    
    showDoctorToast(`✅ Exported ${sortedReports.length} reports successfully`, 'success');
    
  } catch (error) {
    console.error('Error exporting PDF:', error);
    showDoctorToast('❌ Error generating PDF: ' + error.message, 'error');
  }
}

    // ============================================
    // UTILITIES
    // ============================================
    function getTodayDayName() {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      return days[new Date().getDay()];
    }

    function updateDateTime() {
      const now = new Date();
      const formatted = now.toLocaleString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      document.getElementById('currentDateTime').textContent = formatted;
    }

// ============================================
// TOAST NOTIFICATION - استخدام النظام الموحد
// ============================================
function showToast(message, type = 'success') {
  // استخدام النظام الجديد إذا كان متاحاً
  if (typeof showDoctorToast === 'function') {
    showDoctorToast(message, type);
  } else {
    // fallback إلى النظام القديم
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toastMessage');
    const icon = document.getElementById('toastIcon');

    if (!toast || !msg || !icon) {
      console.error('Toast elements not found');
      alert(message);
      return;
    }

    msg.innerHTML = message;

    if (type === 'success') icon.className = 'fas fa-check-circle text-green-400 text-2xl';
    else if (type === 'error') icon.className = 'fas fa-exclamation-circle text-red-400 text-2xl';
    else icon.className = 'fas fa-info-circle text-blue-400 text-2xl';

    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 5000);
  }
}

        // ============================================
    // تحديث دالة setupFilters لإضافة فلتر الترم
    // ============================================
    function setupFilters() {
      const subjectSearch = document.getElementById('subjectSearch');
      if (subjectSearch) subjectSearch.addEventListener('input', filterSubjects);
      
      const subjectLevelFilter = document.getElementById('subjectLevelFilter');
      if (subjectLevelFilter) subjectLevelFilter.addEventListener('change', filterSubjects);
      
      // فلتر الترم للمواد
      const subjectSemesterFilter = document.getElementById('subjectSemesterFilter');
      if (subjectSemesterFilter) subjectSemesterFilter.addEventListener('change', filterSubjects);
      
      // فلتر الترم للمحاضرات
      const lectureSemesterFilter = document.getElementById('lectureSemesterFilter');
      if (lectureSemesterFilter) lectureSemesterFilter.addEventListener('change', renderWeeklySchedule);
      
      const reportSubject = document.getElementById('reportSubjectFilter');
      const reportLevel = document.getElementById('reportLevelFilter');
      const reportDate = document.getElementById('reportDateFilter');
      
      if (reportSubject) reportSubject.addEventListener('change', filterReports);
      if (reportLevel) reportLevel.addEventListener('change', filterReports);
      if (reportDate) reportDate.addEventListener('change', filterReports);
    }

    // ============================================
    // تحديث دالة filterSubjects لدعم فلتر الترم
    // ============================================
    function filterSubjects() {
      const search = document.getElementById('subjectSearch')?.value.toLowerCase() || '';
      const level = document.getElementById('subjectLevelFilter')?.value || '';
      const semester = document.getElementById('subjectSemesterFilter')?.value || '';
      
      let filtered = doctorSubjects;
      
      if (search) {
        filtered = filtered.filter(s => 
          s.name.toLowerCase().includes(search) || 
          (s.code && s.code.toLowerCase().includes(search))
        );
      }
      
      if (level) filtered = filtered.filter(s => s.level == level);
      if (semester) filtered = filtered.filter(s => s.semester == semester);
      
      const original = doctorSubjects;
      doctorSubjects = filtered;
      renderSubjects();
      doctorSubjects = original;
    }

    // ============================================
    // تحديث دالة renderSubjects لعرض الترم
    // ============================================
    function renderSubjects() {
      const container = document.getElementById('subjectsList');
      if (!container) return;
      
      // تحديث قائمة المستويات
      const levelFilter = document.getElementById('subjectLevelFilter');
      if (levelFilter) {
        const levels = [...new Set(doctorSubjects.map(s => s.level))].sort();
        levelFilter.innerHTML = '<option value="">All Levels</option>' + 
          levels.map(l => `<option value="${l}">Level ${l}</option>`).join('');
      }
      
      if (doctorSubjects.length === 0) {
        container.innerHTML = '<p class="text-2xl text-gray-400 text-center py-16">No subjects assigned</p>';
        return;
      }
      
      // تجميع حسب المستوى ثم الترم
      const grouped = {};
      doctorSubjects.forEach(s => {
        const level = s.level || 0;
        if (!grouped[level]) grouped[level] = {};
        const semester = s.semester || 1;
        if (!grouped[level][semester]) grouped[level][semester] = [];
        grouped[level][semester].push(s);
      });
      
      let html = '';
      
      Object.keys(grouped).sort().forEach(level => {
        html += `<h3 class="text-xl font-bold mt-8 mb-4 text-sky-400">Level ${level}</h3>`;
        
        // عرض الترم الأول والثاني بشكل منفصل
        [1, 2].forEach(semester => {
          if (grouped[level][semester] && grouped[level][semester].length > 0) {
            html += `<h4 class="text-lg font-semibold mb-3 text-sky-300">Semester ${semester}</h4>`;
            html += `<div class="overflow-x-auto mb-8"><table class="w-full"><thead><tr>
                      <th>Code</th><th>Subject Name</th><th>Department</th><th>Lectures</th>
                    </tr></thead><tbody>`;
            
            grouped[level][semester].forEach(s => {
              const lectureCount = doctorLectures.filter(l => l.subject_id === s.id).length;
              html += `<tr>
                  <td class="font-mono font-bold text-sky-400">${s.code || 'N/A'}</td>
                  <td>${s.name}</td>
                  <td>${s.department || 'N/A'}</td>
                  <td><span class="px-3 py-1 bg-sky-600 rounded-full">${lectureCount}</span></td>
                </tr>`;
            });
            
            html += `</tbody></table></div>`;
          }
        });
      });
      
      container.innerHTML = html;
    }

    // ============================================
    // تحديث دالة renderWeeklySchedule لدعم فلتر الترم
    // ============================================
    function renderWeeklySchedule() {
      const container = document.getElementById('weeklySchedule');
      if (!container) return;
      
      const semesterFilter = document.getElementById('lectureSemesterFilter')?.value || '';
      
      let filteredLectures = doctorLectures;
      if (semesterFilter) {
        filteredLectures = doctorLectures.filter(l => {
          const subject = subjects.find(s => s.id === l.subject_id);
          return subject && subject.semester == semesterFilter;
        });
      }
      
      let html = '';
      
      days.forEach(day => {
        const dayLectures = filteredLectures.filter(l => l.day === day);
        
        html += `<div class="day-card p-5">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-xl font-bold">${day}</h3>
              <span class="px-3 py-1 bg-slate-700 rounded-full text-sm">${dayLectures.length}</span>
            </div>
            <div class="space-y-3">`;
        
        if (dayLectures.length === 0) {
          html += `<p class="text-gray-400 text-sm py-3">No lectures</p>`;
        } else {
          dayLectures.forEach(lecture => {
            const isActive = activeSessions.some(s => s.lecture_id === lecture.id);
            
            html += `<div class="bg-slate-800/50 rounded-xl p-4 ${isActive ? 'border-l-4 border-green-500' : ''}">
                <div class="flex justify-between items-start">
                  <div class="flex-1">
                    <h4 class="font-bold text-lg">${lecture.subject_name}</h4>
                    <p class="text-sm text-gray-400 mt-1">
                      <i class="fas fa-clock mr-1"></i> ${lecture.time_display}
                      <i class="fas fa-map-marker-alt ml-3 mr-1"></i> ${lecture.location_name}
                    </p>
                    <p class="text-xs text-gray-500 mt-2">Level ${lecture.level} • ${lecture.department || 'N/A'}</p>
                  </div>
                  <div>
                    ${isActive ? 
                      `<button onclick="openEndModal(${lecture.id})" class="px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg text-sm font-semibold border border-red-500/30">
                        <i class="fas fa-stop mr-1"></i> End
                      </button>` : 
                      `<button onclick="openActivateModal(${lecture.id})" class="px-4 py-2 bg-green-600/20 hover:bg-green-600/40 text-green-400 rounded-lg text-sm font-semibold border border-green-500/30">
                        <i class="fas fa-play mr-1"></i> Activate
                      </button>`
                    }
                  </div>
                </div>
                ${isActive ? `<div class="mt-3 text-xs text-green-400 flex items-center gap-2"><i class="fas fa-circle animate-pulse"></i> Session Active</div>` : ''}
              </div>`;
          });
        }
        
        html += `</div></div>`;
      });
      
      container.innerHTML = html;
    }

    // ============================================
    // تحديث دالة filterByDay لدعم فلتر الترم
    // ============================================
    function filterByDay(day) {
      document.querySelectorAll('.day-filter-btn').forEach(btn => {
        btn.classList.remove('bg-sky-600');
        btn.classList.add('bg-slate-800');
      });
      
      event.target.classList.remove('bg-slate-800');
      event.target.classList.add('bg-sky-600');
      
      const semesterFilter = document.getElementById('lectureSemesterFilter')?.value || '';
      let filtered = doctorLectures;
      
      if (semesterFilter) {
        filtered = doctorLectures.filter(l => {
          const subject = subjects.find(s => s.id === l.subject_id);
          return subject && subject.semester == semesterFilter;
        });
      }
      
      if (day === 'all') {
        renderWeeklySchedule();
      } else {
        const container = document.getElementById('weeklySchedule');
        const dayLectures = filtered.filter(l => l.day === day);
        
        let html = `<div class="day-card p-5 col-span-full">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-xl font-bold">${day}</h3>
              <span class="px-3 py-1 bg-slate-700 rounded-full text-sm">${dayLectures.length}</span>
            </div>
            <div class="space-y-3">`;
        
        if (dayLectures.length === 0) {
          html += `<p class="text-gray-400 text-sm py-3">No lectures</p>`;
        } else {
          dayLectures.forEach(lecture => {
            const isActive = activeSessions.some(s => s.lecture_id === lecture.id);
            
            html += `<div class="bg-slate-800/50 rounded-xl p-4">
                <div class="flex justify-between items-start">
                  <div>
                    <h4 class="font-bold text-lg">${lecture.subject_name}</h4>
                    <p class="text-sm text-gray-400 mt-1">
                      <i class="fas fa-clock mr-1"></i> ${lecture.time_display}
                      <i class="fas fa-map-marker-alt ml-3 mr-1"></i> ${lecture.location_name}
                    </p>
                  </div>
                  <div>
                    ${isActive ? 
                      `<button onclick="openEndModal(${lecture.id})" class="px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg text-sm font-semibold">
                        <i class="fas fa-stop"></i> End
                      </button>` : 
                      `<button onclick="openActivateModal(${lecture.id})" class="px-4 py-2 bg-green-600/20 hover:bg-green-600/40 text-green-400 rounded-lg text-sm font-semibold">
                        <i class="fas fa-play"></i> Activate
                      </button>`
                    }
                  </div>
                </div>
              </div>`;
          });
        }
        
        html += `</div></div>`;
        container.innerHTML = html;
      }
    }
    // ============================================
// GRADES MANAGEMENT
// ============================================

let subjectGrades = []; // درجات مواد الدكتور
let currentSubject = null; // المادة المحددة حالياً
let currentDepartmentStudents = []; // طلاب القسم الحالي

// تحميل درجات الدكتور
async function loadDoctorGrades() {
  if (!currentDoctor) return;
  
  try {
    const token = localStorage.getItem('doctorToken');
    
    if (!token) {
      console.log('No token found, skipping grades load');
      subjectGrades = [];
      return;
    }
    
    console.log('Loading grades for doctor:', currentDoctor.id);
    
    const response = await fetch(`/api/grades/doctor/${currentDoctor.id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.ok) {
      subjectGrades = await response.json();
      console.log(`✅ Loaded ${subjectGrades.length} grade records`);
      
      // إضافة خاصية isVisible إذا لم تكن موجودة
      subjectGrades = subjectGrades.map(g => ({
        ...g,
        isVisible: g.isVisible !== undefined ? g.isVisible : false
      }));
    } else if (response.status === 403 || response.status === 401) {
      const error = await response.json();
      console.warn('⚠️ Permission denied:', error.error);
      subjectGrades = [];
    } else {
      console.warn('⚠️ Failed to load grades:', response.status);
      subjectGrades = [];
    }
  } catch (error) {
    console.error('Error loading grades:', error);
    subjectGrades = [];
  }
}
// عرض أزرار المواد مع زر التحكم في الظهور
function renderSubjectGradeButtons() {
  const container = document.getElementById('subjectGradesButtons');
  if (!container) return;
  
  if (doctorSubjects.length === 0) {
    container.innerHTML = '<p class="col-span-full text-center text-gray-400 py-8">No subjects assigned</p>';
    return;
  }
  
  container.innerHTML = doctorSubjects.map(subject => {
    // استخدام subjectGrades بدلاً من grades
    const subjectGradesList = subjectGrades.filter(g => g.subject_id === subject.id);
    const visibleCount = subjectGradesList.filter(g => g.isVisible).length;
    const totalCount = subjectGradesList.length;
    
    return `
      <div class="bg-gradient-to-br from-purple-600 to-purple-800 p-4 rounded-xl text-center hover:scale-105 transition-transform">
        <div class="flex justify-between items-start mb-2">
          <p class="font-bold text-lg">${subject.code}</p>
          <button onclick="toggleSubjectVisibility(${subject.id})" 
                  class="px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1
                         ${subjectGradesList.length > 0 && visibleCount === totalCount && totalCount > 0 
                           ? 'bg-green-600 hover:bg-green-700' 
                           : subjectGradesList.length > 0 && visibleCount > 0 
                             ? 'bg-yellow-600 hover:bg-yellow-700'
                             : 'bg-gray-600 hover:bg-gray-700'}">
            <i class="fas ${subjectGradesList.length > 0 && visibleCount === totalCount && totalCount > 0 
                           ? 'fa-eye' 
                           : subjectGradesList.length > 0 && visibleCount > 0 
                             ? 'fa-eye' 
                             : 'fa-eye-slash'}"></i>
            <span class="text-xs">${visibleCount}/${totalCount}</span>
          </button>
        </div>
        <p class="text-sm text-purple-200 mt-1">${subject.name}</p>
        <p class="text-xs text-purple-300 mt-2">Level ${subject.level} • ${subject.semester === 1 ? 'Semester 1' : 'Semester 2'}</p>
        <button onclick="selectSubjectForGrading(${subject.id})" 
                class="mt-3 w-full bg-white/20 hover:bg-white/30 py-2 rounded-lg text-sm transition-colors">
          <i class="fas fa-edit mr-1"></i> Manage Grades
        </button>
      </div>
    `;
  }).join('');
}

// دالة لتبديل حالة ظهور جميع درجات مادة معينة
async function toggleSubjectVisibility(subjectId) {
  const subject = subjects.find(s => s.id === subjectId);
  if (!subject) return;
  
  // استخدام subjectGrades بدلاً من grades
  const subjectGradesList = subjectGrades.filter(g => g.subject_id === subjectId);
  if (subjectGradesList.length === 0) {
    showDoctorToast('No grades to show/hide', 'warning');
    return;
  }
  
  const allVisible = subjectGradesList.every(g => g.isVisible);
  const newVisibility = !allVisible;
  
  const action = newVisibility ? 'show' : 'hide';
  
  // استخدام المودال المخصص بدلاً من confirm
  showDoctorConfirmationModal({
    title: `${newVisibility ? 'Show' : 'Hide'} Grades`,
    message: `Are you sure you want to ${action} all grades for ${subject.name} to students?`,
    icon: newVisibility ? 'fa-eye' : 'fa-eye-slash',
    iconColor: newVisibility ? 'text-green-400' : 'text-yellow-400',
    requireComment: false,
    confirmText: newVisibility ? 'Show Grades' : 'Hide Grades',
    cancelText: 'Cancel',
    onConfirm: async () => {
      showDoctorToast(`${newVisibility ? 'Showing' : 'Hiding'} grades...`, 'info');
      
      try {
        const token = localStorage.getItem('doctorToken');
        
        const response = await fetch(`/api/grades/subject/${subjectId}/visibility`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ isVisible: newVisibility })
        });
        
        if (response.ok) {
          const result = await response.json();
          showDoctorToast(`${result.message}`, 'success');
          
          // إعادة تحميل الدرجات
          await loadDoctorGrades();
          renderSubjectGradeButtons();
          
          if (currentSubject && currentSubject.id === subjectId) {
            await loadSubjectStats(subjectId);
            renderSubjectStudents();
          }
        } else {
          const error = await response.json();
          showDoctorToast(error.error || 'Failed to update visibility', 'error');
        }
      } catch (error) {
        console.error('Error toggling visibility:', error);
        showDoctorToast('Error updating visibility', 'error');
      }
    }
  });
}

// اختيار مادة لعرض الدرجات
async function selectSubjectForGrading(subjectId) {
  console.log(`🎯 selectSubjectForGrading called with subjectId: ${subjectId}`);
  
  currentSubject = subjects.find(s => s.id === subjectId);
  if (!currentSubject) {
    showDoctorToast('Subject not found', 'error');
    return;
  }
  
  showDoctorToast(`Loading ${currentSubject.name} students...`, 'info');
  
  try {
    // جلب طلاب القسم الخاص بالمادة
    const allStudents = await fetchStudents();
    
    // تصفية الطلاب حسب المستوى والقسم
    currentDepartmentStudents = allStudents.filter(s => 
      s.level === currentSubject.level && 
      s.department === currentSubject.department
    );
    
    console.log(`📊 Found ${currentDepartmentStudents.length} students for ${currentSubject.name}`);
    
    // تحديث العنوان
    const titleEl = document.getElementById('selectedSubjectTitle');
    const detailsEl = document.getElementById('selectedSubjectDetails');
    
    if (titleEl) {
      titleEl.textContent = `${currentSubject.name} (${currentSubject.code})`;
    }
    
    if (detailsEl) {
      detailsEl.innerHTML = `
        Level ${currentSubject.level} • ${currentSubject.department} • ${currentSubject.semester === 1 ? 'Semester 1' : 'Semester 2'}
      `;
    }
    
    // عرض إحصائيات المادة
    await loadSubjectStats(subjectId);
    
    // عرض قائمة الطلاب (الترتيب سيتم داخل renderSubjectStudents)
    renderSubjectStudents();
    
    // إظهار القسم
    const infoSection = document.getElementById('selectedSubjectInfo');
    if (infoSection) {
      infoSection.classList.remove('hidden');
    }
    
    showDoctorToast(`Loaded ${currentDepartmentStudents.length} students`, 'success');
    
  } catch (error) {
    console.error('Error selecting subject:', error);
    showDoctorToast('Error loading students', 'error');
  }
}

// دالة بسيطة لإعادة ترتيب الطلاب (بدون تعقيد)
function reorderStudents() {
  if (!currentSubject || !currentDepartmentStudents.length) {
    showDoctorToast('No students to reorder', 'warning');
    return;
  }
  
  console.log('🔄 Reordering students...');
  
  // إعادة عرض الجدول (الترتيب يتم داخل renderSubjectStudents)
  renderSubjectStudents();
  
  showDoctorToast('Students reordered', 'success');
}

// جلب جميع الطلاب
async function fetchStudents() {
  try {
    const response = await fetch(`${DB_URL}/students.json`);
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error('Error fetching students:', error);
  }
  return [];
}

// عرض طلاب المادة - نسخة محدثة نهائياً
function renderSubjectStudents() {
  console.log('🎯 renderSubjectStudents called');
  
  const container = document.getElementById('subjectStudentsList');
  if (!container) {
    console.error('Container subjectStudentsList not found');
    return;
  }
  
  if (!currentSubject) {
    console.error('currentSubject is null');
    container.innerHTML = '<p class="text-center text-gray-400 py-8">No subject selected</p>';
    return;
  }
  
  if (!currentDepartmentStudents || currentDepartmentStudents.length === 0) {
    console.log('No students found');
    container.innerHTML = '<p class="text-center text-gray-400 py-8">No students found in this department</p>';
    return;
  }
  
  console.log(`📊 Rendering ${currentDepartmentStudents.length} students for ${currentSubject.name}`);
  
  // ترتيب الطلاب حسب Student ID تصاعدياً
  const sortedStudents = [...currentDepartmentStudents].sort((a, b) => {
    const numA = parseInt(a.student_id.replace(/[^0-9]/g, '')) || 0;
    const numB = parseInt(b.student_id.replace(/[^0-9]/g, '')) || 0;
    return numA - numB;
  });
  
  // تحديث المصفوفة الأصلية
  currentDepartmentStudents = sortedStudents;
  
  // بناء HTML الجدول
  let tbodyHTML = '';
  
  sortedStudents.forEach((student, index) => {
    // البحث عن درجة الطالب
    const grade = subjectGrades.find(g => 
      g.student_id === student.id && 
      g.subject_id === currentSubject.id
    ) || {
      midterm: 0,
      oral: 0,
      practical: 0,
      attendance: 0,
      assignment: 0,
      id: 0,
      isVisible: false
    };
    
    const total = grade.midterm + grade.oral + grade.practical + grade.attendance + grade.assignment;
    const status = total >= 25 ? '🟢 Pass' : '🔴 Fail';
    const statusClass = total >= 25 ? 'text-green-400' : 'text-red-400';
    const bgClass = total >= 25 ? 'bg-green-600/20' : 'bg-red-600/20';
    
    tbodyHTML += `
      <tr class="hover:bg-white/5 ${grade.isVisible ? '' : 'opacity-70'}" data-student-id="${student.student_id}" data-student-num="${index + 1}">
        <td class="p-3 text-center font-mono text-sm font-bold">${index + 1}</td>
        <td class="p-3 font-mono text-sm font-bold text-purple-400">${student.student_id}</td>
        <td class="p-3 font-medium">${student.name}</td>
        <td class="p-3 text-center ${grade.midterm > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.midterm.toFixed(1)}</td>
        <td class="p-3 text-center ${grade.oral > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.oral.toFixed(1)}</td>
        <td class="p-3 text-center ${grade.practical > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.practical.toFixed(1)}</td>
        <td class="p-3 text-center ${grade.attendance > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.attendance.toFixed(1)}</td>
        <td class="p-3 text-center ${grade.assignment > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.assignment.toFixed(1)}</td>
        <td class="p-3 text-center font-bold ${statusClass}">${total.toFixed(1)}</td>
        <td class="p-3 text-center"><span class="px-2 py-1 rounded-full text-xs ${bgClass} ${statusClass}">${status}</span></td>
        <td class="p-3 text-center">
          <button onclick="openGradeModal(${student.id}, '${student.name.replace(/'/g, "\\'")}', ${grade.id || 0})" 
                  class="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm">
            <i class="fas fa-edit mr-1"></i> Edit
          </button>
        </td>
      </tr>
    `;
  });
  
  // بناء الجدول الكامل
  const tableHTML = `
    <div class="overflow-x-auto bg-white/5 rounded-3xl p-4">
      <table class="w-full">
        <thead>
          <tr class="bg-gradient-to-r from-purple-600 to-indigo-600">
            <th class="p-3 text-left text-sm">#</th>
            <th class="p-3 text-left text-sm">Student ID</th>
            <th class="p-3 text-left text-sm">Student Name</th>
            <th class="p-3 text-center text-sm">Mid (10)</th>
            <th class="p-3 text-center text-sm">Oral (5)</th>
            <th class="p-3 text-center text-sm">Prac (20)</th>
            <th class="p-3 text-center text-sm">Att (5)</th>
            <th class="p-3 text-center text-sm">Assgn (10)</th>
            <th class="p-3 text-center text-sm">Total (50)</th>
            <th class="p-3 text-center text-sm">Status</th>
            <th class="p-3 text-center text-sm">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-white/10">
          ${tbodyHTML}
        </tbody>
      </table>
    </div>
  `;
  
  // تحديث المحتوى
  container.innerHTML = tableHTML;
  
  console.log(`✅ Table rendered with ${sortedStudents.length} students`);
  
  // التحقق من الترتيب بعد التحديث
  setTimeout(() => {
    const rows = document.querySelectorAll('#subjectStudentsList tbody tr');
    console.log('📊 Final display order:');
    rows.forEach((row, i) => {
      const studentId = row.getAttribute('data-student-id');
      console.log(`   Row ${i+1}: ${studentId}`);
    });
  }, 100);
}

// دالة لفرض إعادة ترتيب الطلاب
function forceReorderStudents() {
  if (!currentSubject || !currentDepartmentStudents.length) {
    showDoctorToast('No students to reorder', 'warning');
    return;
  }
  
  console.log('🔄 Forcing student reorder...');
  
  // ترتيب البيانات في الذاكرة
  const sorted = [...currentDepartmentStudents].sort((a, b) => {
    const numA = parseInt(a.student_id.replace(/[^0-9]/g, '')) || 0;
    const numB = parseInt(b.student_id.replace(/[^0-9]/g, '')) || 0;
    return numA - numB;
  });
  
  // تحديث المصفوفة
  currentDepartmentStudents = sorted;
  
  // إعادة بناء الجدول بالكامل
  renderSubjectStudents();
  
  showDoctorToast('Students reordered successfully!', 'success');
}
// دالة لمراقبة التغييرات في الجدول
function watchTableChanges() {
  const container = document.getElementById('subjectStudentsList');
  if (!container) return;
  
  // إنشاء مراقب للتغييرات
  const observer = new MutationObserver((mutations) => {
    console.log('🔄 Table content changed, checking order...');
    
    // التحقق من الترتيب بعد التغيير
    setTimeout(() => {
      const rows = document.querySelectorAll('#subjectStudentsList tbody tr');
      const displayedIds = [];
      rows.forEach(row => {
        const studentId = row.getAttribute('data-student-id');
        if (studentId) displayedIds.push(studentId);
      });
      
      console.log('📊 Current displayed order:', displayedIds);
      
      // التحقق مما إذا كان الترتيب صحيحاً
      const sortedIds = [...displayedIds].sort((a, b) => {
        const numA = parseInt(a.replace(/[^0-9]/g, '')) || 0;
        const numB = parseInt(b.replace(/[^0-9]/g, '')) || 0;
        return numA - numB;
      });
      
      const isCorrect = JSON.stringify(displayedIds) === JSON.stringify(sortedIds);
      
      if (!isCorrect) {
        console.warn('⚠️ Display order is incorrect! Forcing reorder...');
        forceReorderStudents();
      } else {
        console.log('✅ Display order is correct');
      }
    }, 500);
  });
  
  // بدء المراقبة
  observer.observe(container, { 
    childList: true, 
    subtree: true,
    characterData: true 
  });
  
  console.log('👀 Watching for table changes...');
}

// تفعيل المراقبة بعد تحميل الصفحة
setTimeout(watchTableChanges, 2000);

// فتح نافذة إدخال الدرجات - نسخة محسنة
function openGradeModal(studentId, studentName, gradeId = 0) {
  console.log(`Opening grade modal for student: ${studentName} (${studentId})`);
  
  const grade = subjectGrades.find(g => 
    g.student_id === studentId && 
    g.subject_id === currentSubject.id
  ) || { midterm: 0, oral: 0, practical: 0, attendance: 0, assignment: 0 };
  
  // تعيين قيم الحقول
  document.getElementById('gradeStudentId').value = studentId;
  document.getElementById('gradeSubjectId').value = currentSubject.id;
  document.getElementById('gradeId').value = gradeId;
  document.getElementById('gradeStudentName').textContent = studentName;
  document.getElementById('gradeStudentDetails').innerHTML = `
    <span class="text-xs text-gray-400">ID: ${studentId}</span>
    <span class="text-xs text-gray-400 mx-2">•</span>
    <span class="text-xs text-gray-400">${currentSubject.name}</span>
  `;
  
  document.getElementById('gradeMidterm').value = grade.midterm;
  document.getElementById('gradeOral').value = grade.oral;
  document.getElementById('gradePractical').value = grade.practical;
  document.getElementById('gradeAttendance').value = grade.attendance;
  document.getElementById('gradeAssignment').value = grade.assignment;
  
  updateGradeTotal();
  
  // إظهار المودال
  const modal = document.getElementById('gradeModal');
  modal.classList.remove('hidden');
  
  // تمرير تلقائي لأول حقل
  setTimeout(() => {
    document.getElementById('gradeMidterm').focus();
  }, 100);
}

// إغلاق نافذة الدرجات
function closeGradeModal() {
  document.getElementById('gradeModal').classList.add('hidden');
}

// التحقق من صحة الدرجة
function validateGrade(input, max) {
  let value = parseFloat(input.value);
  if (isNaN(value)) value = 0;
  if (value < 0) value = 0;
  if (value > max) value = max;
  input.value = value;
  updateGradeTotal();
}

// تحديث إجمالي الدرجات
function updateGradeTotal() {
  const midterm = parseFloat(document.getElementById('gradeMidterm').value) || 0;
  const oral = parseFloat(document.getElementById('gradeOral').value) || 0;
  const practical = parseFloat(document.getElementById('gradePractical').value) || 0;
  const attendance = parseFloat(document.getElementById('gradeAttendance').value) || 0;
  const assignment = parseFloat(document.getElementById('gradeAssignment').value) || 0;
  
  const total = midterm + oral + practical + attendance + assignment;
  document.getElementById('gradeTotalPreview').textContent = total.toFixed(1);
  
  // تغيير لون المجموع حسب النجاح/الرسوب
  const totalElement = document.getElementById('gradeTotalPreview');
  if (total >= 25) {
    totalElement.className = 'text-xl font-bold text-green-400 ml-2';
  } else {
    totalElement.className = 'text-xl font-bold text-red-400 ml-2';
  }
}

// حفظ الدرجات
document.getElementById('gradeForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const gradeData = {
    student_id: parseInt(document.getElementById('gradeStudentId').value),
    subject_id: parseInt(document.getElementById('gradeSubjectId').value),
    doctor_id: currentDoctor.id,
    midterm: parseFloat(document.getElementById('gradeMidterm').value) || 0,
    oral: parseFloat(document.getElementById('gradeOral').value) || 0,
    practical: parseFloat(document.getElementById('gradePractical').value) || 0,
    attendance: parseFloat(document.getElementById('gradeAttendance').value) || 0,
    assignment: parseFloat(document.getElementById('gradeAssignment').value) || 0
  };
  
  try {
    const token = localStorage.getItem('doctorToken');
    
    const response = await fetch('/api/grades', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(gradeData)
    });
    
    if (response.ok) {
      showToast('Grades saved successfully', 'success');
      closeGradeModal();
      await loadDoctorGrades();
      await loadSubjectStats(currentSubject.id);
      renderSubjectStudents();
    } else if (response.status === 401) {
      showToast('Session expired. Please login again.', 'error');
      doctorLogout();
    } else {
      const error = await response.json();
      showToast(error.error || 'Failed to save grades', 'error');
    }
  } catch (error) {
    console.error('Error saving grades:', error);
    showToast('Error saving grades', 'error');
  }
});

// تحميل إحصائيات المادة
async function loadSubjectStats(subjectId) {
  try {
    const token = localStorage.getItem('doctorToken');
    
    const response = await fetch(`/api/grades/stats/${subjectId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (response.ok) {
      const stats = await response.json();
      
      document.getElementById('statTotalStudents').textContent = stats.total || 0;
      document.getElementById('statAverage').textContent = (stats.average || 0).toFixed(1);
      document.getElementById('statPassed').textContent = stats.passed || 0;
      document.getElementById('statFailed').textContent = stats.failed || 0;
      document.getElementById('statMax').textContent = stats.max || 0;
    } else {
      // استخدم القيم الافتراضية
      document.getElementById('statTotalStudents').textContent = currentDepartmentStudents.length;
      document.getElementById('statAverage').textContent = '0.0';
      document.getElementById('statPassed').textContent = '0';
      document.getElementById('statFailed').textContent = '0';
      document.getElementById('statMax').textContent = '0';
    }
  } catch (error) {
    console.error('Error loading stats:', error);
    // استخدم القيم الافتراضية
    document.getElementById('statTotalStudents').textContent = currentDepartmentStudents.length;
    document.getElementById('statAverage').textContent = '0.0';
    document.getElementById('statPassed').textContent = '0';
    document.getElementById('statFailed').textContent = '0';
    document.getElementById('statMax').textContent = '0';
  }
}

// حفظ الدرجات
document.getElementById('gradeForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const gradeData = {
    student_id: parseInt(document.getElementById('gradeStudentId').value),
    subject_id: parseInt(document.getElementById('gradeSubjectId').value),
    doctor_id: currentDoctor.id,
    midterm: parseFloat(document.getElementById('gradeMidterm').value) || 0,
    oral: parseFloat(document.getElementById('gradeOral').value) || 0,
    practical: parseFloat(document.getElementById('gradePractical').value) || 0,
    attendance: parseFloat(document.getElementById('gradeAttendance').value) || 0,
    assignment: parseFloat(document.getElementById('gradeAssignment').value) || 0
  };
  
  try {
    const token = localStorage.getItem('doctorToken');
    
    const response = await fetch('/api/grades', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(gradeData)
    });
    
    if (response.ok) {
      showToast('Grades saved successfully', 'success');
      closeGradeModal();
      await loadDoctorGrades();
      await loadSubjectStats(currentSubject.id);
      renderSubjectStudents();
    } else {
      const error = await response.json();
      showToast(error.error || 'Failed to save grades', 'error');
    }
  } catch (error) {
    console.error('Error saving grades:', error);
    showToast('Error saving grades', 'error');
  }
});

// تصدير درجات المادة - نسخة محسّنة لتكبير الجدول بشكل أكبر
async function exportSubjectGrades() {
  if (!currentSubject) {
    showToast('Please select a subject first', 'warning');
    return;
  }
  
  if (currentDepartmentStudents.length === 0) {
    showToast('No students found for this subject', 'warning');
    return;
  }
  
  showToast('Generating PDF...', 'info');
  
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('l', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    
    // تحسينات لتكبير الجدول
    const margin = 6;
    const headerHeight = 28;
    const topContentY = headerHeight + 14;
    const recordsPerPage = 30;
    
    const totalPages = Math.ceil(currentDepartmentStudents.length / recordsPerPage);
    
    let currentPage = 1;
    let dataIndex = 0;
    
    while (dataIndex < currentDepartmentStudents.length) {
      if (currentPage > 1) doc.addPage();
      
      // Header
      doc.setFillColor(147, 51, 234);
      doc.rect(0, 0, pageWidth, headerHeight, 'F');
      
      try {
        doc.addImage('logo.png', 'PNG', margin, 3, 22, 22);
      } catch (e) {
        doc.setFillColor(255, 255, 255);
        doc.circle(margin + 11, 3 + 11, 10, 'F');
        doc.setTextColor(147, 51, 234);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('T', margin + 8, 3 + 16);
      }
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12.5);
      doc.setFont('helvetica', 'bold');
      doc.text('TRAXA SYSTEM MANAGEMENT', margin + 30, 11);
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('Subject Grades Report', margin + 30, 17);
      
      doc.setFontSize(8);
      const startRecord = dataIndex + 1;
      const endRecord = Math.min(dataIndex + recordsPerPage, currentDepartmentStudents.length);
      doc.text(`Page ${currentPage} of ${totalPages} • ${startRecord}–${endRecord} of ${currentDepartmentStudents.length}`,
               margin + 30, 23);
      
      doc.setFontSize(7);
      doc.setTextColor(220, 220, 255);
      doc.text(`Generated: ${new Date().toLocaleString('en-GB')}`, pageWidth - margin, 23, { align: 'right' });
      
      doc.setDrawColor(255, 255, 255, 0.6);
      doc.setLineWidth(0.4);
      doc.line(margin, headerHeight, pageWidth - margin, headerHeight);
      
      // معلومات المادة
      doc.setFontSize(11.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(147, 51, 234);
      doc.text(`${currentSubject.name} (${currentSubject.code})`, margin, topContentY);
      
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(70);
      doc.text(
        `Level: ${currentSubject.level} • Dept: ${currentSubject.department} • Semester ${currentSubject.semester}`,
        margin, topContentY + 6
      );
      
      // الجدول - توسيع كامل للعرض المتاح
      const tableStartY = topContentY + 11;
      const availableWidth = pageWidth - 2 * margin;
      
      const pageStudents = currentDepartmentStudents.slice(dataIndex, dataIndex + recordsPerPage);
      
      const tableData = pageStudents.map(student => {
        const grade = subjectGrades.find(g => 
          g.student_id === student.id && g.subject_id === currentSubject.id
        ) || { midterm: 0, oral: 0, practical: 0, attendance: 0, assignment: 0 };
        
        const total = grade.midterm + grade.oral + grade.practical + grade.attendance + grade.assignment;
        return [
          student.name || '-',
          student.student_id || '-',
          grade.midterm.toFixed(1),
          grade.oral.toFixed(1),
          grade.practical.toFixed(1),
          grade.attendance.toFixed(1),
          grade.assignment.toFixed(1),
          total.toFixed(1),
          total >= 25 ? 'PASS' : 'FAIL'
        ];
      });
      
      doc.autoTable({
        startY: tableStartY,
        head: [['Student Name', 'ID', 'Mid\n10', 'Oral\n5', 'Pract.\n20', 'Att.\n5', 'Ass.\n10', 'Total\n50', 'Status']],
        body: tableData,
        theme: 'grid',
        styles: {
          fontSize: 7.8,
          cellPadding: 1.8,
          overflow: 'linebreak',
          halign: 'center',
          valign: 'middle',
          lineWidth: 0.12,
          lineColor: [200, 200, 200]
        },
        headStyles: {
          fillColor: [147, 51, 234],
          textColor: 255,
          fontStyle: 'bold',
          halign: 'center',
          fontSize: 8
        },
        columnStyles: {
          0: { cellWidth: availableWidth * 0.18, halign: 'left' },
          1: { cellWidth: availableWidth * 0.12 },
          2: { cellWidth: availableWidth * 0.10 },
          3: { cellWidth: availableWidth * 0.10 },
          4: { cellWidth: availableWidth * 0.10 },
          5: { cellWidth: availableWidth * 0.10 },
          6: { cellWidth: availableWidth * 0.10 },
          7: { cellWidth: availableWidth * 0.10, fontStyle: 'bold' },
          8: { cellWidth: availableWidth * 0.11 }
        },
        margin: { left: margin, right: margin },
        alternateRowStyles: { fillColor: [250, 250, 255] },
        didParseCell: function(data) {
          if (data.column.index === 8 && data.cell.section === 'body' && data.cell.text?.[0]) {
            const status = data.cell.text[0];
            data.cell.styles.textColor = status === 'PASS' ? [10, 150, 10] : [200, 20, 20];
            data.cell.styles.fontStyle = 'bold';
          }
        },
        didDrawPage: function() {
          doc.setFontSize(7);
          doc.setTextColor(120);
          doc.text(`Page ${currentPage} / ${totalPages}`, margin, pageHeight - 6);
          doc.text('© TRAXA System', pageWidth / 2, pageHeight - 6, { align: 'center' });
          doc.text(new Date().toLocaleDateString('en-GB'), pageWidth - margin, pageHeight - 6, { align: 'right' });
        }
      });
      
      dataIndex += recordsPerPage;
      currentPage++;
    }
    
    // ──────────────── صفحة الملخص ────────────────
    doc.addPage();
    
    // Header صفحة الملخص
    doc.setFillColor(147, 51, 234);
    doc.rect(0, 0, pageWidth, headerHeight, 'F');
    
    try {
      doc.addImage('logo.png', 'PNG', margin, 3, 22, 22);
    } catch (e) {
      doc.setFillColor(255, 255, 255);
      doc.circle(margin + 11, 3 + 11, 10, 'F');
      doc.setTextColor(147, 51, 234);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('T', margin + 8, 3 + 16);
    }
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12.5);
    doc.setFont('helvetica', 'bold');
    doc.text('TRAXA SYSTEM MANAGEMENT', margin + 30, 11);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Grades Summary', margin + 30, 17);
    
    doc.setFontSize(8);
    doc.text(`Summary Page`, margin + 30, 23);
    
    doc.setFontSize(7);
    doc.setTextColor(220, 220, 255);
    doc.text(`Generated: ${new Date().toLocaleString('en-GB')}`, pageWidth - margin, 23, { align: 'right' });
    
    doc.setDrawColor(255, 255, 255, 0.6);
    doc.setLineWidth(0.4);
    doc.line(margin, headerHeight, pageWidth - margin, headerHeight);
    
    // محتوى الملخص
    let yPos = 50;
    
    doc.setFontSize(15);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(147, 51, 234);
    doc.text('Summary Report', pageWidth / 2, yPos, { align: 'center' });
    
    yPos += 12;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.text(`Subject: ${currentSubject.name} (${currentSubject.code})`, margin, yPos);
    yPos += 7;
    doc.text(`Level: ${currentSubject.level} • Department: ${currentSubject.department} • Semester ${currentSubject.semester === 1 ? '1' : '2'}`, margin, yPos);
    yPos += 7;
    doc.text(`Total Students: ${currentDepartmentStudents.length}`, margin, yPos);
    yPos += 7;
    doc.text(`Doctor: ${currentDoctor?.name || 'N/A'}`, margin, yPos);
    yPos += 15;
    
    // إحصائيات الدرجات
    const allGrades = currentDepartmentStudents.map(student => {
      const grade = subjectGrades.find(g => g.student_id === student.id && g.subject_id === currentSubject.id);
      return grade ? (grade.midterm + grade.oral + grade.practical + grade.attendance + grade.assignment) : 0;
    });
    
    const passed = allGrades.filter(g => g >= 25).length;
    const failed = allGrades.filter(g => g < 25).length;
    const average = allGrades.length > 0 ? (allGrades.reduce((a, b) => a + b, 0) / allGrades.length).toFixed(1) : 0;
    const maxGrade = allGrades.length > 0 ? Math.max(...allGrades) : 0;
    const minGrade = allGrades.length > 0 ? Math.min(...allGrades) : 0;
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(147, 51, 234);
    doc.text('Grade Statistics:', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    doc.text(`• Passed: ${passed} (${((passed / allGrades.length) * 100 || 0).toFixed(1)}%)`, margin + 5, yPos);
    yPos += 6;
    doc.text(`• Failed: ${failed} (${((failed / allGrades.length) * 100 || 0).toFixed(1)}%)`, margin + 5, yPos);
    yPos += 6;
    doc.text(`• Average Grade: ${average} / 50`, margin + 5, yPos);
    yPos += 6;
    doc.text(`• Highest Grade: ${maxGrade} / 50`, margin + 5, yPos);
    yPos += 6;
    doc.text(`• Lowest Grade: ${minGrade} / 50`, margin + 5, yPos);
    yPos += 15;
    
    // توزيع الدرجات
    const distribution = {
      'A (45-50)': allGrades.filter(g => g >= 45).length,
      'B (40-44)': allGrades.filter(g => g >= 40 && g < 45).length,
      'C (35-39)': allGrades.filter(g => g >= 35 && g < 40).length,
      'D (30-34)': allGrades.filter(g => g >= 30 && g < 35).length,
      'E (25-29)': allGrades.filter(g => g >= 25 && g < 30).length,
      'F (<25)': allGrades.filter(g => g < 25).length
    };
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(147, 51, 234);
    doc.text('Grade Distribution:', margin, yPos);
    yPos += 8;
    
    doc.setFontSize(9.5);
    doc.setFont('helvetica', 'normal');
    Object.entries(distribution).forEach(([grade, count]) => {
      const percentage = allGrades.length > 0 ? ((count / allGrades.length) * 100).toFixed(1) : 0;
      doc.text(`• ${grade}: ${count} (${percentage}%)`, margin + 5, yPos);
      yPos += 6;
    });
    
    // توقيع
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text(`Report generated by: ${currentDoctor?.name || 'System'}`, margin, pageHeight - 20);
    doc.text(`Generated on: ${new Date().toLocaleString('en-GB')}`, margin, pageHeight - 14);
    
    doc.setFontSize(7);
    doc.setTextColor(120);
    doc.text(`© ${new Date().getFullYear()} TRAXA System Management - Summary Page`, pageWidth / 2, pageHeight - 6, { align: 'center' });
    
    // حفظ الملف
    const timestamp = new Date().toISOString().split('T')[0];
    doc.save(`grades_${currentSubject.code}_${timestamp}.pdf`);
    
    showToast('Grades report exported successfully', 'success');
    
  } catch (error) {
    console.error('Error exporting PDF:', error);
    showToast('Error generating PDF: ' + error.message, 'error');
  }
}

// أيضاً، تأكد من استدعائها بعد تحميل البيانات
async function loadAllData() {
  console.log('📂 Loading database files...');
  
  await loadDoctors();
  
  await Promise.all([
    loadSubjects(),
    loadLectures(),
    loadLocations(),
    loadTimeslots(),
    loadStudents()
  ]);
  
  // تحميل الدرجات بعد تحميل المواد والطلاب
  await loadDoctorGrades();
  
  console.log('✅ All database files loaded successfully!');
  
  // بعد تحميل كل البيانات، إذا كنا في قسم grading، اعرض الأزرار
  const activeSection = document.querySelector('.nav-btn.active')?.dataset.section;
  if (activeSection === 'grading') {
    renderSubjectGradeButtons();
  }
}

function checkStudentsBeforeExport() {
  console.log('=== STUDENT EXPORT CHECK ===');
  console.log('Subject:', currentSubject);
  console.log('Total students in department:', currentDepartmentStudents.length);
  console.log('Students list:', currentDepartmentStudents.map(s => ({
    id: s.id,
    name: s.name,
    student_id: s.student_id
  })));
  
  // تأكد من أن جميع الطلاب لديهم بيانات صحيحة
  const invalidStudents = currentDepartmentStudents.filter(s => !s.id || !s.name || !s.student_id);
  if (invalidStudents.length > 0) {
    console.warn('Invalid students found:', invalidStudents);
  }
  
  return currentDepartmentStudents.length;
}
// ============================================
// EXPORT GRADES TO EXCEL - تصميم احترافي مع تنسيقات
// ============================================
function exportGradesExcel() {
  
  if (!currentSubject || !currentDepartmentStudents.length) {
    showDoctorToast('No data to export', 'warning');
    return;
  }
  
  showDoctorToast('Preparing Excel file with formatting...', 'info');
  
  try {
    // تجهيز البيانات للتصدير
    const wb = XLSX.utils.book_new();
    
    // ============================================
    // إنشاء ورقة البيانات الرئيسية
    // ============================================
    const mainData = [];
    
    // Header
    mainData.push(['🏫 TRAXA SYSTEM MANAGEMENT - GRADE SHEET']);
    mainData.push([]);
    
    // معلومات المادة
    mainData.push(['📋 SUBJECT INFORMATION']);
    mainData.push(['═══════════════════════════════════════════════════']);
    mainData.push(['Subject Code:', currentSubject.code || 'N/A']);
    mainData.push(['Subject Name:', currentSubject.name]);
    mainData.push(['Level:', currentSubject.level]);
    mainData.push(['Department:', currentSubject.department]);
    mainData.push(['Semester:', currentSubject.semester === 1 ? 'First Semester' : 'Second Semester']);
    mainData.push(['Doctor:', currentDoctor?.name || 'N/A']);
    mainData.push(['Generated:', new Date().toLocaleString()]);
    mainData.push(['═══════════════════════════════════════════════════']);
    mainData.push([]);
    
    // عنوان الجدول
    mainData.push(['📊 STUDENT GRADES TABLE']);
    mainData.push([]);
    
    // رؤوس الأعمدة
    const headerRow = [
      '#',
      'Student ID',
      'Student Name',
      'Midterm (10)',
      'Oral (5)',
      'Practical (20)',
      'Attendance (5)',
      'Assignment (10)',
      'Total (50)',
      'Status',
      'Notes'
    ];
    mainData.push(headerRow);
    
    // خط فاصل تحت الرأس
    mainData.push([
      '─────',
      '───────────────',
      '──────────────────────────────',
      '─────────────',
      '──────────',
      '───────────────',
      '───────────────',
      '───────────────',
      '──────────',
      '────────',
      '────────────────────'
    ]);
    
    // بيانات الطلاب (مرتبة حسب الـ ID)
    const sortedStudents = [...currentDepartmentStudents].sort((a, b) => {
      const idA = parseInt(a.student_id) || 0;
      const idB = parseInt(b.student_id) || 0;
      return idA - idB;
    });
    
    console.log(`Exporting ${sortedStudents.length} students sorted by ID`);
    
    sortedStudents.forEach((student, index) => {
      const grade = subjectGrades.find(g => 
        g.student_id === student.id && 
        g.subject_id === currentSubject.id
      ) || { 
        midterm: 0, 
        oral: 0, 
        practical: 0, 
        attendance: 0, 
        assignment: 0 
      };
      
      const total = grade.midterm + grade.oral + grade.practical + grade.attendance + grade.assignment;
      const status = total >= 25 ? 'PASS' : 'FAIL';
      
      mainData.push([
        (index + 1).toString(),
        student.student_id,
        student.name,
        grade.midterm.toFixed(1),
        grade.oral.toFixed(1),
        grade.practical.toFixed(1),
        grade.attendance.toFixed(1),
        grade.assignment.toFixed(1),
        total.toFixed(1),
        status,
        ''
      ]);
    });
    
    // خط فاصل بعد البيانات
    mainData.push([
      '─────',
      '───────────────',
      '──────────────────────────────',
      '─────────────',
      '──────────',
      '───────────────',
      '───────────────',
      '───────────────',
      '──────────',
      '────────',
      '────────────────────'
    ]);
    
    mainData.push([]);
    
    // إحصائيات
    mainData.push(['📈 GRADE STATISTICS']);
    mainData.push(['═══════════════════════════════════════════════════']);
    
    const allTotals = sortedStudents.map(student => {
      const grade = subjectGrades.find(g => 
        g.student_id === student.id && 
        g.subject_id === currentSubject.id
      );
      return grade ? (grade.midterm + grade.oral + grade.practical + grade.attendance + grade.assignment) : 0;
    });
    
    const passed = allTotals.filter(t => t >= 25).length;
    const failed = allTotals.filter(t => t < 25).length;
    const average = allTotals.length > 0 ? (allTotals.reduce((a, b) => a + b, 0) / allTotals.length).toFixed(1) : 0;
    const maxGrade = allTotals.length > 0 ? Math.max(...allTotals) : 0;
    const minGrade = allTotals.length > 0 ? Math.min(...allTotals) : 0;
    
    mainData.push(['Total Students:', sortedStudents.length, '']);
    mainData.push(['✅ Passed:', passed, `(${((passed/sortedStudents.length)*100).toFixed(1)}%)`]);
    mainData.push(['❌ Failed:', failed, `(${((failed/sortedStudents.length)*100).toFixed(1)}%)`]);
    mainData.push(['📊 Average Grade:', average, '/ 50']);
    mainData.push(['🏆 Highest Grade:', maxGrade, '/ 50']);
    mainData.push(['📉 Lowest Grade:', minGrade, '/ 50']);
    mainData.push(['═══════════════════════════════════════════════════']);
    
    mainData.push([]);
    mainData.push(['✨ Generated by TRAXA System Management ✨']);
    mainData.push([`📅 ${new Date().toLocaleString()}`]);
    
    // إنشاء ورقة العمل
    const ws = XLSX.utils.aoa_to_sheet(mainData);
    
    // تنسيق الأعمدة
    const colWidths = [
      { wch: 6 },   // #
      { wch: 18 },  // Student ID
      { wch: 40 },  // Student Name
      { wch: 16 },  // Midterm
      { wch: 14 },  // Oral
      { wch: 18 },  // Practical
      { wch: 18 },  // Attendance
      { wch: 18 },  // Assignment
      { wch: 14 },  // Total
      { wch: 14 },  // Status
      { wch: 30 }   // Notes
    ];
    ws['!cols'] = colWidths;
    
    // إضافة الورقة إلى المصنف
    XLSX.utils.book_append_sheet(wb, ws, 'Grades');
    
    // حفظ الملف
    const fileName = `Grades_${currentSubject.code}_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, fileName);
    
    showDoctorToast(`✅ Exported ${sortedStudents.length} students sorted by ID`, 'success');
    
  } catch (error) {
    console.error('Error exporting Excel:', error);
    showDoctorToast('❌ Error exporting Excel file: ' + error.message, 'error');
  }
}

// ============================================
// IMPORT GRADES FROM EXCEL
// ============================================
function importGradesExcel() {
  if (!currentSubject) {
    showDoctorToast('Please select a subject first', 'warning');
    return;
  }
  
  // التأكيد قبل الاستيراد
  showDoctorConfirmationModal({
    title: 'Import Grades',
    message: 'This will update all grades for this subject based on the Excel file. Continue?',
    icon: 'fa-file-import',
    iconColor: 'text-blue-400',
    requireComment: false,
    confirmText: 'Import',
    cancelText: 'Cancel',
    onConfirm: () => {
      // إنشاء input مؤقت إذا لم يكن موجوداً
      let input = document.getElementById('excelFileInput');
      if (!input) {
        input = document.createElement('input');
        input.id = 'excelFileInput';
        input.type = 'file';
        input.accept = '.xlsx, .xls, .csv';
        input.style.display = 'none';
        document.body.appendChild(input);
      }
      
      // إزالة أي مستمع قديم
      const newInput = input.cloneNode(true);
      input.parentNode.replaceChild(newInput, input);
      
      // إضافة مستمع جديد
      newInput.addEventListener('change', handleExcelImport);
      
      // فتح نافذة اختيار الملف
      newInput.click();
    }
  });
}


// دالة منفصلة لمعالجة ملف Excel
async function handleExcelImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  showDoctorToast('Reading Excel file...', 'info');
  
  try {
    // قراءة الملف كـ ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();
    
    // قراءة ملف Excel
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    
    // أخذ أول ورقة
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    
    // تحويل الورقة إلى JSON (صفوف كمصفوفات)
    const rows = XLSX.utils.sheet_to_json(worksheet, { 
      header: 1, 
      defval: '',
      blankrows: false 
    });
    
    console.log('📊 Excel file loaded:');
    console.log('Sheet name:', firstSheetName);
    console.log('Total rows:', rows.length);
    console.log('First 20 rows:', rows.slice(0, 20));
    
    if (rows.length < 5) {
      showDoctorToast('Excel file is empty or invalid', 'error');
      return;
    }
    
    // معالجة البيانات
    await processExcelData(rows);
    
  } catch (error) {
    console.error('Error reading Excel:', error);
    showDoctorToast('❌ Error reading Excel file: ' + error.message, 'error');
  } finally {
    // إعادة تعيين input
    event.target.value = '';
  }
}
// دالة جديدة لمعالجة بيانات Excel
async function processExcelData(rows) {
  showDoctorToast('Processing grades...', 'info');
  
  try {
    // البحث عن صف الرؤوس (header)
    let headerRowIndex = -1;
    
    for (let i = 0; i < Math.min(15, rows.length); i++) {
      const row = rows[i];
      if (!row || !Array.isArray(row)) continue;
      
      // تحويل الصف إلى نص للبحث
      const rowText = JSON.stringify(row).toLowerCase();
      
      if (rowText.includes('student id') || rowText.includes('student name') || 
          rowText.includes('🆔') || rowText.includes('👤')) {
        headerRowIndex = i;
        console.log(`✅ Found header at row ${i}:`, row);
        break;
      }
    }
    
    if (headerRowIndex === -1) {
      showDoctorToast('Could not find header row. Make sure the file has "Student ID" and "Student Name" columns.', 'error');
      return;
    }
    
    // إنشاء خريطة للطلاب
    const studentMap = {};
    currentDepartmentStudents.forEach(s => {
      studentMap[s.student_id] = s;
      studentMap[s.student_id.replace(/[^0-9]/g, '')] = s;
      studentMap[s.name.toLowerCase().trim()] = s;
    });
    
    console.log(`📝 Student map created with ${Object.keys(studentMap).length} entries`);
    
    const gradesToUpdate = [];
    let foundCount = 0;
    let notFoundCount = 0;
    
    // قراءة البيانات من الصفوف التالية للرأس
    for (let i = headerRowIndex + 1; i < rows.length; i++) {
      const row = rows[i];
      
      // تحقق من وجود بيانات كافية
      if (!row || !Array.isArray(row) || row.length < 3) {
        console.log(`Row ${i}: Invalid or empty, skipping`);
        continue;
      }
      
      // استخراج البيانات
      const studentId = row[1] ? String(row[1]).trim() : '';
      const studentName = row[2] ? String(row[2]).trim() : '';
      
      // توقف إذا وصلنا لصف فارغ
      if (!studentId && !studentName) {
        console.log(`Row ${i}: Empty row, stopping`);
        break;
      }
      
      // تخطي الصفوف التي تحتوي على خطوط فاصلة
      if (studentId.includes('──') || studentId.includes('══') || 
          studentId.includes('─') || studentId.includes('═')) {
        console.log(`Row ${i}: Separator row, skipping`);
        continue;
      }
      
      // استخراج الدرجات
      const midterm = row[3] ? parseFloat(row[3]) || 0 : 0;
      const oral = row[4] ? parseFloat(row[4]) || 0 : 0;
      const practical = row[5] ? parseFloat(row[5]) || 0 : 0;
      const attendance = row[6] ? parseFloat(row[6]) || 0 : 0;
      const assignment = row[7] ? parseFloat(row[7]) || 0 : 0;
      
      console.log(`Row ${i}: ID="${studentId}", Name="${studentName}", Grades=${midterm},${oral},${practical},${attendance},${assignment}`);
      
      // البحث عن الطالب
      let student = null;
      
      // تنظيف الـ ID
      const cleanId = studentId.replace(/[^0-9]/g, '');
      
      // البحث بالـ ID
      if (cleanId && studentMap[cleanId]) {
        student = studentMap[cleanId];
        console.log(`✅ Found student by ID: ${cleanId} -> ${student.name}`);
      }
      
      // البحث بالاسم
      if (!student && studentName) {
        const cleanName = studentName.toLowerCase().trim();
        if (studentMap[cleanName]) {
          student = studentMap[cleanName];
          console.log(`✅ Found student by name: ${cleanName}`);
        }
      }
      
      // البحث بالـ ID الأصلي
      if (!student && studentId && studentMap[studentId]) {
        student = studentMap[studentId];
        console.log(`✅ Found student by original ID: ${studentId}`);
      }
      
      if (!student) {
        console.warn(`❌ Student not found: "${studentName}" (${studentId})`);
        notFoundCount++;
        continue;
      }
      
      gradesToUpdate.push({
        student_id: student.id,
        subject_id: currentSubject.id,
        doctor_id: currentDoctor.id,
        midterm,
        oral,
        practical,
        attendance,
        assignment
      });
      
      foundCount++;
    }
    
    console.log(`📊 Results: Found ${foundCount} students, Not found: ${notFoundCount}`);
    
    if (gradesToUpdate.length === 0) {
      showDoctorToast(`No valid grades found. Found ${foundCount} students, ${notFoundCount} not recognized.`, 'warning');
      return;
    }
    
    showDoctorToast(`Saving ${gradesToUpdate.length} grades...`, 'info');
    
    // حفظ جميع الدرجات
    let savedCount = 0;
    
    for (const gradeData of gradesToUpdate) {
      try {
        const saved = await saveSingleGrade(gradeData);
        if (saved) savedCount++;
      } catch (err) {
        console.error('Error saving grade:', err);
      }
    }
    
    // إعادة تحميل البيانات
    await loadDoctorGrades();
    await loadSubjectStats(currentSubject.id);
    renderSubjectStudents();
    
    showDoctorToast(`✅ Successfully imported ${savedCount} of ${gradesToUpdate.length} grades`, 'success');
    
  } catch (error) {
    console.error('Error processing Excel data:', error);
    showDoctorToast('❌ Error processing grades: ' + error.message, 'error');
  }
}
// دالة للتحقق من بيانات الطلاب قبل الاستيراد
function debugStudentData() {
  console.log('=== STUDENT DATA DEBUG ===');
  console.log('Current Subject:', currentSubject);
  console.log('Department Students:', currentDepartmentStudents.length);
  
  // طباعة أول 10 طلاب
  console.log('First 10 students:');
  currentDepartmentStudents.slice(0, 10).forEach((s, i) => {
    console.log(`${i+1}. ID:${s.id}, StudentID:${s.student_id}, Name:${s.name}`);
  });
  
  // إنشاء خريطة للبحث
  const idMap = {};
  const nameMap = {};
  currentDepartmentStudents.forEach(s => {
    idMap[s.student_id] = s;
    idMap[s.student_id.replace(/[^0-9]/g, '')] = s;
    nameMap[s.name.toLowerCase().trim()] = s;
  });
  
  console.log('ID Map keys:', Object.keys(idMap).slice(0, 10));
  console.log('Name Map keys:', Object.keys(nameMap).slice(0, 10));
  
  return { idMap, nameMap };
}
// معالجة ملف Excel المرفوع
document.getElementById('excelFileInput')?.addEventListener('change', async function(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  showDoctorToast('Reading Excel file...', 'info');
  
  try {
    const data = await readExcelFile(file);
    await processImportedGrades(data);
  } catch (error) {
    console.error('Error importing Excel:', error);
    showDoctorToast('❌ Error importing Excel file: ' + error.message, 'error');
  } finally {
    // إعادة تعيين input الملف
    e.target.value = '';
  }
});

// قراءة ملف Excel
function readExcelFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // قراءة أول ورقة (Grades)
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });
        
        resolve(jsonData);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
}

// معالجة الدرجات المستوردة
async function processImportedGrades(excelData) {
  if (!excelData || excelData.length < 5) {
    showDoctorToast('Invalid Excel file format', 'error');
    return;
  }
  
  showDoctorToast('Processing imported grades...', 'info');
  
  try {
    // طباعة هيكل الملف للتصحيح
    console.log('📊 Excel file structure:');
    console.log('Total rows:', excelData.length);
    console.log('First 5 rows:');
    for (let i = 0; i < Math.min(5, excelData.length); i++) {
      console.log(`Row ${i}:`, excelData[i]);
    }
    
    // البحث عن صف الرؤوس (header row)
    let headerRowIndex = -1;
    
    // استراتيجية البحث: ابحث عن الصف الذي يحتوي على "Student ID" و "Student Name"
    for (let i = 0; i < Math.min(20, excelData.length); i++) {
      const row = excelData[i];
      if (!row || !Array.isArray(row)) continue;
      
      // تحويل الصف إلى نص للبحث
      const rowText = row.map(cell => String(cell || '')).join(' ').toLowerCase();
      
      if (rowText.includes('student id') && rowText.includes('student name')) {
        headerRowIndex = i;
        console.log(`✅ Found header at row ${i}:`, row);
        break;
      }
    }
    
    // إذا لم يتم العثور، جرب طريقة أخرى
    if (headerRowIndex === -1) {
      for (let i = 0; i < Math.min(20, excelData.length); i++) {
        const row = excelData[i];
        if (!row || !Array.isArray(row) || row.length < 3) continue;
        
        // تحقق من وجود أرقام في العمود الأول ورموز في العمودين الثاني والثالث
        const col1 = String(row[0] || '');
        const col2 = String(row[1] || '');
        const col3 = String(row[2] || '');
        
        if (col1.includes('#') || col1.includes('🔢') || 
            col2.includes('ID') || col2.includes('🆔') ||
            col3.includes('Name') || col3.includes('👤')) {
          headerRowIndex = i;
          console.log(`✅ Found header at row ${i} (method 2):`, row);
          break;
        }
      }
    }
    
    if (headerRowIndex === -1) {
      showDoctorToast('Could not find header row in Excel file. Make sure the file has "Student ID" and "Student Name" columns.', 'error');
      return;
    }
    
    // تحديد مكان بداية البيانات (بعد الرأس بصف واحد)
    const dataStartRow = headerRowIndex + 1;
    
    // إنشاء خريطة للطلاب
    const studentMap = {};
    currentDepartmentStudents.forEach(s => {
      studentMap[s.student_id] = s;
      studentMap[s.name.toLowerCase()] = s;
      studentMap[s.id] = s;
    });
    
    console.log(`📝 Looking for data from row ${dataStartRow} to ${excelData.length - 1}`);
    
    const gradesToUpdate = [];
    let successCount = 0;
    let errorCount = 0;
    let skippedCount = 0;
    
    // قراءة البيانات
    for (let i = dataStartRow; i < excelData.length; i++) {
      const row = excelData[i];
      
      // توقف إذا وصلنا لنهاية البيانات
      if (!row || !Array.isArray(row) || row.length < 3) {
        console.log(`Row ${i}: Invalid or empty row, stopping`);
        break;
      }
      
      // استخراج البيانات
      const rowNum = row[0]; // العمود الأول (قد يكون رقم أو رمز)
      const studentId = row[1] ? String(row[1]).trim() : '';
      const studentName = row[2] ? String(row[2]).trim() : '';
      
      // توقف إذا وصلنا لصف فارغ أو خط فاصل
      if (!studentId || !studentName || 
          studentId.includes('──') || studentId.includes('══') ||
          studentName.includes('──') || studentName.includes('══') ||
          studentId.includes('Total') || studentName.includes('Statistics')) {
        console.log(`Row ${i}: Reached separator or end of data`);
        break;
      }
      
      // استخراج الدرجات (قد تكون في أعمدة مختلفة)
      let midterm = 0, oral = 0, practical = 0, attendance = 0, assignment = 0;
      
      // محاولة استخراج الدرجات من الأعمدة المختلفة
      if (row.length > 3) midterm = parseFloat(row[3]) || 0;
      if (row.length > 4) oral = parseFloat(row[4]) || 0;
      if (row.length > 5) practical = parseFloat(row[5]) || 0;
      if (row.length > 6) attendance = parseFloat(row[6]) || 0;
      if (row.length > 7) assignment = parseFloat(row[7]) || 0;
      
      console.log(`Row ${i}: ID=${studentId}, Name=${studentName}, Grades=${midterm},${oral},${practical},${attendance},${assignment}`);
      
      // تنظيف الـ ID من أي رموز غير رقمية
      const cleanId = studentId.replace(/[^0-9]/g, '');
      
      // البحث عن الطالب
      let student = null;
      
      // البحث بالـ ID النظيف
      if (cleanId) {
        student = studentMap[cleanId];
      }
      
      // البحث بالـ ID الأصلي
      if (!student && studentId) {
        student = studentMap[studentId];
      }
      
      // البحث بالاسم
      if (!student && studentName) {
        const cleanName = studentName.toLowerCase().trim();
        
        // تطابق تام
        student = studentMap[cleanName];
        
        // تطابق جزئي إذا لم يتم العثور
        if (!student) {
          for (const s of currentDepartmentStudents) {
            if (s.name.toLowerCase().includes(cleanName) || cleanName.includes(s.name.toLowerCase())) {
              student = s;
              console.log(`Found partial match: "${cleanName}" matches "${s.name}"`);
              break;
            }
          }
        }
      }
      
      if (!student) {
        console.warn(`❌ Student not found: ${studentName} (${studentId})`);
        errorCount++;
        continue;
      }
      
      // التحقق من صحة الدرجات
      if (midterm > 10 || oral > 5 || practical > 20 || attendance > 5 || assignment > 10) {
        console.warn(`⚠️ Grades exceed maximum for ${student.name}:`, {midterm, oral, practical, attendance, assignment});
        skippedCount++;
        continue;
      }
      
      gradesToUpdate.push({
        student_id: student.id,
        subject_id: currentSubject.id,
        doctor_id: currentDoctor.id,
        midterm,
        oral,
        practical,
        attendance,
        assignment
      });
      
      successCount++;
    }
    
    console.log(`📊 Results: ${successCount} found, ${errorCount} not found, ${skippedCount} skipped`);
    
    if (gradesToUpdate.length === 0) {
      showDoctorToast(`No valid grades found. Found ${successCount} students, ${errorCount} not recognized.`, 'warning');
      return;
    }
    
    showDoctorToast(`Saving ${gradesToUpdate.length} grades...`, 'info');
    
    // حفظ جميع الدرجات
    let savedCount = 0;
    const errors = [];
    
    for (const gradeData of gradesToUpdate) {
      try {
        const saved = await saveSingleGrade(gradeData);
        if (saved) {
          savedCount++;
        } else {
          errors.push(`Failed to save grade for student ID: ${gradeData.student_id}`);
        }
      } catch (err) {
        errors.push(err.message);
      }
    }
    
    // إعادة تحميل البيانات
    await loadDoctorGrades();
    await loadSubjectStats(currentSubject.id);
    renderSubjectStudents();
    
    // عرض نتيجة الاستيراد
    const message = `
      ✅ Successfully imported ${savedCount} of ${gradesToUpdate.length} grades<br>
      ⚠️ Skipped (exceeded limits): ${skippedCount}<br>
      ❌ Students not found: ${errorCount}
    `;
    
    showDoctorToast(message, savedCount > 0 ? 'success' : 'error');
    
  } catch (error) {
    console.error('❌ Error processing grades:', error);
    showDoctorToast('❌ Error processing grades: ' + error.message, 'error');
  }
}


// دالة لفحص ملف Excel قبل الاستيراد
function previewExcelFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // قراءة أول ورقة
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // تحويل إلى JSON مع خيارات أفضل
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { 
          header: 1, 
          defval: '',
          blankrows: false 
        });
        
        console.log('📋 Excel preview:');
        console.log('Sheet name:', firstSheetName);
        console.log('Total rows:', jsonData.length);
        console.log('First 10 rows:', jsonData.slice(0, 10));
        
        resolve(jsonData);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
}

// دالة مساعدة لحفظ درجة واحدة
async function saveSingleGrade(gradeData) {
  try {
    const token = localStorage.getItem('doctorToken');
    
    const response = await fetch('/api/grades', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(gradeData)
    });
    
    const result = await response.json();
    
    if (!response.ok) {
      console.error('Save grade error:', result);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error saving grade:', error);
    return false;
  }
}

// دالة لتنزيل نموذج Excel (بدون بيانات)
function downloadExcelTemplate() {
  if (!currentSubject) {
    showDoctorToast('Please select a subject first', 'warning');
    return;
  }
  
  const wb = XLSX.utils.book_new();
  
  // إنشاء ورقة نموذج
  const templateData = [
    ['📋 TRAXA SYSTEM MANAGEMENT - GRADE SHEET TEMPLATE'],
    ['═══════════════════════════════════════════════════════════════════════════════'],
    [],
    ['📁 SUBJECT INFORMATION:'],
    ['───────────────────────────────────────────────────'],
    ['Subject Code:', currentSubject.code || 'N/A'],
    ['Subject Name:', currentSubject.name],
    ['Level:', currentSubject.level],
    ['Department:', currentSubject.department],
    ['Semester:', currentSubject.semester === 1 ? 'First Semester' : 'Second Semester'],
    ['Doctor:', currentDoctor?.name || 'N/A'],
    ['───────────────────────────────────────────────────'],
    [],
    ['📊 STUDENT GRADES TABLE:'],
    [],
    ['🔢 #', '🆔 Student ID', '👤 Student Name', '📝 Mid(10)', '🗣️ Oral(5)', '🔬 Prac(20)', '📋 Att(5)', '📚 Assgn(10)', '🎯 Total', '✅ Status', '📌 Notes'],
    ['─────', '───────────────', '──────────────────────────────', '─────────', '────────', '──────────', '────────', '──────────', '──────', '──────', '────────────'],
  ];
  
  // إضافة صفوف للطلاب (20 صف فارغ)
  for (let i = 1; i <= 20; i++) {
    templateData.push([i, '', '', '', '', '', '', '', '', '', '']);
  }
  
  templateData.push(['─────', '───────────────', '──────────────────────────────', '─────────', '────────', '──────────', '────────', '──────────', '──────', '──────', '────────────']);
  templateData.push([]);
  templateData.push(['📝 IMPORTANT INSTRUCTIONS:']);
  templateData.push(['───────────────────────────────────────────────────']);
  templateData.push(['1. Fill in the student grades in columns D through H']);
  templateData.push(['2. Maximum values: Midterm=10, Oral=5, Practical=20, Attendance=5, Assignment=10']);
  templateData.push(['3. Do NOT edit the #, Student ID, Student Name columns']);
  templateData.push(['4. Total and Status will be calculated automatically when imported']);
  templateData.push(['5. Save the file and use "Import Excel" to upload']);
  templateData.push(['───────────────────────────────────────────────────']);
  templateData.push([]);
  templateData.push(['✨ TRAXA System Management - Excellence in Education ✨']);
  
  const ws = XLSX.utils.aoa_to_sheet(templateData);
  
  // تنسيق الأعمدة
  ws['!cols'] = [
    { wch: 6 }, { wch: 18 }, { wch: 35 }, { wch: 12 }, { wch: 10 },
    { wch: 12 }, { wch: 10 }, { wch: 12 }, { wch: 8 }, { wch: 8 }, { wch: 25 }
  ];
  
  // دمج خلايا العناوين
  ws['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 10 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 10 } },
    { s: { r: 3, c: 0 }, e: { r: 3, c: 10 } },
    { s: { r: 4, c: 0 }, e: { r: 4, c: 10 } },
    { s: { r: 12, c: 0 }, e: { r: 12, c: 10 } },
    { s: { r: 14, c: 0 }, e: { r: 14, c: 10 } },
    { s: { r: 15 + 20, c: 0 }, e: { r: 15 + 20, c: 10 } }
  ];
  
  XLSX.utils.book_append_sheet(wb, ws, 'Template');
  
  const fileName = `Grades_Template_${currentSubject.code}.xlsx`;
  XLSX.writeFile(wb, fileName);
  
  showDoctorToast('📋 Professional template downloaded successfully!', 'success');
}
// تحسين دالة renderSubjectStudents لعرض الدرجات بشكل أفضل
function renderSubjectStudents() {
  const container = document.getElementById('subjectStudentsList');
  if (!container || !currentSubject) return;
  
  if (currentDepartmentStudents.length === 0) {
    container.innerHTML = '<p class="text-center text-gray-400 py-8">No students found in this department</p>';
    return;
  }
  
  // ترتيب الطلاب أبجدياً
  const sortedStudents = [...currentDepartmentStudents].sort((a, b) => a.name.localeCompare(b.name));
  
  let html = `
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="bg-purple-600/30">
            <th class="p-3 text-left">Student Name</th>
            <th class="p-3 text-left">Student ID</th>
            <th class="p-3 text-center">Midterm (10)</th>
            <th class="p-3 text-center">Oral (5)</th>
            <th class="p-3 text-center">Practical (20)</th>
            <th class="p-3 text-center">Attendance (5)</th>
            <th class="p-3 text-center">Assignment (10)</th>
            <th class="p-3 text-center">Total (50)</th>
            <th class="p-3 text-center">Status</th>
            <th class="p-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-white/10">
  `;
  
  sortedStudents.forEach(student => {
    // البحث عن درجة الطالب في هذه المادة
    const grade = subjectGrades.find(g => 
      g.student_id === student.id && 
      g.subject_id === currentSubject.id
    ) || {
      midterm: 0,
      oral: 0,
      practical: 0,
      attendance: 0,
      assignment: 0,
      total: 0
    };
    
    const total = grade.midterm + grade.oral + grade.practical + grade.attendance + grade.assignment;
    const status = total >= 25 ? '🟢 Pass' : '🔴 Fail';
    const statusClass = total >= 25 ? 'text-green-400' : 'text-red-400';
    const bgClass = total >= 25 ? 'bg-green-600/20' : 'bg-red-600/20';
    
    html += `
      <tr class="hover:bg-white/5">
        <td class="p-3 font-medium">${student.name}</td>
        <td class="p-3 font-mono text-sm">${student.student_id}</td>
        <td class="p-3 text-center ${grade.midterm > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.midterm.toFixed(1)}</td>
        <td class="p-3 text-center ${grade.oral > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.oral.toFixed(1)}</td>
        <td class="p-3 text-center ${grade.practical > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.practical.toFixed(1)}</td>
        <td class="p-3 text-center ${grade.attendance > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.attendance.toFixed(1)}</td>
        <td class="p-3 text-center ${grade.assignment > 0 ? 'text-green-400' : 'text-gray-400'}">${grade.assignment.toFixed(1)}</td>
        <td class="p-3 text-center font-bold ${statusClass}">${total.toFixed(1)}</td>
        <td class="p-3 text-center"><span class="px-2 py-1 rounded-full text-xs ${bgClass} ${statusClass}">${status}</span></td>
        <td class="p-3 text-center">
          <button onclick="openGradeModal(${student.id}, '${student.name}', ${grade.id || 0})" 
                  class="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm">
            <i class="fas fa-edit mr-1"></i> Edit
          </button>
        </td>
      </tr>
    `;
  });
  
  html += `</tbody></table></div>`;
  container.innerHTML = html;
}

// ============================================
// CUSTOM CONFIRMATION MODAL للدكتور
// ============================================

let doctorConfirmationCallback = null;

// عرض نافذة التأكيد المخصصة للدكتور
function showDoctorConfirmationModal(options) {
  const {
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    icon = 'fa-exclamation-triangle',
    iconColor = 'text-yellow-400',
    requireComment = false,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    onConfirm,
    onCancel
  } = options;

  // التحقق من وجود عناصر المودال
  const modal = document.getElementById('doctorConfirmationModal');
  if (!modal) {
    console.error('Doctor confirmation modal not found');
    if (confirm(message)) {
      if (onConfirm) onConfirm('');
    }
    return;
  }

  // تعيين العنوان والرسالة
  const titleEl = document.getElementById('doctorConfirmationTitle');
  const messageEl = document.getElementById('doctorConfirmationMessage');
  const iconElement = document.getElementById('doctorConfirmationIcon');
  const commentSection = document.getElementById('doctorConfirmationCommentSection');
  const commentInput = document.getElementById('doctorConfirmationComment');
  const commentError = document.getElementById('doctorCommentError');
  const confirmBtn = document.getElementById('doctorConfirmActionBtn');
  const cancelBtn = document.getElementById('doctorConfirmCancelBtn');

  if (titleEl) titleEl.textContent = title;
  if (messageEl) messageEl.textContent = message;
  
  // تعيين الأيقونة
  if (iconElement) {
    iconElement.className = `fas ${icon} text-5xl ${iconColor}`;
  }
  
  // إظهار أو إخفاء قسم التعليق
  if (commentSection) {
    if (requireComment) {
      commentSection.classList.remove('hidden');
      if (commentInput) commentInput.value = '';
      if (commentError) commentError.classList.add('hidden');
    } else {
      commentSection.classList.add('hidden');
    }
  }
  
  // تعيين أزرار التأكيد والإلغاء
  if (confirmBtn) {
    confirmBtn.innerHTML = `<i class="fas fa-check mr-2"></i> ${confirmText}`;
  }
  if (cancelBtn) {
    cancelBtn.innerHTML = `<i class="fas fa-times mr-2"></i> ${cancelText}`;
  }
  
  // حفظ callback
  doctorConfirmationCallback = onConfirm;
  
  // إظهار المودال
  modal.classList.remove('hidden');
  
  // إضافة تأثير ظهور
  const modalContent = document.getElementById('doctorConfirmationModalContent');
  if (modalContent) {
    setTimeout(() => {
      modalContent.classList.remove('scale-95');
      modalContent.classList.add('scale-100');
    }, 10);
  }
  
  // تعيين حدث الإلغاء
  if (cancelBtn) {
    const newCancelBtn = cancelBtn.cloneNode(true);
    cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);
    
    newCancelBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      if (modalContent) {
        modalContent.classList.add('scale-95');
        modalContent.classList.remove('scale-100');
      }
      if (onCancel) onCancel();
    });
  }
  
  // تعيين حدث التأكيد
  const newConfirmBtn = document.getElementById('doctorConfirmActionBtn');
  if (newConfirmBtn) {
    const cloneConfirmBtn = newConfirmBtn.cloneNode(true);
    newConfirmBtn.parentNode.replaceChild(cloneConfirmBtn, newConfirmBtn);
    
    cloneConfirmBtn.addEventListener('click', () => {
      const comment = document.getElementById('doctorConfirmationComment')?.value.trim() || '';
      const commentError = document.getElementById('doctorCommentError');
      
      if (requireComment && !comment) {
        if (commentError) commentError.classList.remove('hidden');
        return;
      }
      
      modal.classList.add('hidden');
      if (modalContent) {
        modalContent.classList.add('scale-95');
        modalContent.classList.remove('scale-100');
      }
      
      if (doctorConfirmationCallback) {
        doctorConfirmationCallback(comment);
      }
    });
  }
}

// ============================================
// CUSTOM TOAST للدكتور
// ============================================

function showDoctorToast(message, type = 'success', duration = 5000) {
  const toast = document.getElementById('doctorCustomToast');
  const msg = document.getElementById('doctorCustomToastMessage');
  const icon = document.getElementById('doctorCustomToastIcon');

  if (!toast || !msg || !icon) {
    console.error('Doctor toast elements not found');
    alert(message);
    return;
  }

  msg.innerHTML = message;

  if (type === 'success') {
    icon.className = 'fas fa-check-circle text-green-400 text-2xl';
  } else if (type === 'error') {
    icon.className = 'fas fa-exclamation-circle text-red-400 text-2xl';
  } else if (type === 'warning') {
    icon.className = 'fas fa-exclamation-triangle text-yellow-400 text-2xl';
  } else {
    icon.className = 'fas fa-info-circle text-blue-400 text-2xl';
  }

  toast.classList.remove('hidden');
  
  // إضافة تأثير ظهور
  toast.style.transform = 'translateX(100%)';
  setTimeout(() => {
    toast.style.transform = 'translateX(0)';
    toast.style.transition = 'transform 0.3s ease';
  }, 10);

  // إخفاء التوست بعد المدة المحددة
  setTimeout(() => {
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 300);
  }, duration);
}

// إغلاق المودال عند الضغط على ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('doctorConfirmationModal');
    if (modal && !modal.classList.contains('hidden')) {
      modal.classList.add('hidden');
      const modalContent = document.getElementById('doctorConfirmationModalContent');
      if (modalContent) {
        modalContent.classList.add('scale-95');
        modalContent.classList.remove('scale-100');
      }
    }
  }
    if (e.key === 'Escape') {
    const modal = document.getElementById('gradeModal');
    if (!modal.classList.contains('hidden')) {
      closeGradeModal();
    }
  }
  
  // Ctrl+Enter للحفظ
  if (e.ctrlKey && e.key === 'Enter') {
    const modal = document.getElementById('gradeModal');
    if (!modal.classList.contains('hidden')) {
      document.getElementById('gradeForm').dispatchEvent(new Event('submit'));
    }
  }
});

// تحسين التنقل بين الحقول
function setupGradeModalNavigation() {
  const inputs = [
    'gradeMidterm',
    'gradeOral',
    'gradePractical',
    'gradeAttendance',
    'gradeAssignment'
  ];
  
  inputs.forEach((id, index) => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (index < inputs.length - 1) {
            document.getElementById(inputs[index + 1]).focus();
          } else {
            document.getElementById('gradeForm').dispatchEvent(new Event('submit'));
          }
        }
      });
    }
  });
}


let activeSessionsSyncInterval = null;
let lastSyncTimestamp = Date.now();

// بدء مراقبة الجلسات النشطة
function startActiveSessionsSync() {
  if (activeSessionsSyncInterval) clearInterval(activeSessionsSyncInterval);
  
  // تحديث كل 5 ثواني
  activeSessionsSyncInterval = setInterval(async () => {
    await syncActiveSessions();
  }, 5000);
  
  // تحديث فوري أول مرة
  setTimeout(syncActiveSessions, 500);
}

// مزامنة الجلسات النشطة مع السيرفر
async function syncActiveSessions() {
  if (!currentDoctor) return;
  
  try {
    const token = localStorage.getItem('doctorToken');
    const response = await fetch(`/api/active-sessions/doctor/${currentDoctor.id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (response.ok) {
      const serverSessions = await response.json();
      
      // تحديث activeSessions في الذاكرة
      const updated = [];
      serverSessions.forEach(serverSession => {
        const existing = activeSessions.find(s => s.session_id === serverSession.sessionId);
        if (existing) {
          updated.push(existing);
        } else {
          // إنشاء جلسة جديدة من بيانات السيرفر
          const lecture = doctorLectures.find(l => l.id === serverSession.lectureId);
          if (lecture) {
            updated.push({
              id: updated.length + 1,
              session_id: serverSession.sessionId,
              lecture_id: serverSession.lectureId,
              date: new Date(serverSession.startTime).toISOString().split('T')[0],
              start_time: new Date(serverSession.startTime).toLocaleTimeString(),
              subject_name: serverSession.subjectName || lecture.subject_name,
              level: serverSession.level || lecture.level,
              department: serverSession.department || lecture.department,
              attendees: 0,
              activeDevices: serverSession.activeDevices?.length || 1,
              lastSync: Date.now()
            });
          }
        }
      });
      
      // مقارنة الجلسات
      const hasChanges = JSON.stringify(activeSessions.map(s => s.session_id).sort()) !== 
                         JSON.stringify(updated.map(s => s.session_id).sort());
      
      if (hasChanges) {
        console.log('🔄 Active sessions changed, updating UI...');
        activeSessions = updated;
        saveSessionsToStorage();
        
        // تحديث واجهة المستخدم
        renderActiveSessions();
        renderWeeklySchedule();
        document.getElementById('activeSessions').textContent = activeSessions.length;
        
        // إظهار إشعار بالتغيير
        if (updated.length > activeSessions.length) {
          showDoctorToast('🔄 New active session detected', 'info');
        } else if (updated.length < activeSessions.length) {
          showDoctorToast('🔄 Session ended on another device', 'warning');
        }
      }
      
      lastSyncTimestamp = Date.now();
    }
  } catch (error) {
    console.error('Error syncing active sessions:', error);
  }
  // تحديث مؤشر التزامن
const syncIndicator = document.getElementById('syncIndicator');
if (syncIndicator) {
  syncIndicator.innerHTML = `<i class="fas fa-check-circle text-green-400"></i> Synced ${new Date().toLocaleTimeString()}`;
  setTimeout(() => {
    syncIndicator.innerHTML = `<i class="fas fa-sync-alt"></i> Synced`;
  }, 3000);
}
}


// ============================================
// IMPROVED SESSION SYNC WITH REAL-TIME UPDATES
// ============================================

let syncInProgress = false;

// دالة محسنة لمزامنة الجلسات
async function syncActiveSessions(showNotification = true) {
  if (syncInProgress) return;
  syncInProgress = true;
  
  if (!currentDoctor) {
    syncInProgress = false;
    return;
  }
  
  try {
    const token = localStorage.getItem('doctorToken');
    const response = await fetch(`/api/active-sessions/doctor/${currentDoctor.id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (response.ok) {
      const serverSessions = await response.json();
      
      // إنشاء خريطة للجلسات على السيرفر
      const serverSessionMap = new Map();
      serverSessions.forEach(s => serverSessionMap.set(s.sessionId, s));
      
      // إنشاء خريطة للجلسات المحلية
      const localSessionMap = new Map();
      activeSessions.forEach(s => localSessionMap.set(s.session_id, s));
      
      // الجلسات الجديدة (موجودة على السيرفر فقط)
      const newSessions = [];
      serverSessions.forEach(serverSession => {
        if (!localSessionMap.has(serverSession.sessionId)) {
          const lecture = doctorLectures.find(l => l.id === serverSession.lectureId);
          if (lecture) {
            newSessions.push({
              id: activeSessions.length + newSessions.length + 1,
              session_id: serverSession.sessionId,
              lecture_id: serverSession.lectureId,
              date: new Date(serverSession.startTime).toISOString().split('T')[0],
              start_time: new Date(serverSession.startTime).toLocaleTimeString(),
              subject_name: serverSession.subjectName || lecture.subject_name,
              level: serverSession.level || lecture.level,
              department: serverSession.department || lecture.department,
              attendees: 0,
              activeDevices: serverSession.activeDevices?.length || 1,
              lastSync: Date.now()
            });
          }
        }
      });
      
      // الجلسات المنتهية (موجودة محلياً فقط)
      const endedSessions = [];
      activeSessions.forEach(localSession => {
        if (!serverSessionMap.has(localSession.session_id)) {
          endedSessions.push(localSession);
        }
      });
      
      // تحديث الجلسات المحلية
      const updatedSessions = activeSessions.filter(s => serverSessionMap.has(s.session_id));
      updatedSessions.push(...newSessions);
      
      // ترتيب الجلسات
      updatedSessions.sort((a, b) => new Date(b.start_time) - new Date(a.start_time));
      
      // التحقق من وجود تغيير
      const hasChanges = newSessions.length > 0 || endedSessions.length > 0;
      
      if (hasChanges) {
        console.log('🔄 Session changes detected:', {
          new: newSessions.length,
          ended: endedSessions.length
        });
        
        // تحديث activeSessions
        activeSessions = updatedSessions;
        saveSessionsToStorage();
        
        // تحديث واجهة المستخدم
        renderActiveSessions();
        renderWeeklySchedule();
        document.getElementById('activeSessions').textContent = activeSessions.length;
        
        // إظهار الإشعارات
        if (showNotification) {
          if (newSessions.length > 0) {
            newSessions.forEach(session => {
              showDoctorToast(`🆕 New session: ${session.subject_name}`, 'info');
            });
          }
          
          if (endedSessions.length > 0) {
            endedSessions.forEach(session => {
              showDoctorToast(`🔴 Session ended: ${session.subject_name}`, 'warning');
            });
          }
        }
      }
      
      // تحديث مؤشر التزامن
      updateSyncIndicator();
    }
  } catch (error) {
    console.error('Error syncing active sessions:', error);
  } finally {
    syncInProgress = false;
  }
}

// تحديث مؤشر التزامن
function updateSyncIndicator() {
  const syncIndicator = document.getElementById('syncIndicator');
  if (syncIndicator) {
    syncIndicator.innerHTML = `<i class="fas fa-check-circle text-green-400"></i> Synced ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}`;
    
    // إعادة تعيين النص بعد 3 ثواني
    clearTimeout(window.syncIndicatorTimeout);
    window.syncIndicatorTimeout = setTimeout(() => {
      syncIndicator.innerHTML = `<i class="fas fa-sync-alt"></i> Live Sync`;
    }, 3000);
  }
}

// بدء المزامنة السريعة (كل ثانيتين)
function startFastSync() {
  if (activeSessionsSyncInterval) clearInterval(activeSessionsSyncInterval);
  
  // مزامنة فورية أولاً
  syncActiveSessions(true);
  
  // ثم كل ثانيتين
  activeSessionsSyncInterval = setInterval(() => {
    syncActiveSessions(false);
  }, 2000);
}
// ============================================
// LOAD ATTENDANCE DATA FROM SERVER
// ============================================

// تحميل بيانات الحضور لجلسة معينة
async function loadAttendanceDataForSession(sessionId) {
  try {
    const token = localStorage.getItem('doctorToken');
    const response = await fetch(`/api/attendance-session-data/${sessionId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      return data;
    }
  } catch (error) {
    console.error('Error loading attendance data:', error);
  }
  
  return { records: [], pending: [] };
}

// تحميل بيانات الحضور لجميع الجلسات النشطة
async function loadAllAttendanceData() {
  const sessionsData = {};
  
  for (const session of activeSessions) {
    const data = await loadAttendanceDataForSession(session.session_id);
    sessionsData[session.session_id] = data;
    
    // تخزين محلياً للاستخدام
    localStorage.setItem(`attendance_${session.session_id}`, JSON.stringify(data));
  }
  
  return sessionsData;
}



// تحديث دالة toggleStudentsList لاستخدام بيانات السيرفر
const originalToggleStudentsList = toggleStudentsList;
toggleStudentsList = async function(sessionId, lectureId) {
  const listDiv = document.getElementById(`students-list-${lectureId}`);
  
  if (listDiv.classList.contains('hidden')) {
    // تحميل أحدث البيانات من السيرفر
    const data = await loadAttendanceDataForSession(sessionId);
    localStorage.setItem(`attendance_${sessionId}`, JSON.stringify(data));
    
    const lecture = doctorLectures.find(l => l.id === lectureId);
    if (!lecture) return;
    
    const subjectStudents = students.filter(s => 
      s.level === lecture.level && 
      s.department === lecture.department
    );
    
    const sortedStudents = [...subjectStudents].sort((a, b) => {
      const numA = parseInt(a.student_id.replace(/[^0-9]/g, '')) || 0;
      const numB = parseInt(b.student_id.replace(/[^0-9]/g, '')) || 0;
      return numA - numB;
    });
    
    let tableHTML = `
      <table class="w-full text-sm">
        <thead>
          <tr class="text-xs text-gray-300 border-b border-white/10">
            <th class="p-2 text-left">Student ID</th>
            <th class="p-2 text-left">Name</th>
            <th class="p-2 text-center">Status</th>
            <th class="p-2 text-center">Last Update</th>
          </tr>
        </thead>
        <tbody>
    `;
    
    sortedStudents.forEach(student => {
      const record = data.records?.find(r => r.studentId === student.id);
      const pending = data.pending?.find(p => p.studentId === student.id);
      
      let status = '❌ Absent';
      let statusClass = 'text-red-400';
      let lastUpdate = '-';
      
      if (record?.confirmed) {
        status = '✅ Confirmed';
        statusClass = 'text-green-400';
        lastUpdate = record.confirmedAt || '-';
      } else if (pending) {
        status = '⏳ Pending';
        statusClass = 'text-yellow-400';
        lastUpdate = pending.detectedAt || '-';
      }
      
      tableHTML += `
        <tr class="border-b border-white/5 hover:bg-white/5">
          <td class="p-2 font-mono text-xs">${student.student_id}</td>
          <td class="p-2">${student.name}</td>
          <td class="p-2 text-center ${statusClass}">${status}</td>
          <td class="p-2 text-center text-xs text-gray-400">${lastUpdate}</td>
        </tr>
      `;
    });
    
    tableHTML += `</tbody></table>`;
    listDiv.innerHTML = tableHTML;
    listDiv.classList.remove('hidden');
  } else {
    listDiv.classList.add('hidden');
  }
};

// تحديث دالة confirmPendingStudent لإرسال التحديث للسيرفر
const originalConfirmPendingStudent = confirmPendingStudent;
confirmPendingStudent = async function(lectureId, sessionId, studentId, confirm) {
  try {
    const stored = localStorage.getItem(`attendance_${sessionId}`);
    if (!stored) return;
    
    const attendanceData = JSON.parse(stored);
    const token = localStorage.getItem('doctorToken');
    
    const recordIndex = attendanceData.records.findIndex(r => r.studentId === studentId);
    if (recordIndex === -1) return;
    
    if (confirm) {
      attendanceData.records[recordIndex].confirmed = true;
      attendanceData.records[recordIndex].status = 'confirmed';
      attendanceData.records[recordIndex].confirmedAt = new Date().toLocaleTimeString();
      attendanceData.records[recordIndex].confirmedByQR = false;
      attendanceData.pending = attendanceData.pending.filter(p => p.studentId !== studentId);
    } else {
      attendanceData.records[recordIndex].confirmed = false;
      attendanceData.records[recordIndex].status = 'absent';
      attendanceData.pending = attendanceData.pending.filter(p => p.studentId !== studentId);
    }
    
    // حفظ محلياً
    localStorage.setItem(`attendance_${sessionId}`, JSON.stringify(attendanceData));
    
    // مزامنة مع السيرفر
    await fetch(`${API_URL}/attendance-session-data/${sessionId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        records: attendanceData.records,
        pending: attendanceData.pending,
        lastUpdate: new Date().toISOString()
      })
    });
    
    // تحديث العرض
    toggleStudentsList(sessionId, lectureId);
    renderActiveSessions();
    
    showDoctorToast(confirm ? 'Student confirmed' : 'Student rejected', confirm ? 'success' : 'warning');
    
  } catch (error) {
    console.error('Error confirming pending:', error);
    showDoctorToast('Error updating student status', 'error');
  }
};

// ============================================
// LOAD REPORTS FROM SERVER WITH REAL-TIME SYNC
// ============================================

let reportsSyncInterval = null;
let lastReportsSync = 0;

// تحميل التقارير من السيرفر (مع دمج المحلي)
async function loadAttendanceReports(forceRefresh = false) {
  if (!currentDoctor) return [];
  
  try {
    const token = localStorage.getItem('doctorToken');
    
    // محاولة التحميل من السيرفر
    console.log('📡 Fetching reports from server...');
    const response = await fetch(`/api/attendance-reports/doctor/${currentDoctor.id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    let serverReports = [];
    if (response.ok) {
      serverReports = await response.json();
      console.log(`✅ Loaded ${serverReports.length} reports from server`);
    } else {
      console.warn('⚠️ Could not load reports from server, using local only');
    }
    
    // تحميل التقارير المحلية
    const localReports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
    console.log(`📁 Local reports: ${localReports.length}`);
    
    // دمج التقارير (السيرفر له الأولوية)
    const reportMap = new Map();
    
    // أولاً: إضافة تقارير السيرفر
    serverReports.forEach(report => {
      reportMap.set(report.sessionId, {
        ...report,
        source: 'server',
        synced: true
      });
    });
    
    // ثانياً: إضافة التقارير المحلية (إذا لم تكن موجودة في السيرفر)
    localReports.forEach(report => {
      if (!reportMap.has(report.sessionId)) {
        reportMap.set(report.sessionId, {
          ...report,
          source: 'local',
          synced: false
        });
      }
    });
    
    // تحويل الخريطة إلى مصفوفة
    const allReports = Array.from(reportMap.values());
    
    // ترتيب التقارير من الأحدث إلى الأقدم
    allReports.sort((a, b) => {
      const dateA = new Date(a.date || a.endTime || a.createdAt || 0);
      const dateB = new Date(b.date || b.endTime || b.createdAt || 0);
      return dateB - dateA;
    });
    
    console.log(`📊 Total unique reports: ${allReports.length}`);
    
    // حفظ في localStorage للاستخدام
    localStorage.setItem(`attendance_reports_${currentDoctor.id}`, JSON.stringify(allReports));
    
    return allReports;
    
  } catch (error) {
    console.error('❌ Error loading reports:', error);
    // Fallback to local
    return JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  }
}

// بدء مزامنة التقارير
function startReportsSync() {
  if (reportsSyncInterval) clearInterval(reportsSyncInterval);
  
  // مزامنة أولية
  setTimeout(() => {
    filterReports();
  }, 2000);
  
  // مزامنة كل 10 ثواني
  reportsSyncInterval = setInterval(() => {
    // فقط إذا كان قسم التقارير مفتوحاً
    if (!document.getElementById('reportsSection').classList.contains('hidden')) {
      filterReports(true); // true = silent update بدون إشعار
    }
  }, 10000);
}

// تحديث دالة filterReports لاستخدام التحميل من السيرفر
const originalFilterReports = filterReports;
filterReports = async function(silent = false) {
  const container = document.getElementById('attendanceReportsTable');
  if (!container) return;
  
  if (!silent) {
    showDoctorToast('📡 Loading reports...', 'info');
  }
  
  const reports = await loadAttendanceReports();
  
  // الحصول على قيم الفلاتر
  const subjectId = document.getElementById('reportSubjectFilter')?.value;
  const level = document.getElementById('reportLevelFilter')?.value;
  const date = document.getElementById('reportDateFilter')?.value;
  
  // تطبيق الفلاتر
  let filtered = [...reports];
  
  if (subjectId) {
    filtered = filtered.filter(r => r.lectureId == subjectId);
  }
  
  if (level) {
    filtered = filtered.filter(r => r.level == level);
  }
  
  if (date) {
    filtered = filtered.filter(r => r.date === date);
  }
  
  console.log(`📊 Found ${reports.length} total reports, showing ${filtered.length} after filters`);
  
  // تحديث الإحصائيات
  updateReportStats(filtered, reports);
  
  // عرض التقارير المصفاة
  renderReportsTable(filtered);
  
  if (!silent && filtered.length > 0) {
    showDoctorToast(`✅ Loaded ${filtered.length} reports`, 'success');
  }
}

// بدء مزامنة التقارير عند تحميل لوحة التحكم
const originalSetupUI = setupUI;
setupUI = function() {
  originalSetupUI();
  startReportsSync();
};

// إيقاف المزامنة عند تسجيل الخروج
const originalDoctorLogout = doctorLogout;
doctorLogout = function() {
  if (reportsSyncInterval) {
    clearInterval(reportsSyncInterval);
    reportsSyncInterval = null;
  }
  originalDoctorLogout();
};

// ============================================
// SMART SESSION SYNC - بدون ريفريش
// ============================================

let lastSyncTime = new Date(0).toISOString();


// مزامنة ذكية للجلسات
async function syncActiveSessions(force = false) {
  if (syncInProgress && !force) return;
  syncInProgress = true;
  
  if (!currentDoctor) {
    syncInProgress = false;
    return;
  }
  
  try {
    const token = localStorage.getItem('doctorToken');
    const url = force 
      ? `/api/active-sessions/doctor/${currentDoctor.id}`
      : `/api/active-sessions/doctor/${currentDoctor.id}/updates?lastSync=${encodeURIComponent(lastSyncTime)}`;
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      
      // تحديث وقت آخر مزامنة
      lastSyncTime = data.timestamp || new Date().toISOString();
      
      // إذا كان هناك تحديثات أو طلب强制
      if (force || data.updated) {
        console.log('🔄 Session updates detected, refreshing UI...');
        
        const serverSessions = force ? data : data.sessions;
        
        // تحديث الجلسات المحلية
        const updatedSessions = [];
        
        serverSessions.forEach(serverSession => {
          const existing = activeSessions.find(s => s.session_id === serverSession.sessionId);
          
          if (existing) {
            // تحديث الجلسة الموجودة
            existing.activeDevices = serverSession.activeDevices?.length || 1;
            existing.lastSync = Date.now();
            updatedSessions.push(existing);
          } else {
            // جلسة جديدة
            const lecture = doctorLectures.find(l => l.id === serverSession.lectureId);
            if (lecture) {
              updatedSessions.push({
                id: updatedSessions.length + 1,
                session_id: serverSession.sessionId,
                lecture_id: serverSession.lectureId,
                date: new Date(serverSession.startTime).toISOString().split('T')[0],
                start_time: new Date(serverSession.startTime).toLocaleTimeString(),
                subject_name: serverSession.subjectName || lecture.subject_name,
                level: serverSession.level || lecture.level,
                department: serverSession.department || lecture.department,
                attendees: 0,
                activeDevices: serverSession.activeDevices?.length || 1,
                lastSync: Date.now()
              });
              
              // إظهار إشعار للجلسة الجديدة
              showDoctorToast(`🆕 New session: ${lecture.subject_name} started on another device`, 'info');
            }
          }
        });
        
        // التحقق من الجلسات المنتهية
        const endedSessions = activeSessions.filter(local => 
          !serverSessions.some(server => server.sessionId === local.session_id)
        );
        
        if (endedSessions.length > 0) {
          endedSessions.forEach(session => {
            showDoctorToast(`🔴 Session ended: ${session.subject_name}`, 'warning');
          });
        }
        
        // تحديث القائمة
        activeSessions = updatedSessions;
        saveSessionsToStorage();
        
        // تحديث الواجهة
        renderActiveSessions();
        renderWeeklySchedule();
        document.getElementById('activeSessions').textContent = activeSessions.length;
      }
      
      // تحديث مؤشر المزامنة
      updateSyncIndicator();
    }
  } catch (error) {
    console.error('Error syncing active sessions:', error);
  } finally {
    syncInProgress = false;
  }
}
// ============================================
// تعريف دالة renderReportsTable (إذا لم تكن موجودة)
// ============================================
function renderReportsTable(reports) {
    console.log('Rendering reports table with', reports.length, 'reports');
    
    const container = document.getElementById('attendanceReportsTable');
    if (!container) {
        console.error('Attendance reports table container not found');
        return;
    }
    
    if (!reports || reports.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 bg-slate-800/50 rounded-2xl">
                <i class="fas fa-file-alt text-6xl text-gray-600 mb-4"></i>
                <p class="text-2xl text-gray-400">No attendance reports found</p>
                <p class="text-sm text-gray-500 mt-3">Start a session to generate reports</p>
            </div>
        `;
        return;
    }
    
    // ترتيب التقارير من الأحدث إلى الأقدم
    const sortedReports = [...reports].sort((a, b) => {
        const dateA = new Date(a.date || a.createdAt || 0);
        const dateB = new Date(b.date || b.createdAt || 0);
        return dateB - dateA;
    });
    
    let html = `
        <div class="overflow-x-auto">
            <table class="w-full">
                <thead>
                    <tr class="bg-gradient-to-r from-sky-600 to-blue-600">
                        <th class="p-3 text-left text-sm">#</th>
                        <th class="p-3 text-left text-sm">Date</th>
                        <th class="p-3 text-left text-sm">Subject</th>
                        <th class="p-3 text-left text-sm">Level</th>
                        <th class="p-3 text-left text-sm">Time</th>
                        <th class="p-3 text-center text-sm">Present</th>
                        <th class="p-3 text-center text-sm">Total</th>
                        <th class="p-3 text-center text-sm">Rate</th>
                        <th class="p-3 text-center text-sm">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-white/10">
    `;
    
    sortedReports.forEach((report, index) => {
        const present = report.present || report.confirmed || 0;
        const total = report.totalStudents || 0;
        const rate = total > 0 ? Math.round((present / total) * 100) : 0;
        
        html += `
            <tr class="hover:bg-white/5 transition-colors">
                <td class="p-3 text-sm font-mono">${index + 1}</td>
                <td class="p-3">${report.date || 'N/A'}</td>
                <td class="p-3 font-medium">${report.subjectName || report.subject_name || 'N/A'}</td>
                <td class="p-3">Level ${report.level || 'N/A'}</td>
                <td class="p-3 text-sm">${report.startTime || 'N/A'}</td>
                <td class="p-3 text-center font-bold text-green-400">${present}</td>
                <td class="p-3 text-center">${total}</td>
                <td class="p-3 text-center">
                    <span class="${rate >= 75 ? 'text-green-400' : rate >= 50 ? 'text-yellow-400' : 'text-red-400'}">
                        ${rate}%
                    </span>
                </td>
                <td class="p-3 text-center">
                    <button onclick="viewReportDetails('${report.sessionId || ''}')" 
                            class="px-3 py-1 bg-sky-600 hover:bg-sky-700 rounded-lg text-xs">
                        <i class="fas fa-eye mr-1"></i> View
                    </button>
                </td>
            </tr>
        `;
    });
    
    html += `</tbody></table></div>`;
    container.innerHTML = html;
}
// ============================================
// EXPORT SINGLE REPORT PDF
// ============================================
function exportSingleReportPDF(sessionId) {
  const reports = JSON.parse(localStorage.getItem(`attendance_reports_${currentDoctor.id}`) || '[]');
  const report = reports.find(r => r.sessionId === sessionId);
  
  if (!report) {
    showDoctorToast('Report not found', 'error');
    return;
  }
  
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF('l', 'mm', 'a4'); // Landscape mode
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 10;
  
  // Header
  doc.setFillColor(14, 165, 233);
  doc.rect(0, 0, pageWidth, 30, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Attendance Report', margin, 18);
  
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth - margin, 18, { align: 'right' });
  
  // Report Info
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text(`${report.subjectName || report.subject_name || 'N/A'}`, margin, 40);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Date: ${report.date || 'N/A'}`, margin, 47);
  doc.text(`Time: ${report.startTime || 'N/A'} - ${report.endTime || 'N/A'}`, margin, 54);
  doc.text(`Level: ${report.level || 'N/A'} • Department: ${report.department || 'N/A'}`, margin, 61);
  doc.text(`Doctor: ${report.doctorName || currentDoctor?.name || 'N/A'}`, margin, 68);
  
  // Statistics
  const present = report.students?.filter(s => s.status === 'confirmed').length || 0;
  const pending = report.students?.filter(s => s.status === 'pending').length || 0;
  const absent = report.students?.filter(s => s.status === 'absent').length || 0;
  const total = report.students?.length || 0;
  
  doc.setFillColor(240, 240, 240);
  doc.roundedRect(margin, 75, pageWidth - 2 * margin, 25, 3, 3, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Summary Statistics', margin + 5, 83);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Total Students: ${total}`, margin + 5, 90);
  doc.text(`Present: ${present}`, margin + 60, 90);
  doc.text(`Pending: ${pending}`, margin + 110, 90);
  doc.text(`Absent: ${absent}`, margin + 160, 90);
  doc.text(`Rate: ${total > 0 ? Math.round((present / total) * 100) : 0}%`, margin + 210, 90);
  
  // Students Table
  if (report.students && report.students.length > 0) {
    // ترتيب الطلاب
    const sortedStudents = [...report.students].sort((a, b) => {
      const idA = parseInt((a.student_id || '').replace(/[^0-9]/g, '')) || 0;
      const idB = parseInt((b.student_id || '').replace(/[^0-9]/g, '')) || 0;
      return idA - idB;
    });
    
    const tableData = sortedStudents.map(s => [
      s.student_id || 'N/A',
      s.studentName || s.student_name || 'N/A',
      s.status === 'confirmed' ? 'Present' : (s.status === 'pending' ? 'Pending' : 'Absent'),
      s.confirmedBy || '-'
    ]);
    
    doc.autoTable({
      startY: 110,
      head: [['Student ID', 'Student Name', 'Status', 'Method']],
      body: tableData,
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [14, 165, 233], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [245, 245, 250] },
      margin: { left: margin, right: margin },
      didDrawPage: function(data) {
        // Footer
        doc.setFontSize(7);
        doc.setTextColor(128);
        doc.text(`Page ${data.pageNumber}`, margin, pageHeight - 10);
        doc.text(`© ${new Date().getFullYear()} TRAXA System`, pageWidth / 2, pageHeight - 10, { align: 'center' });
        doc.text(new Date().toLocaleDateString(), pageWidth - margin, pageHeight - 10, { align: 'right' });
      }
    });
  }
  
  // Save
  const filename = `attendance_${report.subjectName || 'report'}_${report.date || Date.now()}.pdf`;
  doc.save(filename);
  
  showDoctorToast('PDF exported successfully', 'success');
}
// ============================================
// إظهار صفحة Settings للدكتور فقط
// ============================================
function showSettingsForDoctor() {
    console.log('🔧 Checking Settings section visibility...');
    
    // التحقق من أن المستخدم الحالي دكتور
    const session = JSON.parse(localStorage.getItem('doctorSession') || '{}');
    const isDoctor = session.userType === 'doctor' || session.role === 'doctor';
    
    console.log('Current user type:', session.userType, 'Is doctor:', isDoctor);
    
    const settingsNavBtn = document.querySelector('[data-section="settings"]');
    const settingsSection = document.getElementById('settingsSection');
    
    if (isDoctor) {
        // إظهار زر Settings في الـ Sidebar
        if (settingsNavBtn) {
            settingsNavBtn.classList.remove('hidden');
            console.log('✅ Settings button shown in sidebar');
        } else {
            console.warn('Settings button not found in DOM');
        }
        
        // إظهار محتوى صفحة Settings
        if (settingsSection) {
            settingsSection.classList.remove('hidden');
            console.log('✅ Settings section content shown');
            
            // تحميل بيانات المعيدين
            setTimeout(() => {
                loadDoctorTAs();
                loadDoctorProfile();
            }, 500);
        } else {
            console.warn('Settings section not found in DOM');
        }
    } else {
        // إخفاء كل حاجة عن المعيد
        if (settingsNavBtn) settingsNavBtn.classList.add('hidden');
        if (settingsSection) settingsSection.classList.add('hidden');
    }
}

// ============================================
// التأكد من وجود عناصر Settings في HTML
// ============================================
function ensureSettingsElements() {
    console.log('🔍 Checking Settings elements in DOM...');
    
    // التحقق من وجود زر Settings في الـ Sidebar
    const settingsBtn = document.querySelector('[data-section="settings"]');
    if (!settingsBtn) {
        console.warn('Settings button not found! Adding it...');
        
        // إضافة زر Settings إذا كان مفقوداً
        const nav = document.querySelector('nav.space-y-2');
        if (nav) {
            const settingsHTML = `
                <button data-section="settings" class="nav-btn w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center gap-3">
                    <i class="fas fa-cog w-6 text-sky-400"></i>
                    <span class="font-medium">Settings</span>
                </button>
            `;
            nav.insertAdjacentHTML('beforeend', settingsHTML);
            console.log('✅ Settings button added to sidebar');
        }
    }
    
    // التحقق من وجود محتوى صفحة Settings
    const settingsSection = document.getElementById('settingsSection');
    if (!settingsSection) {
        console.warn('Settings section not found! Creating it...');
        
        // إنشاء صفحة Settings إذا كانت مفقودة
        const mainContent = document.querySelector('.flex-1.p-8.overflow-y-auto');
        if (mainContent) {
            const settingsHTML = `
                <!-- Settings Section -->
                <div id="settingsSection" class="hidden">
                    <div class="flex justify-between items-center mb-6">
                        <h2 class="text-2xl font-bold">Settings & Management</h2>
                        <span class="px-5 py-3 bg-purple-600/20 text-purple-400 rounded-xl border border-purple-500/30 flex items-center gap-2">
                            <i class="fas fa-shield-alt"></i>
                            <span>TA Management</span>
                        </span>
                    </div>
                    
                    <!-- Doctor Info Card -->
                    <div class="bg-gradient-to-r from-sky-600 to-blue-600 rounded-2xl p-6 mb-8">
                        <div class="flex items-center gap-4">
                            <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                                <i class="fas fa-user-md text-4xl text-white"></i>
                            </div>
                            <div>
                                <h3 class="text-2xl font-bold" id="doctorProfileName">Dr. Name</h3>
                                <p class="text-sm opacity-90 mt-1" id="doctorProfileEmail">email@university.edu</p>
                                <p class="text-xs opacity-75 mt-2" id="doctorProfileId">ID: 1</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Teaching Assistants List -->
                    <div class="mb-8">
                        <h3 class="text-xl font-bold mb-4 flex items-center gap-2">
                            <i class="fas fa-users text-sky-400"></i>
                            Your Teaching Assistants
                        </h3>
                        
                        <div id="taListContainer" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <!-- سيتم تعبئتها ديناميكياً -->
                        </div>
                    </div>
                    
                    <!-- TA Permissions Modal -->
                    <div id="taPermissionsModal" class="fixed inset-0 bg-black/80 flex items-center justify-center z-50 hidden">
                        <div class="bg-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6">
                            <div class="flex justify-between items-center mb-6 sticky top-0 bg-slate-800 pb-4 border-b border-white/10">
                                <div>
                                    <h2 class="text-2xl font-bold text-sky-400">TA Permissions Control</h2>
                                    <p id="taPermissionsName" class="text-sm text-gray-400 mt-1"></p>
                                </div>
                                <button onclick="closeTAPermissionsModal()" class="text-gray-400 hover:text-white text-2xl">&times;</button>
                            </div>
                            
                            <div class="space-y-6">
                                <!-- Navigation Permissions -->
                                <div class="bg-slate-900/50 rounded-xl p-4">
                                    <h3 class="text-lg font-bold mb-3 text-sky-400 flex items-center gap-2">
                                        <i class="fas fa-bars"></i>
                                        Navigation Sidebar
                                    </h3>
                                    <p class="text-xs text-gray-400 mb-3">Control which sections appear in the sidebar</p>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-chart-pie text-sky-400 w-5"></i>
                                                Overview Dashboard
                                            </span>
                                            <input type="checkbox" id="perm_nav_overview" class="w-5 h-5 accent-sky-500">
                                        </label>
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-book text-sky-400 w-5"></i>
                                                Subjects
                                            </span>
                                            <input type="checkbox" id="perm_nav_subjects" class="w-5 h-5 accent-sky-500">
                                        </label>
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-chalkboard-teacher text-sky-400 w-5"></i>
                                                Lectures
                                            </span>
                                            <input type="checkbox" id="perm_nav_lectures" class="w-5 h-5 accent-sky-500">
                                        </label>
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-fingerprint text-sky-400 w-5"></i>
                                                Active Sessions
                                            </span>
                                            <input type="checkbox" id="perm_nav_attendance" class="w-5 h-5 accent-sky-500">
                                        </label>
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-file-alt text-sky-400 w-5"></i>
                                                Attendance Reports
                                            </span>
                                            <input type="checkbox" id="perm_nav_reports" class="w-5 h-5 accent-sky-500">
                                        </label>
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-graduation-cap text-sky-400 w-5"></i>
                                                Student Grades
                                            </span>
                                            <input type="checkbox" id="perm_nav_grading" class="w-5 h-5 accent-sky-500">
                                        </label>
                                    </div>
                                </div>
                                
                                <!-- Attendance Actions -->
                                <div class="bg-slate-900/50 rounded-xl p-4">
                                    <h3 class="text-lg font-bold mb-3 text-green-400 flex items-center gap-2">
                                        <i class="fas fa-calendar-check"></i>
                                        Session Controls
                                    </h3>
                                    <p class="text-xs text-gray-400 mb-3">Control attendance session buttons</p>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-play text-green-400 w-5"></i>
                                                Activate Session
                                            </span>
                                            <input type="checkbox" id="perm_attendance_start" class="w-5 h-5 accent-green-500">
                                        </label>
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-stop text-red-400 w-5"></i>
                                                End Session
                                            </span>
                                            <input type="checkbox" id="perm_attendance_end" class="w-5 h-5 accent-green-500">
                                        </label>
                                    </div>
                                </div>
                                
                                <!-- Reports Permissions -->
                                <div class="bg-slate-900/50 rounded-xl p-4">
                                    <h3 class="text-lg font-bold mb-3 text-purple-400 flex items-center gap-2">
                                        <i class="fas fa-chart-bar"></i>
                                        Reports Controls
                                    </h3>
                                    <p class="text-xs text-gray-400 mb-3">Control report viewing and exporting</p>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-eye text-blue-400 w-5"></i>
                                                View Reports
                                            </span>
                                            <input type="checkbox" id="perm_reports_view" class="w-5 h-5 accent-purple-500">
                                        </label>
                                        <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                            <span class="flex items-center gap-2">
                                                <i class="fas fa-download text-purple-400 w-5"></i>
                                                Export Reports
                                            </span>
                                            <input type="checkbox" id="perm_reports_export" class="w-5 h-5 accent-purple-500">
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="flex justify-end gap-3 mt-6 pt-4 border-t border-white/10">
                                <button onclick="resetTAPermissions()" class="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg text-sm flex items-center gap-2">
                                    <i class="fas fa-undo"></i>
                                    Reset to Default
                                </button>
                                <button onclick="saveTAPermissions()" class="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm flex items-center gap-2">
                                    <i class="fas fa-save"></i>
                                    Save Permissions
                                </button>
                                <button onclick="closeTAPermissionsModal()" class="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            mainContent.insertAdjacentHTML('beforeend', settingsHTML);
            console.log('✅ Settings section added to DOM');
        }
    }
}

// ============================================
// استدعاء الدوال عند تحميل الصفحة
// ============================================
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Doctor Management System - DYNAMIC DATABASE LOGIN');
    console.log(`📂 Loading all data from: ${DB_URL}`);
    
    document.getElementById('dashboardLoading').classList.remove('hidden');
    
    await loadAllData();
    
    document.getElementById('dashboardLoading').classList.add('hidden');
    
    setupUI();
    
    // التأكد من وجود عناصر Settings
    ensureSettingsElements();
    
    checkStoredSession();
    
    setTimeout(testAvailableDoctors, 2000);
    
    console.log('✅ DOM Content Loaded - Ready');
});
// ============================================
// تحميل المعيدين التابعين للدكتور الحالي
// ============================================
async function loadDoctorTAs() {
    console.log('🔍 Loading TAs for doctor...');
    
    if (!currentDoctor) {
        console.error('No current doctor');
        return;
    }
    
    const doctorId = currentDoctor.id;
    console.log(`🔍 Looking for TAs with supervisor_doctor_id = ${doctorId}`);
    
    try {
        // جلب المعيدين من API
        const token = localStorage.getItem('doctorToken');
        const response = await fetch(`/api/doctor/${doctorId}/teaching-assistants`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            const tas = await response.json();
            console.log(`✅ Found ${tas.length} TAs via API:`, tas);
            renderTAList(tas);
        } else {
            // إذا فشل الـ API، نحاول من الملف مباشرة
            console.warn('API failed, trying direct file...');
            await loadTAsFromFile(doctorId);
        }
    } catch (error) {
        console.error('Error loading TAs via API:', error);
        // محاولة من الملف مباشرة
        await loadTAsFromFile(doctorId);
    }
}

// ============================================
// تحميل المعيدين من الملف مباشرة (كـ fallback)
// ============================================
async function loadTAsFromFile(doctorId) {
    try {
        const response = await fetch('/database/teaching_assistants.json');
        if (response.ok) {
            const allTAs = await response.json();
            console.log('📋 All TAs from file:', allTAs);
            
            const doctorTAs = allTAs.filter(ta => ta.supervisor_doctor_id === doctorId);
            console.log(`✅ Found ${doctorTAs.length} TAs for doctor ${doctorId} from file:`, doctorTAs);
            
            renderTAList(doctorTAs);
        } else {
            console.error('Could not load teaching_assistants.json');
            document.getElementById('taListContainer').innerHTML = '<p class="text-gray-400">Could not load teaching assistants</p>';
        }
    } catch (error) {
        console.error('Error loading TAs from file:', error);
        document.getElementById('taListContainer').innerHTML = '<p class="text-gray-400">Error loading teaching assistants</p>';
    }
}

// ============================================
// عرض قائمة المعيدين
// ============================================
function renderTAList(tas) {
    const container = document.getElementById('taListContainer');
    if (!container) {
        console.error('TA list container not found');
        return;
    }
    
    if (!tas || tas.length === 0) {
        container.innerHTML = `
            <div class="col-span-3 text-center py-8 bg-slate-800/50 rounded-xl">
                <i class="fas fa-user-graduate text-5xl text-gray-600 mb-4"></i>
                <p class="text-xl text-gray-400">No Teaching Assistants Found</p>
                <p class="text-sm text-gray-500 mt-2">You don't have any TAs assigned yet</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    tas.forEach(ta => {
        html += `
            <div class="bg-slate-800/50 rounded-xl p-4 hover:border-sky-500 transition-all border border-slate-700">
                <div class="flex items-start justify-between mb-3">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-sky-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-user-graduate text-white"></i>
                        </div>
                        <div>
                            <h4 class="font-bold text-lg">${ta.name}</h4>
                            <p class="text-xs text-gray-400">${ta.email || 'No email'}</p>
                            <p class="text-xs text-gray-500 mt-1">Username: ${ta.username}</p>
                        </div>
                    </div>
                    <span class="px-2 py-1 bg-sky-600/20 text-sky-400 rounded-full text-xs">TA</span>
                </div>
                
                <div class="flex justify-between items-center mt-3 pt-3 border-t border-white/10">
                    <span class="text-xs text-gray-400">
                        <i class="fas fa-user-md mr-1"></i> Your Assistant
                    </span>
                    <button onclick="openTAPermissionsModal(${ta.id}, '${ta.name.replace(/'/g, "\\'")}')" 
                            class="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded-lg text-xs flex items-center gap-1">
                        <i class="fas fa-shield-alt"></i>
                        Permissions
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    console.log('✅ TA list rendered');
}

// ============================================
// تحميل معلومات الدكتور
// ============================================
async function loadDoctorProfile() {
    console.log('Loading doctor profile...');
    
    if (!currentDoctor) {
        console.error('No current doctor');
        return;
    }
    
    try {
        const token = localStorage.getItem('doctorToken');
        const response = await fetch('/api/doctor/profile', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            const doctor = await response.json();
            console.log('✅ Doctor profile loaded:', doctor);
            
            document.getElementById('doctorProfileName').textContent = `Dr. ${doctor.name}`;
            document.getElementById('doctorProfileEmail').textContent = doctor.email || 'No email';
            document.getElementById('doctorProfileId').innerHTML = `<i class="fas fa-id-card mr-1"></i> ID: ${doctor.id}`;
        } else {
            // Fallback للبيانات المحلية
            document.getElementById('doctorProfileName').textContent = `Dr. ${currentDoctor.name}`;
            document.getElementById('doctorProfileEmail').textContent = 'email@university.edu';
            document.getElementById('doctorProfileId').innerHTML = `<i class="fas fa-id-card mr-1"></i> ID: ${currentDoctor.id}`;
        }
    } catch (error) {
        console.error('Error loading profile:', error);
        // Fallback
        document.getElementById('doctorProfileName').textContent = `Dr. ${currentDoctor.name}`;
        document.getElementById('doctorProfileEmail').textContent = 'email@university.edu';
        document.getElementById('doctorProfileId').innerHTML = `<i class="fas fa-id-card mr-1"></i> ID: ${currentDoctor.id}`;
    }
}

// ============================================
// تعديل دالة showSettingsForDoctor
// ============================================
function showSettingsForDoctor() {
    console.log('🔧 Showing Settings for doctor...');
    
    const session = JSON.parse(localStorage.getItem('doctorSession') || '{}');
    const isDoctor = session.userType === 'doctor' || session.role === 'doctor';
    
    console.log('Current user type:', session.userType, 'Is doctor:', isDoctor);
    
    const settingsNavBtn = document.querySelector('[data-section="settings"]');
    const settingsSection = document.getElementById('settingsSection');
    
    if (isDoctor) {
        // إظهار زر Settings
        if (settingsNavBtn) {
            settingsNavBtn.classList.remove('hidden');
            console.log('✅ Settings button shown');
        }
        
        // إظهار محتوى Settings
        if (settingsSection) {
            settingsSection.classList.remove('hidden');
            console.log('✅ Settings section shown');
            
            // تحميل البيانات
            setTimeout(() => {
                loadDoctorProfile();
                loadDoctorTAs(); // هذه المرة هتشتغل
            }, 500);
        } else {
            console.error('Settings section not found in DOM');
        }
    } else {
        if (settingsNavBtn) settingsNavBtn.classList.add('hidden');
        if (settingsSection) settingsSection.classList.add('hidden');
    }
}

// ============================================
// اختبار手动 لعرض المعيدين (للتأكد)
// ============================================
async function testLoadTAs() {
    console.log('🧪 Testing TA loading...');
    console.log('Current doctor:', currentDoctor);
    
    if (currentDoctor && currentDoctor.id === 2) {
        console.log('🎯 This is Dr. Mohamed Miad (ID: 2)');
        console.log('Should see TA: Fayza Al-Shourbagy (ID: 102)');
        
        // محاولة تحميل المعيدين
        await loadTAsFromFile(2);
    }
}
// ============================================
// دوال إدارة صلاحيات المعيدين
// ============================================

let currentSelectedTA = null;

// فتح نافذة صلاحيات المعيد
async function openTAPermissionsModal(taId, taName) {
    console.log(`🎯 Opening permissions modal for TA: ${taName} (ID: ${taId})`);
    
    currentSelectedTA = { id: taId, name: taName };
    
    try {
        const token = localStorage.getItem('doctorToken');
        if (!token) {
            showDoctorToast('❌ You are not logged in', 'error');
            return;
        }
        
        // إظهار الـ modal فوراً
        const modal = document.getElementById('taPermissionsModal');
        if (!modal) {
            console.error('Permissions modal not found in DOM');
            showDoctorToast('❌ Permissions modal not found', 'error');
            return;
        }
        
        // تحديث اسم المعيد في الـ modal
        const nameElement = document.getElementById('taPermissionsName');
        if (nameElement) {
            nameElement.innerHTML = `
                <i class="fas fa-user-graduate mr-1"></i> ${taName}
                <span class="text-xs text-gray-400 ml-2">ID: ${taId}</span>
            `;
        }
        
        // جلب الصلاحيات الحالية
        showDoctorToast('Loading permissions...', 'info');
        
        const response = await fetch(`/api/teaching-assistant/${taId}/permissions`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            console.log('📋 Loaded permissions:', data);
            
            // تعيين قيم الـ checkboxes
            setPermissionCheckboxes(data.permissions);
            
        } else if (response.status === 404) {
            // استخدام الصلاحيات الافتراضية
            console.log('No permissions found, using defaults');
            setPermissionCheckboxes(DEFAULT_TA_PERMISSIONS);
            
        } else {
            const error = await response.json();
            showDoctorToast(`❌ Failed: ${error.error || 'Unknown error'}`, 'error');
        }
        
        // إظهار الـ modal
        modal.classList.remove('hidden');
        
        // إضافة تأثير ظهور
        const modalContent = modal.querySelector('.bg-slate-800');
        if (modalContent) {
            modalContent.classList.add('scale-100');
            modalContent.classList.remove('scale-95');
        }
        
    } catch (error) {
        console.error('Error opening permissions modal:', error);
        showDoctorToast('❌ Error loading permissions: ' + error.message, 'error');
    }
}

// تعيين قيم الـ checkboxes
function setPermissionCheckboxes(permissions) {
    if (!permissions) return;
    
    console.log('Setting checkboxes:', permissions);
    
    // Navigation
    setCheckbox('perm_nav_overview', permissions['ta.nav.overview']);
    setCheckbox('perm_nav_subjects', permissions['ta.nav.subjects']);
    setCheckbox('perm_nav_lectures', permissions['ta.nav.lectures']);
    setCheckbox('perm_nav_attendance', permissions['ta.nav.attendance']);
    setCheckbox('perm_nav_reports', permissions['ta.nav.reports']);
    setCheckbox('perm_nav_grading', permissions['ta.nav.grading']);
    
    // Session Controls
    setCheckbox('perm_attendance_start', permissions['ta.attendance.start']);
    setCheckbox('perm_attendance_end', permissions['ta.attendance.end']);
    
    // Reports
    setCheckbox('perm_reports_view', permissions['ta.reports.view']);
    setCheckbox('perm_reports_export', permissions['ta.reports.export']);
}

// دالة مساعدة لتعيين قيمة checkbox
function setCheckbox(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        element.checked = value === true;
    } else {
        console.warn(`Checkbox not found: ${elementId}`);
    }
}

// جمع الصلاحيات من الـ checkboxes
function collectPermissionsFromCheckboxes() {
    const permissions = {};
    
    // Navigation
    permissions['ta.nav.overview'] = document.getElementById('perm_nav_overview')?.checked || false;
    permissions['ta.nav.subjects'] = document.getElementById('perm_nav_subjects')?.checked || false;
    permissions['ta.nav.lectures'] = document.getElementById('perm_nav_lectures')?.checked || false;
    permissions['ta.nav.attendance'] = document.getElementById('perm_nav_attendance')?.checked || false;
    permissions['ta.nav.reports'] = document.getElementById('perm_nav_reports')?.checked || false;
    permissions['ta.nav.grading'] = document.getElementById('perm_nav_grading')?.checked || false;
    
    // Session Controls
    permissions['ta.attendance.start'] = document.getElementById('perm_attendance_start')?.checked || false;
    permissions['ta.attendance.end'] = document.getElementById('perm_attendance_end')?.checked || false;
    
    // Reports
    permissions['ta.reports.view'] = document.getElementById('perm_reports_view')?.checked || false;
    permissions['ta.reports.export'] = document.getElementById('perm_reports_export')?.checked || false;
    
    console.log('Collected permissions:', permissions);
    return permissions;
}

// حفظ الصلاحيات
async function saveTAPermissions() {
    if (!currentSelectedTA || !currentSelectedTA.id) {
        showDoctorToast('❌ No teaching assistant selected', 'error');
        return;
    }
    
    const permissions = collectPermissionsFromCheckboxes();
    console.log('Saving permissions:', permissions);
    
    try {
        const token = localStorage.getItem('doctorToken');
        if (!token) {
            showDoctorToast('❌ You are not logged in', 'error');
            return;
        }
        
        showDoctorToast('Saving permissions...', 'info');
        
        const response = await fetch(`/api/teaching-assistant/${currentSelectedTA.id}/permissions`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ permissions: permissions })
        });
        
        if (response.ok) {
            showDoctorToast(`✅ Permissions updated for ${currentSelectedTA.name}`, 'success');
            closeTAPermissionsModal();
            
            // تحديث الصلاحيات في الذاكرة إذا كان المستخدم الحالي هو المعيد نفسه
            const session = JSON.parse(localStorage.getItem('doctorSession') || '{}');
            if (session.userType === 'teaching-assistant' && session.id === currentSelectedTA.id) {
                window.currentTAPermissions = permissions;
                if (typeof applyTAPermissions === 'function') {
                    applyTAPermissions(permissions);
                }
            }
            
        } else {
            const error = await response.json();
            showDoctorToast(`❌ Failed: ${error.error || 'Unknown error'}`, 'error');
        }
    } catch (error) {
        console.error('Error saving permissions:', error);
        showDoctorToast('❌ Error saving permissions: ' + error.message, 'error');
    }
}

// إعادة تعيين الصلاحيات إلى الافتراضية
function resetTAPermissions() {
    if (!currentSelectedTA) return;
    
    if (confirm(`Reset all permissions for ${currentSelectedTA.name} to default values?`)) {
        setPermissionCheckboxes(DEFAULT_TA_PERMISSIONS);
        showDoctorToast('Permissions reset to default', 'success');
    }
}

// إغلاق نافذة الصلاحيات
function closeTAPermissionsModal() {
    const modal = document.getElementById('taPermissionsModal');
    if (modal) {
        modal.classList.add('hidden');
    }
    
    setTimeout(() => {
        currentSelectedTA = null;
    }, 500);
}

// ============================================
// إضافة مستمعين للأزرار في الـ modal
// ============================================
function setupPermissionsModalListeners() {
    // زر Save
    const saveBtn = document.querySelector('button[onclick="saveTAPermissions()"]');
    if (saveBtn) {
        const newBtn = saveBtn.cloneNode(true);
        saveBtn.parentNode.replaceChild(newBtn, saveBtn);
        newBtn.addEventListener('click', saveTAPermissions);
    }
    
    // زر Reset
    const resetBtn = document.querySelector('button[onclick="resetTAPermissions()"]');
    if (resetBtn) {
        const newBtn = resetBtn.cloneNode(true);
        resetBtn.parentNode.replaceChild(newBtn, resetBtn);
        newBtn.addEventListener('click', resetTAPermissions);
    }
    
    // زر Close
    const closeBtn = document.querySelector('button[onclick="closeTAPermissionsModal()"]');
    if (closeBtn) {
        const newBtn = closeBtn.cloneNode(true);
        closeBtn.parentNode.replaceChild(newBtn, closeBtn);
        newBtn.addEventListener('click', closeTAPermissionsModal);
    }
}

// ============================================
// تعريف الصلاحيات الافتراضية (إذا لم تكن موجودة)
// ============================================
if (typeof DEFAULT_TA_PERMISSIONS === 'undefined') {
    window.DEFAULT_TA_PERMISSIONS = {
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
        'ta.grades.view': true,
        'ta.grades.edit': false,
        'ta.grades.visibility': false
    };
}

// تهيئة المستمعين بعد تحميل الصفحة
setTimeout(setupPermissionsModalListeners, 2000);

// استدعاء الاختبار بعد شوية
setTimeout(testLoadTAs, 3000);


// استدعاء الدالة بعد تحميل الصفحة
setTimeout(setupGradeModalNavigation, 1000);

// ============================================
// الدالة الرئيسية لتطبيق جميع صلاحيات المعيد
// ============================================
function applyTAPermissions(permissions) {
    console.log('🔄 Applying TA Permissions:', permissions);
    if (!permissions) return;

    // 1. تطبيق صلاحيات الشريط الجانبي (إخفاء/إظهار الأزرار)
    applySidebarPermissions(permissions);

    // 2. تطبيق صلاحيات أزرار المحاضرات (Activate/End)
    applyLectureButtonsPermissions(permissions);

    // 3. تطبيق صلاحيات التقارير (Export PDF)
    applyReportsPermissions(permissions);

    // 4. تطبيق صلاحيات الدرجات (أزرار المواد، Edit، Show/Hide، Excel)
    applyGradesPermissions(permissions);
}


// ============================================
// 1. تطبيق صلاحيات الشريط الجانبي
// ============================================
function applySidebarPermissions(permissions) {
    const navButtons = document.querySelectorAll('.nav-btn[data-permission]');
    
    navButtons.forEach(btn => {
        const permKey = btn.getAttribute('data-permission');
        const hasPermission = permissions[permKey] === true;

        if (hasPermission) {
            btn.classList.remove('hidden');
        } else {
            btn.classList.add('hidden');
        }
    });
    
    // التأكد من وجود زر نشط بعد الإخفاء
    ensureActiveNavButton();
}

// ============================================
// 2. تطبيق صلاحيات أزرار المحاضرات (في صفحة Weekly Lectures)
// ============================================
function applyLectureButtonsPermissions(permissions) {
    // نبحث عن جميع أزرار Activate و End في الصفحة
    // يمكن أن تكون موجودة في عدة أماكن (الصفحة الرئيسية أو بعد تحديث ديناميكي)
    const activateButtons = document.querySelectorAll('[onclick^="openActivateModal"]');
    const endButtons = document.querySelectorAll('[onclick^="openEndModal"]');

    const canActivate = permissions['ta.attendance.start'] === true;
    const canEnd = permissions['ta.attendance.end'] === true;

    activateButtons.forEach(btn => {
        if (canActivate) {
            btn.classList.remove('hidden');
        } else {
            btn.classList.add('hidden');
        }
    });

    endButtons.forEach(btn => {
        if (canEnd) {
            btn.classList.remove('hidden');
        } else {
            btn.classList.add('hidden');
        }
    });
    
    // قد نحتاج لإعادة التطبيق بعد كل عملية إعادة رسم للجدول
    setTimeout(() => {
        applyLectureButtonsPermissions(permissions);
    }, 500);
}

// ============================================
// 3. تطبيق صلاحيات أزرار التقارير (Export PDF)
// ============================================
function applyReportsPermissions(permissions) {
    const exportButton = document.querySelector('button[onclick="exportAttendanceReport()"]');
    
    if (exportButton) {
        if (permissions['ta.reports.export'] === true) {
            exportButton.classList.remove('hidden');
        } else {
            exportButton.classList.add('hidden');
        }
    }
    
    // أزرار View Details داخل جدول التقارير
    const viewButtons = document.querySelectorAll('[onclick^="viewReportDetails"]');
    if (permissions['ta.reports.view'] === true) {
        viewButtons.forEach(btn => btn.classList.remove('hidden'));
    } else {
        viewButtons.forEach(btn => btn.classList.add('hidden'));
    }
}

// ============================================
// 4. تطبيق صلاحيات الدرجات (قسم Student Grades)
// ============================================
function applyGradesPermissions(permissions) {
    // 4.1 التحكم في أزرار المواد
    const subjectCards = document.querySelectorAll('#subjectGradesButtons > div');
    const canViewGrades = permissions['ta.grades.view'] === true;

    subjectCards.forEach(card => {
        if (canViewGrades) {
            card.classList.remove('hidden');
            
            // 4.2 التحكم في زر "Manage Grades" داخل كل بطاقة مادة
            const manageBtn = card.querySelector('button[onclick^="selectSubjectForGrading"]');
            const visibilityBtn = card.querySelector('button[onclick^="toggleSubjectVisibility"]');

            if (manageBtn) {
                if (permissions['ta.grades.edit'] === true) {
                    manageBtn.classList.remove('hidden');
                } else {
                    manageBtn.classList.add('hidden');
                }
            }

            if (visibilityBtn) {
                if (permissions['ta.grades.visibility'] === true) {
                    visibilityBtn.classList.remove('hidden');
                } else {
                    visibilityBtn.classList.add('hidden');
                }
            }
        } else {
            card.classList.add('hidden');
        }
    });

    // 4.3 التحكم في أزرار "Edit" داخل جدول الطلاب (بعد فتح المادة)
    const editButtons = document.querySelectorAll('#subjectStudentsList button[onclick^="openGradeModal"]');
    editButtons.forEach(btn => {
        if (permissions['ta.grades.edit'] === true) {
            btn.classList.remove('hidden');
        } else {
            btn.classList.add('hidden');
        }
    });

    // 4.4 التحكم في أزرار Excel (Template, Import, Export) في أعلى قسم الدرجات
    const excelButtons = document.querySelectorAll('#selectedSubjectInfo .flex.gap-2 button');
    excelButtons.forEach(btn => {
        if (permissions['ta.grades.edit'] === true) {
            btn.classList.remove('hidden');
        } else {
            btn.classList.add('hidden');
        }
    });
    
    // 4.5 إخفاء الصف بأكمله إذا لم يكن لدى المعيد صلاحية التعديل
    const gradeActionBar = document.querySelector('#selectedSubjectInfo .flex.justify-between.items-center.mb-4');
    if (gradeActionBar && permissions['ta.grades.edit'] !== true) {
        // إذا لم يكن لديه صلاحية تعديل، نخفي شريط الأزرار بالكامل
        const btnContainer = gradeActionBar.querySelector('.flex.gap-2');
        if (btnContainer) btnContainer.classList.add('hidden');
    } else if (gradeActionBar) {
        const btnContainer = gradeActionBar.querySelector('.flex.gap-2');
        if (btnContainer) btnContainer.classList.remove('hidden');
    }
}

// ============================================
// دالة مساعدة: إخفاء صفحة Settings للمعيدين
// ============================================
function hideSettingsForTA() {
    // إخفاء زر Settings في الـ Sidebar
    const settingsNavBtn = document.querySelector('[data-section="settings"]');
    if (settingsNavBtn) settingsNavBtn.classList.add('hidden');
    
    // إخفاء محتوى صفحة Settings نفسها
    const settingsSection = document.getElementById('settingsSection');
    if (settingsSection) settingsSection.classList.add('hidden');
}

// ============================================
// تعديل دالة checkStoredSession لتطبيق الصلاحيات عند استعادة الجلسة
// ============================================
const originalCheckStoredSession = checkStoredSession;
checkStoredSession = async function() {
    // استدعاء الدالة الأصلية أولاً
    originalCheckStoredSession();
    
    // ثم تطبيق الصلاحيات
    setTimeout(() => {
        const session = JSON.parse(localStorage.getItem('doctorSession') || '{}');
        if (session.userType === 'teaching-assistant') {
            // محاولة جلب الصلاحيات من localStorage أو من السيرفر
            const permissions = session.permissions || DEFAULT_TA_PERMISSIONS;
            window.currentTAPermissions = permissions;
            applyTAPermissions(permissions);
            hideSettingsForTA(); // إخفاء صفحة Settings
        } else if (session.userType === 'doctor') {
            // للدكتور: إظهار كل شيء
            showAllForDoctor();
        }
    }, 500);
};

// ============================================
// إظهار كل شيء للدكتور (لإلغاء تأثير الصلاحيات عند تسجيل الخروج أو التبديل)
// ============================================
function showAllForDoctor() {
    // إظهار جميع أزرار الـ Sidebar
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('hidden');
    });
    
    // إظهار صفحة Settings
    const settingsSection = document.getElementById('settingsSection');
    const settingsNavBtn = document.querySelector('[data-section="settings"]');
    if (settingsSection) settingsSection.classList.remove('hidden');
    if (settingsNavBtn) settingsNavBtn.classList.remove('hidden');
    
    // إظهار جميع الأزرار الأخرى التي قد تكون مخفية
    document.querySelectorAll('[onclick^="openActivateModal"], [onclick^="openEndModal"], [onclick^="exportAttendanceReport"], [onclick^="toggleSubjectVisibility"], [onclick^="openGradeModal"]').forEach(btn => {
        btn.classList.remove('hidden');
    });
    
    // إظهار أزرار Excel
    document.querySelectorAll('#selectedSubjectInfo .flex.gap-2 button').forEach(btn => {
        btn.classList.remove('hidden');
    });
}

// ============================================
// تعديل دالة renderWeeklySchedule لإعادة تطبيق الصلاحيات بعد الرسم
// ============================================
const originalRenderWeeklySchedule = window.renderWeeklySchedule;
window.renderWeeklySchedule = function() {
    if (originalRenderWeeklySchedule) originalRenderWeeklySchedule();
    setTimeout(() => {
        if (window.currentTAPermissions) applyLectureButtonsPermissions(window.currentTAPermissions);
    }, 100);
};

// ============================================
// تعديل دالة renderSubjectGradeButtons لإعادة تطبيق الصلاحيات بعد الرسم
// ============================================
const originalRenderSubjectGradeButtons = window.renderSubjectGradeButtons;
window.renderSubjectGradeButtons = function() {
    if (originalRenderSubjectGradeButtons) originalRenderSubjectGradeButtons();
    setTimeout(() => {
        if (window.currentTAPermissions) applyGradesPermissions(window.currentTAPermissions);
    }, 100);
};

// ============================================
// تعديل دالة renderActiveSessions لإعادة تطبيق الصلاحيات بعد الرسم
// ============================================
const originalRenderActiveSessions = window.renderActiveSessions;
window.renderActiveSessions = function() {
    if (originalRenderActiveSessions) originalRenderActiveSessions();
    setTimeout(() => {
        if (window.currentTAPermissions) applyLectureButtonsPermissions(window.currentTAPermissions);
    }, 100);
};

// ============================================
// تعديل دالة renderReportsTable لإعادة تطبيق الصلاحيات بعد الرسم
// ============================================
const originalRenderReportsTable = window.renderReportsTable;
window.renderReportsTable = function(reports) {
    if (originalRenderReportsTable) originalRenderReportsTable(reports);
    setTimeout(() => {
        if (window.currentTAPermissions) applyReportsPermissions(window.currentTAPermissions);
    }, 100);
};

// ============================================
// تعديل دالة renderSubjectStudents لإعادة تطبيق الصلاحيات بعد الرسم
// ============================================
const originalRenderSubjectStudents = window.renderSubjectStudents;
window.renderSubjectStudents = function() {
    if (originalRenderSubjectStudents) originalRenderSubjectStudents();
    setTimeout(() => {
        if (window.currentTAPermissions) applyGradesPermissions(window.currentTAPermissions);
    }, 100);
};

// ============================================
// تحديث دالة handleDoctorLogin لتطبيق الصلاحيات مباشرة بعد تسجيل الدخول
// ============================================
const originalHandleDoctorLogin = handleDoctorLogin;
handleDoctorLogin = async function(e) {
    await originalHandleDoctorLogin(e);
    
    // بعد نجاح تسجيل الدخول
    setTimeout(() => {
        const session = JSON.parse(localStorage.getItem('doctorSession') || '{}');
        if (session.userType === 'teaching-assistant') {
            // إذا كان معيد، نجلب الصلاحيات من الجلسة المحفوظة
            const permissions = session.permissions || DEFAULT_TA_PERMISSIONS;
            window.currentTAPermissions = permissions;
            applyTAPermissions(permissions);
            hideSettingsForTA();
        } else if (session.userType === 'doctor') {
            showAllForDoctor();
        }
    }, 1000);
};

// ============================================
// بدء المراقبة لضمان تطبيق الصلاحيات عند تغيير المحتوى ديناميكيًا
// ============================================
function startPermissionsObserver() {
    if (window.permissionObserver) window.permissionObserver.disconnect();
    
    window.permissionObserver = new MutationObserver((mutations) => {
        let shouldReapply = false;
        mutations.forEach(mutation => {
            if (mutation.addedNodes.length > 0) {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === 1 && (node.querySelector && (node.querySelector('[onclick^="openActivateModal"]') || node.querySelector('[onclick^="openEndModal"]')))) {
                        shouldReapply = true;
                    }
                });
            }
        });
        
        if (shouldReapply && window.currentTAPermissions) {
            console.log('🔄 DOM changed, reapplying permissions...');
            setTimeout(() => applyTAPermissions(window.currentTAPermissions), 50);
        }
    });
    
    window.permissionObserver.observe(document.body, { childList: true, subtree: true });
}

// تفعيل المراقبة عند تحميل الصفحة
setTimeout(startPermissionsObserver, 1000);





    // Global functions
    window.filterByDay = filterByDay;
    window.openActivateModal = openActivateModal;
    window.startLectureSession = startLectureSession;
    window.closeActivateModal = closeActivateModal;
    window.openEndModal = openEndModal;
    window.confirmEndLecture = confirmEndLecture;
    window.closeEndModal = closeEndModal;
    window.showSessionQR = showSessionQR;
    window.exportAttendanceReport = exportAttendanceReport;
