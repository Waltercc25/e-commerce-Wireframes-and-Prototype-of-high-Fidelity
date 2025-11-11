// Script para la página de categoría con filtros

let allProducts = [];
let filteredProducts = [];
let currentCategory = '';
let activeFilters = {
    minPrice: 0,
    maxPrice: 2000,
    brands: []
};

document.addEventListener('DOMContentLoaded', function() {
    // Obtener categoría de la URL
    const urlParams = new URLSearchParams(window.location.search);
    currentCategory = urlParams.get('cat') || 'Todos';
    
    // Actualizar título
    const categoryTitle = document.getElementById('category-title');
    if (categoryTitle) {
        categoryTitle.textContent = currentCategory;
    }
    
    // Actualizar menú activo
    updateActiveMenu();
    
    // Cargar productos
    loadProducts();
    
    // Configurar slider de precio
    setupPriceSlider();
});

function updateActiveMenu() {
    document.querySelectorAll('.menu-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href.includes(`cat=${currentCategory}`)) {
            link.classList.add('active');
        }
    });
}

function loadProducts() {
    if (typeof products === 'undefined') {
        console.error('product-data.js no está cargado');
        return;
    }
    
    // Convertir objeto de productos a array
    allProducts = Object.values(products);
    
    // Filtrar por categoría
    if (currentCategory && currentCategory !== 'Todos') {
        filteredProducts = allProducts.filter(product => 
            product.category === currentCategory
        );
    } else {
        filteredProducts = [...allProducts];
    }
    
    // Cargar marcas disponibles
    loadBrands();
    
    // Mostrar productos
    displayProducts(filteredProducts);
}

function loadBrands() {
    // Extraer marcas únicas de los productos filtrados
    const brandsSet = new Set();
    
    filteredProducts.forEach(product => {
        // Si el producto tiene marca definida, usarla
        if (product.brand) {
            brandsSet.add(product.brand);
        }
    });
    
    // Definir marcas disponibles por categoría si no hay productos con marca
    const brandsByCategory = {
        'Laptops': ['Dell', 'Asus', 'Apple', 'HP', 'MSI'],
        'Audio': ['JBL', 'MSI', 'Sony', 'Bose', 'Audio-Technica', 'Sennheiser'],
        'Gaming': ['PlayStation', 'Nintendo', 'Logitech', 'Razer', 'Corsair', 'SteelSeries', 'HyperX', 'MSI'],
        'Accesorios': ['Samsung', 'LG', 'Apple', 'Logitech', 'Microsoft']
    };
    
    // Si no encontramos marcas en los productos, usar las predefinidas
    let availableBrands = brandsSet.size > 0 ? Array.from(brandsSet) : (brandsByCategory[currentCategory] || []);
    
    // Si no hay categoría específica, mostrar todas las marcas
    if (!currentCategory || currentCategory === 'Todos') {
        availableBrands = [
            'Dell', 'Asus', 'Apple', 'HP', 'MSI',
            'Sony', 'Bose', 'JBL', 'Audio-Technica', 'Sennheiser',
            'PlayStation', 'Nintendo', 'Logitech', 'Razer', 'Corsair', 'SteelSeries', 'HyperX',
            'Samsung', 'LG', 'Microsoft'
        ];
    }
    
    // Renderizar checkboxes de marcas
    const brandFilter = document.getElementById('brand-filter');
    if (brandFilter) {
        if (availableBrands.length === 0) {
            brandFilter.innerHTML = '<p style="color: #999; font-size: 0.9rem;">No hay marcas disponibles</p>';
            return;
        }
        
        brandFilter.innerHTML = availableBrands.sort().map(brand => `
            <div class="brand-checkbox">
                <input type="checkbox" id="brand-${brand.replace(/\s+/g, '-')}" value="${brand}" onchange="toggleBrand('${brand}')">
                <label for="brand-${brand.replace(/\s+/g, '-')}">${brand}</label>
            </div>
        `).join('');
    }
}

function toggleBrand(brand) {
    const brandId = brand.replace(/\s+/g, '-');
    const checkbox = document.getElementById(`brand-${brandId}`);
    if (checkbox && checkbox.checked) {
        if (!activeFilters.brands.includes(brand)) {
            activeFilters.brands.push(brand);
        }
    } else {
        activeFilters.brands = activeFilters.brands.filter(b => b !== brand);
    }
    applyFilters();
}

