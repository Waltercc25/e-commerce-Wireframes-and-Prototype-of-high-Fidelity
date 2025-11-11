// Script para la página de contacto

document.addEventListener('DOMContentLoaded', function() {
    // Contador de caracteres para el textarea
    const messageTextarea = document.getElementById('contact-message');
    const charCount = document.querySelector('.char-count');
    
    if (messageTextarea && charCount) {
        messageTextarea.addEventListener('input', function() {
            const length = this.value.length;
            charCount.textContent = `${length} / 1000 caracteres`;
            
            if (length > 1000) {
                charCount.style.color = '#e74c3c';
                this.value = this.value.substring(0, 1000);
                charCount.textContent = '1000 / 1000 caracteres';
            } else if (length > 800) {
                charCount.style.color = '#f39c12';
            } else {
                charCount.style.color = '#999';
            }
        });
    }
    
    // Cargar datos del usuario si está logueado
    loadUserData();
});

function loadUserData() {
    const session = localStorage.getItem('userSession') || sessionStorage.getItem('userSession');
    if (session) {
        try {
            const userData = JSON.parse(session);
            const nameInput = document.getElementById('contact-name');
            const emailInput = document.getElementById('contact-email');
            
            if (nameInput && userData.firstName && userData.lastName) {
                nameInput.value = `${userData.firstName} ${userData.lastName}`;
            }
            
            if (emailInput && userData.email) {
                emailInput.value = userData.email;
            }
        } catch (e) {
            console.error('Error cargando datos del usuario:', e);
        }
    }
}

function handleContactSubmit(event) {
    event.preventDefault();
    clearMessage();
    
    const form = event.target;
    const formData = {
        name: document.getElementById('contact-name').value.trim(),
        email: document.getElementById('contact-email').value.trim(),
        phone: document.getElementById('contact-phone').value.trim(),
        subject: document.getElementById('contact-subject').value,
        message: document.getElementById('contact-message').value.trim(),
        privacy: document.getElementById('contact-privacy').checked,
        timestamp: new Date().toISOString()
    };
    
    // Validaciones
    if (!formData.name || !formData.email || !formData.phone || !formData.subject || !formData.message) {
        showMessage('Por favor completa todos los campos obligatorios', 'error');
        return;
    }
    
    if (!formData.privacy) {
        showMessage('Debes aceptar la política de privacidad', 'error');
        return;
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showMessage('Por favor ingresa un email válido', 'error');
        return;
    }
    
    // Validar longitud del mensaje
    if (formData.message.length < 10) {
        showMessage('El mensaje debe tener al menos 10 caracteres', 'error');
        return;
    }
    
    if (formData.message.length > 1000) {
        showMessage('El mensaje no puede exceder 1000 caracteres', 'error');
        return;
    }
    
    // Guardar mensaje en localStorage (en producción se enviaría al servidor)
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    messages.push({
        ...formData,
        id: Date.now()
    });
    localStorage.setItem('contactMessages', JSON.stringify(messages));
    
    // Mostrar mensaje de éxito
    showMessage('¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.', 'success');
    
    // Limpiar formulario después de 2 segundos
    setTimeout(() => {
        form.reset();
        const charCount = document.querySelector('.char-count');
        if (charCount) {
            charCount.textContent = '0 / 1000 caracteres';
            charCount.style.color = '#999';
        }
        clearMessage();
    }, 3000);
    
    // En producción, aquí se enviaría el formulario al servidor
    // Ejemplo: fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
}

function showMessage(text, type) {
    const messageEl = document.getElementById('contact-message-status');
    if (messageEl) {
        messageEl.textContent = text;
        messageEl.className = `form-message ${type} show`;
        
        // Auto-ocultar después de 5 segundos
        setTimeout(() => {
            messageEl.classList.remove('show');
        }, 5000);
    }
}

function clearMessage() {
    const messageEl = document.getElementById('contact-message-status');
    if (messageEl) {
        messageEl.classList.remove('show', 'success', 'error');
        messageEl.textContent = '';
    }
}

// Hacer función disponible globalmente
window.handleContactSubmit = handleContactSubmit;

