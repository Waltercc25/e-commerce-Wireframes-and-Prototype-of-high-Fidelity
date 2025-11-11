// Script para la página del carrito

document.addEventListener('DOMContentLoaded', function() {
    loadCart();
});

function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsList = document.getElementById('cart-items-list');
    const cartEmpty = document.getElementById('cart-empty');
    const cartWrapper = document.getElementById('cart-wrapper');
    const btnCheckout = document.getElementById('btn-checkout');
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartWrapper.style.display = 'none';
        if (btnCheckout) btnCheckout.style.display = 'none';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartWrapper.style.display = 'grid';
    if (btnCheckout) btnCheckout.style.display = 'block';
    
    // Renderizar productos
    cartItemsList.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                <div class="cart-item-controls">
                    <div class="quantity-selector">
                        <button class="qty-btn" onclick="updateQuantityCart(${item.id}, -1)">-</button>
                        <span class="qty-number">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantityCart(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCartPage(${item.id})" title="Eliminar producto">
                        <i class="fa-solid fa-times"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateQuantityCart(productId, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = cart.find(item => item.id == productId);
    
    if (product) {
        product.quantity += change;
        if (product.quantity <= 0) {
            removeFromCartPage(productId);
            return;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        
        // Actualizar contador en el header si existe la función
        if (typeof updateCartUI === 'function') {
            updateCartUI();
        }
    }
}

function removeFromCartPage(productId) {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto del carrito?')) {
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id != productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    
    // Actualizar contador en el header si existe la función
    if (typeof updateCartUI === 'function') {
        updateCartUI();
    }
}

function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 200 ? 0 : 10; // Envío gratis sobre $200
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

