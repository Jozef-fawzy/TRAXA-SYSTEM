async function loadConnectedDevices() {
    try {
        const devices = [];
        
        // جلب الجلسات النشطة من السيرفر
        const response = await fetch(`${API_BASE}/api/active-sessions-all`);
        if (response && response.ok) {
            const data = await response.json();
            const sessions = data.sessions || [];
            
            // تجميع الأجهزة حسب IP
            const deviceMap = new Map();
            
            sessions.forEach(session => {
                const ip = session.ip;
                if (!deviceMap.has(ip)) {
                    deviceMap.set(ip, {
                        id: ip,
                        ip: ip,
                        userAgent: session.userAgent || 'Unknown',
                        lastSeen: session.lastActive,
                        type: 'Active Device',
                        sessions: 1,
                        users: [session.username]
                    });
                } else {
                    const device = deviceMap.get(ip);
                    device.sessions++;
                    device.users.push(session.username);
                    if (new Date(session.lastActive) > new Date(device.lastSeen)) {
                        device.lastSeen = session.lastActive;
                    }
                }
            });
            
            // تحويل الخريطة إلى مصفوفة
            deviceMap.forEach(device => {
                devices.push(device);
            });
        }
        
        // إضافة الجهاز الحالي
        devices.push({
            id: 'current-' + Date.now(),
            ip: window.location.hostname,
            userAgent: navigator.userAgent,
            lastSeen: new Date().toISOString(),
            type: 'Current Device',
            sessions: 1,
            users: ['You']
        });
        
        const connectedDevicesEl = document.getElementById('connectedDevices');
        const deviceCountEl = document.getElementById('deviceCount');
        
        if (connectedDevicesEl) connectedDevicesEl.textContent = devices.length;
        if (deviceCountEl) deviceCountEl.innerHTML = `${devices.length} Devices`;
        
        renderDevicesTable(devices);
        
    } catch (error) {
        console.error('Error loading devices:', error);
    }
}