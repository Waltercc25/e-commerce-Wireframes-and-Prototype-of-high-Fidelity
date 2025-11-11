// Sistema de Carrito de Compras
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Actualizar cart desde localStorage al inicio
function refreshCart() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
}

// Función para agregar producto al carrito
function addToCart(productId) {
    // Convertir a número para consistencia
    productId = parseInt(productId);
    
    // Intentar obtener producto desde product-data.js primero
    let product = null;
    if (typeof products !== 'undefined' && products[productId]) {
        product = products[productId];
    }
    
    // Si no encontramos el producto en product-data.js, obtenerlo del DOM
    if (!product) {
        const productElement = document.querySelector(`.btn-add-cart[data-id="${productId}"]`)?.closest('.carts');
        if (!productElement) {
            console.error('No se pudo encontrar el producto con ID:', productId);
            return;
        }
        
        const name = productElement.querySelector('.title')?.textContent.trim();
        // Buscar el precio - está en un <p> que contiene un <span> con el precio
        const allParagraphs = productElement.querySelectorAll('p');
        let price = 0;
        for (let p of allParagraphs) {
            const span = p.querySelector('span');
            if (span && span.textContent) {
                const priceText = span.textContent;
                price = parseFloat(priceText.replace(/,/g, ''));
                if (price && price > 0) break;
            }
        }
        const image = productElement.querySelector('img')?.src;
        
        console.log('Producto obtenido del DOM:', { name, price, image, productId }); // Debug
        
        if (!name || !image) {
            console.error('No se pudieron obtener los datos del producto desde el DOM');
            return;
        }
        
        const cartProduct = {
            id: productId,
            name: name,
            price: price,
            image: image,
            quantity: 1
        };
        
        addProductToCart(cartProduct);
        return;
    }
    
    // Si tenemos el producto desde product-data.js
    const cartProduct = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
    };
    
    addProductToCart(cartProduct);
}

function addProductToCart(cartProduct) {
    // Asegurar que cart esté actualizado desde localStorage
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingProduct = cart.find(item => parseInt(item.id) === parseInt(cartProduct.id));
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push(cartProduct);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showCartNotification();
}

// Función para eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id != productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

// Función para actualizar cantidad de producto
function updateQuantity(productId, change) {
    const product = cart.find(item => item.id == productId);
    if (product) {
        product.quantity += change;
        if (product.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
    }
}

// Función para actualizar la UI del carrito
function updateCartUI() {
    // Refrescar cart desde localStorage
    refreshCart();
    
    // Actualizar contador
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const counter = document.querySelector('.product-amount');
    if (counter) {
        counter.textContent = totalItems;
        counter.style.display = totalItems > 0 ? 'block' : 'none';
    }
    
    // Actualizar dropdown del carrito
    updateCartDropdown();
    
    // Actualizar total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalElement = document.querySelector('.price-total');
    if (totalElement) {
        totalElement.textContent = total.toFixed(2);
    }
}

// Función para actualizar el dropdown del carrito
function updateCartDropdown() {
    const cartItemsContainer = document.querySelector('.cart-items');
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="padding: 20px; text-align: center; color: #999;">Tu carrito está vacío</p>';
        const verCarrito = document.querySelector('.vercarrito');
        const pagarBtn = document.querySelector('.btn-pagar');
        if (verCarrito) verCarrito.style.display = 'none';
        if (pagarBtn) pagarBtn.style.display = 'none';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="item">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-content">
                <h5>${item.name}</h5>
                <h6 class="cart-price">$${(item.price * item.quantity).toFixed(2)}</h6>
            </div>
            <span class="quantity-controls">
                <button onclick="updateQuantity(${item.id}, -1)" class="qty-btn">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)" class="qty-btn">+</button>
            </span>
        </div>
    `).join('');
    
    const verCarrito = document.querySelector('.vercarrito');
    const pagarBtn = document.querySelector('.btn-pagar');
    if (verCarrito) verCarrito.style.display = 'block';
    if (pagarBtn) pagarBtn.style.display = 'block';
}

// Función para mostrar notificación de producto agregado
function showCartNotification() {
    // Crear notificación temporal
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = '<i class="fa-solid fa-check"></i> Producto agregado al carrito';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Event listeners cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Actualizar UI del carrito al cargar la página
    updateCartUI();
    
    // Configurar eventos de botones "Agregar al carrito"
    document.querySelectorAll('.btn-add-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const productId = this.getAttribute('data-id');
            console.log('Botón clickeado, productId:', productId); // Debug
            if (productId) {
                addToCart(productId);
            } else {
                console.error('No se encontró data-id en el botón');
            }
        });
    });
    
    // También usar delegación de eventos por si los botones se agregan dinámicamente
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-add-cart') || e.target.closest('.btn-add-cart')) {
            e.preventDefault();
            const button = e.target.classList.contains('btn-add-cart') ? e.target : e.target.closest('.btn-add-cart');
            const productId = button.getAttribute('data-id');
            if (productId) {
                addToCart(productId);
            }
        }
    });
    
    // Configurar evento del icono del carrito para mostrar/ocultar dropdown
    const cartIcon = document.getElementById('cart-icon');
    const cartDropdown = document.getElementById('products-id');
    const closeBtn = document.querySelector('.close-btn');
    
    if (cartIcon && cartDropdown) {
        // Mostrar al hacer hover
        cartIcon.addEventListener('mouseenter', function() {
            cartDropdown.style.display = 'block';
        });
        
        // Mantener visible cuando el mouse está sobre el dropdown
        cartDropdown.addEventListener('mouseenter', function() {
            cartDropdown.style.display = 'block';
        });
        
        // Ocultar cuando el mouse sale
        cartDropdown.addEventListener('mouseleave', function() {
            cartDropdown.style.display = 'none';
        });
        
        // Botón cerrar
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                cartDropdown.style.display = 'none';
            });
        }
    }
    
    // Configurar enlaces de acciones del carrito
    const verCarritoBtn = document.querySelector('.vercarrito');
    if (verCarritoBtn) {
        verCarritoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'cart.html';
        });
    }
    
    const pagarBtn = document.querySelector('.btn-pagar');
    if (pagarBtn) {
        pagarBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (cart.length > 0) {
                window.location.href = 'checkout.html';
            } else {
                alert('Tu carrito está vacío');
            }
        });
    }
});

// Hacer funciones disponibles globalmente
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;