// Hacer función disponible globalmente
window.toggleBrand = toggleBrand;
window.applyPriceFilter = applyPriceFilter;
window.clearAllFilters = clearAllFilters;

function applyPriceFilter() {
    const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
    const maxPrice = parseFloat(document.getElementById('max-price').value) || 2000;
    
    activeFilters.minPrice = minPrice;
    activeFilters.maxPrice = maxPrice;
    
    applyFilters();
}

function setupPriceSlider() {
    const slider = document.getElementById('price-slider');
    const maxPriceInput = document.getElementById('max-price');
    
    if (slider && maxPriceInput) {
        slider.addEventListener('input', function() {
            maxPriceInput.value = this.value;
        });
        
        maxPriceInput.addEventListener('input', function() {
            const value = parseFloat(this.value) || 2000;
            slider.value = Math.min(value, 2000);
        });
    }
}

function applyFilters() {
    filteredProducts = allProducts.filter(product => {
        // Filtro por categoría
        if (currentCategory && currentCategory !== 'Todos') {
            if (product.category !== currentCategory) return false;
        }
        
        // Filtro por precio
        if (product.price < activeFilters.minPrice || product.price > activeFilters.maxPrice) {
            return false;
        }
        
        // Filtro por marca
        if (activeFilters.brands.length > 0) {
            let matchesBrand = false;
            
            activeFilters.brands.forEach(brand => {
                // Primero verificar si el producto tiene el campo brand
                if (product.brand && product.brand.toLowerCase() === brand.toLowerCase()) {
                    matchesBrand = true;
                }
                // Si no, buscar en el nombre del producto
                else {
                    const productName = product.name.toLowerCase();
                    const brandLower = brand.toLowerCase();
                    
                    // Buscar coincidencias exactas de marca en el nombre
                    if (productName.includes(brandLower)) {
                        matchesBrand = true;
                    }
                    // También buscar por palabras clave relacionadas para compatibilidad
                    if (brand.includes('Gaming') && (productName.includes('gaming') || productName.includes('rgb'))) {
                        matchesBrand = true;
                    }
                    if (brand.includes('Pro') && productName.includes('pro')) {
                        matchesBrand = true;
                    }
                    if (brand.includes('Wireless') && (productName.includes('wireless') || productName.includes('inalámbrico'))) {
                        matchesBrand = true;
                    }
                }
            });
            
            if (!matchesBrand) return false;
        }
        
        return true;
    });
    
    displayProducts(filteredProducts);
}

function clearAllFilters() {
    activeFilters.minPrice = 0;
    activeFilters.maxPrice = 2000;
    activeFilters.brands = [];
    
    // Limpiar inputs
    document.getElementById('min-price').value = '';
    document.getElementById('max-price').value = '';
    document.getElementById('price-slider').value = 2000;
    
    // Limpiar checkboxes
    document.querySelectorAll('#brand-filter input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    applyFilters();
}

function displayProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    const resultsCount = document.getElementById('results-count');
    
    if (!productsGrid) return;
    
    // Actualizar contador
    if (resultsCount) {
        resultsCount.textContent = `${products.length} producto${products.length !== 1 ? 's' : ''} encontrado${products.length !== 1 ? 's' : ''}`;
    }
    
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i class="fa-solid fa-box-open" style="font-size: 4rem; color: #ccc; margin-bottom: 20px;"></i>
                <h3 style="color: #666; margin-bottom: 10px;">No se encontraron productos</h3>
                <p style="color: #999;">Intenta ajustar los filtros</p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="carts">
            <div>
                <img src="${product.image}" alt="${product.name}">
            </div>
            <p class="title">${product.name}</p>
            <p>$${product.price.toLocaleString()}</p>
            <div class="product-buttons">
                <a href="product-detail.html?id=${product.id}" data-id="${product.id}" class="btn-view">Ver producto</a>
                <a href="#" data-id="${product.id}" class="btn-add-cart">Agregar al carrito</a>
            </div>
        </div>
    `).join('');
    
    // No es necesario agregar event listeners aquí porque app.js ya maneja
    // los botones .btn-add-cart usando delegación de eventos a nivel de documento
}

