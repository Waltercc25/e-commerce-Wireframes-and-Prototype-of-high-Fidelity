// Script para la página de cuenta (Login y Registro)

document.addEventListener('DOMContentLoaded', function() {
    // Verificar si el usuario ya está logueado
    checkLoggedIn();
    
    // Verificar si hay un parámetro en la URL para mostrar registro
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');
    if (action === 'register') {
        switchTab('register');
    }
});

function switchTab(tabName) {
    // Ocultar todos los formularios
    document.querySelectorAll('.account-form').forEach(form => {
        form.classList.remove('active');
    });
    
    // Remover active de todos los botones
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active');
    });
    
    // Mostrar el formulario correspondiente
    const form = document.getElementById(`${tabName}-form`);
    const button = document.querySelector(`[data-tab="${tabName}"]`);
    
    if (form) form.classList.add('active');
    if (button) button.classList.add('active');
    
    // Limpiar mensajes
    clearMessages();
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function handleLogin(event) {
    event.preventDefault();
    clearMessages();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    // Validación básica
    if (!email || !password) {
        showMessage('login-message', 'Por favor completa todos los campos', 'error');
        return;
    }
    
    // Obtener usuarios guardados
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Buscar usuario
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Guardar sesión
        const sessionData = {
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            loginTime: new Date().toISOString()
        };
        
        if (rememberMe) {
            localStorage.setItem('userSession', JSON.stringify(sessionData));
        } else {
            sessionStorage.setItem('userSession', JSON.stringify(sessionData));
        }
        
        showMessage('login-message', 'Inicio de sesión exitoso. Redirigiendo...', 'success');
        
        // Redirigir después de 1 segundo
        setTimeout(() => {
            window.location.href = 'SalesPage.HTML';
        }, 1000);
    } else {
        showMessage('login-message', 'Credenciales incorrectas. Verifica tu email y contraseña.', 'error');
    }
}

function handleRegister(event) {
    event.preventDefault();
    clearMessages();
    
    const firstName = document.getElementById('register-firstname').value.trim();
    const lastName = document.getElementById('register-lastname').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const phone = document.getElementById('register-phone').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    const acceptTerms = document.getElementById('accept-terms').checked;
    const newsletter = document.getElementById('newsletter').checked;
    
    // Validaciones
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
        showMessage('register-message', 'Por favor completa todos los campos obligatorios', 'error');
        return;
    }
    
    if (password.length < 8) {
        showMessage('register-message', 'La contraseña debe tener al menos 8 caracteres', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('register-message', 'Las contraseñas no coinciden', 'error');
        return;
    }
    
    if (!acceptTerms) {
        showMessage('register-message', 'Debes aceptar los términos y condiciones', 'error');
        return;
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('register-message', 'Por favor ingresa un email válido', 'error');
        return;
    }
    
    // Obtener usuarios existentes
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Verificar si el email ya está registrado
    if (users.find(u => u.email === email)) {
        showMessage('register-message', 'Este email ya está registrado. ¿Ya tienes cuenta?', 'error');
        return;
    }
    
    // Crear nuevo usuario
    const newUser = {
        id: Date.now(),
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        password: password, // En producción esto debería estar hasheado
        newsletter: newsletter,
        createdAt: new Date().toISOString()
    };
    
    // Guardar usuario
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Iniciar sesión automáticamente
    const sessionData = {
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        phone: newUser.phone,
        loginTime: new Date().toISOString()
    };
    localStorage.setItem('userSession', JSON.stringify(sessionData));
    
    showMessage('register-message', '¡Cuenta creada exitosamente! Redirigiendo...', 'success');
    
    // Redirigir después de 1.5 segundos
    setTimeout(() => {
        window.location.href = 'SalesPage.HTML';
    }, 1500);
}

function showMessage(messageId, text, type) {
    const messageEl = document.getElementById(messageId);
    if (messageEl) {
        messageEl.textContent = text;
        messageEl.className = `form-message ${type} show`;
        
        // Auto-ocultar después de 5 segundos (excepto para mensajes de éxito con redirección)
        if (type !== 'success' || !text.includes('Redirigiendo')) {
            setTimeout(() => {
                messageEl.classList.remove('show');
            }, 5000);
        }
    }
}

function clearMessages() {
    document.querySelectorAll('.form-message').forEach(msg => {
        msg.classList.remove('show', 'success', 'error');
        msg.textContent = '';
    });
}

function checkLoggedIn() {
    const session = localStorage.getItem('userSession') || sessionStorage.getItem('userSession');
    if (session) {
        // Usuario ya está logueado, podría redirigir o mostrar información
        const userData = JSON.parse(session);
        console.log('Usuario logueado:', userData.email);
    }
}

function logout() {
    localStorage.removeItem('userSession');
    sessionStorage.removeItem('userSession');
    window.location.href = 'account.html';
}

// Hacer funciones disponibles globalmente
window.switchTab = switchTab;
window.togglePassword = togglePassword;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.logout = logout;

