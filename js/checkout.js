// Script para la página de checkout

let currentStep = 1;
const totalSteps = 4;
let orderData = {
    shipping: 0,
    deliveryMethod: 'standard'
};

document.addEventListener('DOMContentLoaded', function() {
    loadOrderSummary();
    setupStepNavigation();
    setupPaymentMethods();
    setupDeliveryOptions();
});

function setupStepNavigation() {
    // Configurar navegación entre pasos
    updateProgressSteps();
}

function setupPaymentMethods() {
    const paymentCard = document.getElementById('payment-card');
    const paymentTransfer = document.getElementById('payment-transfer');
    const cardForm = document.getElementById('card-form');
    const transferInfo = document.getElementById('transfer-info');

    if (paymentCard) {
        paymentCard.addEventListener('change', function() {
            if (this.checked) {
                cardForm.style.display = 'block';
                transferInfo.style.display = 'none';
            }
        });
    }

    if (paymentTransfer) {
        paymentTransfer.addEventListener('change', function() {
            if (this.checked) {
                cardForm.style.display = 'none';
                transferInfo.style.display = 'block';
            }
        });
    }

    // Formato automático para tarjeta
    const cardNumber = document.getElementById('card-number');
    const cardExpiry = document.getElementById('card-expiry');
    const cardCvv = document.getElementById('card-cvv');

    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    if (cardExpiry) {
        cardExpiry.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }

    if (cardCvv) {
        cardCvv.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
}

function setupDeliveryOptions() {
    const deliveryOptions = document.querySelectorAll('input[name="delivery"]');
    deliveryOptions.forEach(option => {
        option.addEventListener('change', function() {
            orderData.deliveryMethod = this.value;
            if (this.value === 'express') {
                orderData.shipping = 15;
            } else {
                orderData.shipping = 0;
            }
            updateOrderSummary();
        });
    });
}

function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < totalSteps) {
            currentStep++;
            showStep(currentStep);
            updateProgressSteps();
        }
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
        updateProgressSteps();
    }
}

function showStep(step) {
    // Ocultar todos los pasos
    document.querySelectorAll('.checkout-step').forEach(stepEl => {
        stepEl.classList.remove('active');
    });
    
    // Mostrar el paso actual
    const currentStepEl = document.getElementById(`step-${step}`);
    if (currentStepEl) {
        currentStepEl.classList.add('active');
    }
}

function updateProgressSteps() {
    document.querySelectorAll('.step').forEach((stepEl, index) => {
        const stepNum = index + 1;
        stepEl.classList.remove('active', 'completed');
        
        if (stepNum < currentStep) {
            stepEl.classList.add('completed');
        } else if (stepNum === currentStep) {
            stepEl.classList.add('active');
        }
    });
}

function validateCurrentStep() {
    const currentStepEl = document.getElementById(`step-${currentStep}`);
    if (!currentStepEl) return true;

    // Validar formulario del paso 2
    if (currentStep === 2) {
        const form = document.getElementById('info-form');
        if (form && !form.checkValidity()) {
            form.reportValidity();
            return false;
        }
    }

    // Validar formulario del paso 4
    if (currentStep === 4) {
        const paymentMethod = document.querySelector('input[name="payment"]:checked');
        if (!paymentMethod) {
            alert('Por favor selecciona un método de pago');
            return false;
        }

        if (paymentMethod.value === 'card') {
            const cardForm = document.getElementById('card-form');
            const inputs = cardForm.querySelectorAll('input[required]');
            for (let input of inputs) {
                if (!input.value) {
                    input.focus();
                    alert('Por favor completa todos los campos de la tarjeta');
                    return false;
                }
            }
        }
    }

    return true;
}

function skipToStep2() {
    currentStep = 2;
    showStep(currentStep);
    updateProgressSteps();
}

function loadOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const orderItems = document.getElementById('order-items');
    
    if (!orderItems) return;

    if (cart.length === 0) {
        orderItems.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">Tu carrito está vacío</p>';
        return;
    }

    orderItems.innerHTML = cart.map(item => {
        const product = products && products[item.id] ? products[item.id] : null;
        const image = product ? product.image : item.image;
        const name = product ? product.name : item.name;
        
        return `
            <div class="order-item">
                <img src="${image}" alt="${name}">
                <div class="order-item-info">
                    <h4>${name}</h4>
                    <p>Cantidad: ${item.quantity}</p>
                </div>
                <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `;
    }).join('');

    updateOrderSummary();
}

function updateOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = orderData.shipping || (subtotal >= 200 ? 0 : 15);
    const total = subtotal + shipping;

    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryShipping = document.getElementById('summary-shipping');
    const summaryTotal = document.getElementById('summary-total');

    if (summarySubtotal) {
        summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
    }

    if (summaryShipping) {
        if (shipping === 0) {
            summaryShipping.textContent = 'Gratis';
        } else {
            summaryShipping.textContent = `$${shipping.toFixed(2)}`;
        }
    }

    if (summaryTotal) {
        summaryTotal.textContent = `$${total.toFixed(2)}`;
    }

    orderData.shipping = shipping;
}

function completeOrder() {
    if (!validateCurrentStep()) {
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        window.location.href = 'SalesPage.HTML';
        return;
    }

    // Recopilar datos del pedido
    const orderInfo = {
        step1: {
            email: document.getElementById('email-login')?.value || ''
        },
        step2: {
            firstName: document.getElementById('first-name')?.value || '',
            lastName: document.getElementById('last-name')?.value || '',
            email: document.getElementById('email')?.value || '',
            phone: document.getElementById('phone')?.value || '',
            address: document.getElementById('address')?.value || '',
            city: document.getElementById('city')?.value || '',
            postal: document.getElementById('postal')?.value || ''
        },
        step3: {
            deliveryMethod: document.querySelector('input[name="delivery"]:checked')?.value || 'standard'
        },
        step4: {
            paymentMethod: document.querySelector('input[name="payment"]:checked')?.value || 'card'
        },
        cart: cart,
        totals: {
            subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            shipping: orderData.shipping,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + orderData.shipping
        }
    };

    // Guardar orden (en producción se enviaría al servidor)
    localStorage.setItem('lastOrder', JSON.stringify(orderInfo));

    // Limpiar carrito
    localStorage.setItem('cart', JSON.stringify([]));
    if (typeof window.updateCartUI === 'function') {
        window.updateCartUI();
    }

    // Redirigir a página de confirmación
    window.location.href = 'order-confirmation.html';
}

// Hacer funciones disponibles globalmente
window.nextStep = nextStep;
window.prevStep = prevStep;
window.skipToStep2 = skipToStep2;
window.completeOrder = completeOrder;

