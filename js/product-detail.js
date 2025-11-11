// Script para cargar el detalle del producto

document.addEventListener('DOMContentLoaded', function() {
    // Obtener el ID del producto de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        showError('No se especificó un producto.');
        return;
    }

    // Obtener el producto de la base de datos
    const product = products[productId];

    if (!product) {
        showError('Producto no encontrado.');
        return;
    }

    // Mostrar el producto
    displayProduct(product);
});

function displayProduct(product) {
    const container = document.getElementById('product-detail');

    container.innerHTML = `
        <div class="product-image-section">
            <img src="${product.image}" alt="${product.name}" class="product-main-image">
        </div>
        
        <div class="product-info-section">
            <div class="product-category">${product.category}</div>
            <h1 class="product-title">${product.name}</h1>
            <div class="product-price">$${product.price.toLocaleString()}</div>
            
            <p class="product-description">${product.description}</p>
            
            <div class="product-details">
                <h3>Características</h3>
                <ul>
                    ${product.details.map(detail => `<li>${detail}</li>`).join('')}
                </ul>
            </div>
            
            <div class="product-actions">
                <a href="#" class="btn-action btn-add-to-cart-detail" data-id="${product.id}" onclick="addToCartFromDetail(event, ${product.id})">
                    <i class="fa-solid fa-cart-shopping"></i> Agregar al carrito
                </a>
                <a href="#" class="btn-action btn-buy-now" data-id="${product.id}" onclick="buyNow(event, ${product.id})">
                    <i class="fa-solid fa-bolt"></i> Comprar ahora
                </a>
            </div>
        </div>
    `;
}

function showError(message) {
    const container = document.getElementById('product-detail');
    container.innerHTML = `
        <div class="error-message">
            <p>${message}</p>
            <a href="SalesPage.HTML">Volver a la tienda</a>
        </div>
    `;
}

// Función para agregar al carrito desde la página de detalle
function addToCartFromDetail(event, productId) {
    event.preventDefault();
    event.stopPropagation();
    
    console.log('addToCartFromDetail llamado, productId:', productId); // Debug
    
    // Siempre intentar usar la función global de app.js primero
    if (typeof window.addToCart === 'function') {
        console.log('Usando window.addToCart global');
        window.addToCart(productId);
        return;
    }
    
    // Fallback: implementación local si no existe la función global
    console.log('Usando implementación local de addToCart');
    const product = products && products[productId] ? products[productId] : null;
    if (!product) {
        console.error('Producto no encontrado:', productId);
        alert('Error: No se pudo agregar el producto al carrito');
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProduct = cart.find(item => parseInt(item.id) === parseInt(productId));
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Actualizar UI del carrito
    updateCartCounter();
    
    // Mostrar notificación
    showNotification('Producto agregado al carrito');
}

// Hacer la función disponible globalmente como alias también
window.addToCartFromDetail = addToCartFromDetail;

// Función para mostrar notificación (fallback si no existe la global)
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `<i class="fa-solid fa-check"></i> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 2000);
}

// Función para comprar ahora
function buyNow(event, productId) {
    event.preventDefault();
    
    // Primero agregar al carrito
    if (typeof window.addToCart === 'function') {
        window.addToCart(productId);
    } else {
        addToCartFromDetail(event, productId);
    }
    
    // Redirigir a checkout después de un breve delay
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 500);
}

// Función auxiliar para actualizar contador del carrito (fallback)
function updateCartCounter() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const counter = document.querySelector('.product-amount');
    if (counter) {
        counter.textContent = totalItems;
        counter.style.display = totalItems > 0 ? 'block' : 'none';
    }
    
    // También actualizar el total en el dropdown si existe
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalElement = document.querySelector('.price-total');
    if (totalElement) {
        totalElement.textContent = total.toFixed(2);
    }
    
    // Actualizar el dropdown del carrito si existe
    const cartItemsContainer = document.querySelector('.cart-items');
    if (cartItemsContainer && typeof window.updateCartDropdown === 'function') {
        window.updateCartDropdown();
    }
}

