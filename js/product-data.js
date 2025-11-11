// Base de datos de productos
const products = {
    1: {
        id: 1,
        name: "Laptop Gaming Pro 15.6\"",
        price: 1299,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "Laptop de alto rendimiento diseñada para gaming y productividad.",
        details: [
            "Procesador Intel Core i7 de 11ª generación",
            "16GB RAM DDR4",
            "Disco duro SSD 512GB",
            "Tarjeta gráfica NVIDIA RTX 3060",
            "Pantalla Full HD 15.6 pulgadas 144Hz",
            "Teclado retroiluminado RGB",
            "Batería de larga duración",
            "Windows 11 preinstalado"
        ],
        category: "Laptops",
        brand: "Gaming"
    },
    2: {
        id: 2,
        name: "Audífonos Wireless Premium",
        price: 249,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
        description: "Audífonos inalámbricos de alta calidad con cancelación de ruido activa.",
        details: [
            "Cancelación de ruido activa (ANC)",
            "Batería de hasta 30 horas de reproducción",
            "Bluetooth 5.0",
            "Sonido Hi-Fi de alta fidelidad",
            "Resistente al agua (IPX5)",
            "Control táctil",
            "Micrófono integrado con reducción de ruido",
            "Carga rápida USB-C"
        ],
        category: "Audio",
        brand: "Audio Pro"
    },
    3: {
        id: 3,
        name: "Mouse Gaming RGB 16000 DPI",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&h=600&fit=crop",
        description: "Mouse gaming de precisión con sensor óptico avanzado e iluminación RGB.",
        details: [
            "Sensor óptico de hasta 16,000 DPI",
            "Iluminación RGB personalizable",
            "6 botones programables",
            "Diseño ergonómico para gaming",
            "Cable reforzado resistente",
            "Peso ajustable",
            "Pies de Teflon para deslizamiento suave",
            "Software de personalización incluido"
        ],
        category: "Gaming"
    },
    4: {
        id: 4,
        name: "Teclado Mecánico RGB",
        price: 159,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&h=600&fit=crop",
        description: "Teclado mecánico gaming con switches personalizables e iluminación RGB.",
        details: [
            "Switches mecánicos personalizables",
            "Iluminación RGB completa",
            "Construcción de aluminio",
            "Reposo para muñecas incluido",
            "Anti-ghosting y N-key rollover",
            "Software de personalización",
            "Cable USB-C desmontable",
            "Resistente a derrames"
        ],
        category: "Gaming"
    },
    5: {
        id: 5,
        name: "Monitor 4K UHD 27 pulgadas",
        price: 449,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=600&fit=crop",
        description: "Monitor 4K Ultra HD con tecnología HDR para una experiencia visual excepcional.",
        details: [
            "Resolución 4K UHD (3840 x 2160)",
            "Panel IPS de 27 pulgadas",
            "Tecnología HDR10",
            "Tasa de refresco 60Hz",
            "Tiempo de respuesta 5ms",
            "Puertos HDMI, DisplayPort y USB-C",
            "Ajuste de altura, inclinación y rotación",
            "Modo de bajo consumo energético"
        ],
        category: "Accesorios"
    },
    6: {
        id: 6,
        name: "Tablet Pro 12.9\" con Lápiz",
        price: 999,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop",
        description: "Tablet profesional de alta gama con lápiz digital incluido para creatividad y productividad.",
        details: [
            "Pantalla Retina de 12.9 pulgadas",
            "Procesador de última generación",
            "128GB de almacenamiento",
            "Lápiz digital incluido con precisión milimétrica",
            "Cámara trasera de 12MP y frontal de 7MP",
            "Batería de hasta 10 horas",
            "Conexión WiFi y opción 4G/5G",
            "Sistema operativo actualizado"
        ],
        category: "Laptops",
        brand: "Gaming"
    },
    7: {
        id: 7,
        name: "Smartwatch Deportivo Pro",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop",
        description: "Smartwatch avanzado con funciones de seguimiento deportivo y monitoreo de salud.",
        details: [
            "Pantalla AMOLED táctil",
            "Resistente al agua (5ATM)",
            "GPS integrado",
            "Monitor de frecuencia cardíaca",
            "Más de 50 modos de ejercicio",
            "Batería de hasta 7 días",
            "Notificaciones de smartphone",
            "Carga inalámbrica"
        ],
        category: "Accesorios"
    },
    8: {
        id: 8,
        name: "Cámara Web 4K con Micrófono",
        price: 129,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=600&fit=crop",
        description: "Cámara web profesional con resolución 4K y micrófono estéreo integrado.",
        details: [
            "Resolución 4K Ultra HD",
            "Micrófono estéreo con cancelación de ruido",
            "Autoenfoque automático",
            "Ángulo de visión ajustable",
            "Iluminación automática",
            "Compatible con Windows, Mac y Linux",
            "Soporte universal incluido",
            "Privacidad: cubierta de lente incluida"
        ],
        category: "Accesorios"
    },
    9: {
        id: 9,
        name: "Dell XPS 15 Laptop Pro",
        price: 1499,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "Laptop Dell XPS de alta gama con pantalla 4K y procesador Intel de última generación.",
        details: [
            "Procesador Intel Core i7 de 12ª generación",
            "32GB RAM DDR5",
            "Disco SSD 1TB NVMe",
            "Pantalla 15.6\" 4K OLED táctil",
            "Tarjeta gráfica NVIDIA RTX 3050",
            "Batería de hasta 12 horas",
            "Construcción de aluminio premium",
            "Windows 11 Pro preinstalado"
        ],
        category: "Laptops",
        brand: "Dell"
    },
    10: {
        id: 10,
        name: "Dell Inspiron 14 5000",
        price: 899,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "Laptop Dell versátil para trabajo y entretenimiento con diseño elegante.",
        details: [
            "Procesador Intel Core i5 de 11ª generación",
            "16GB RAM DDR4",
            "Disco SSD 512GB",
            "Pantalla Full HD 14 pulgadas",
            "Gráficos Intel Iris Xe",
            "Batería de larga duración",
            "Teclado retroiluminado",
            "Windows 11 Home"
        ],
        category: "Laptops",
        brand: "Dell"
    },
    11: {
        id: 11,
        name: "Asus ROG Zephyrus G15",
        price: 1699,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "Laptop gaming Asus ROG con potencia extrema y diseño ultradelgado.",
        details: [
            "Procesador AMD Ryzen 9 5900HS",
            "32GB RAM DDR4",
            "Disco SSD 1TB NVMe",
            "Pantalla QHD 15.6\" 165Hz",
            "Tarjeta gráfica NVIDIA RTX 3070",
            "Teclado RGB per-key",
            "Sistema de refrigeración avanzado",
            "Windows 11 Home"
        ],
        category: "Laptops",
        brand: "Asus"
    },
    12: {
        id: 12,
        name: "Asus ZenBook 14 UX3404",
        price: 1199,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "Ultrabook Asus ZenBook elegante y potente para profesionales.",
        details: [
            "Procesador Intel Core i7 de 13ª generación",
            "16GB RAM LPDDR5",
            "Disco SSD 512GB",
            "Pantalla OLED 14\" 2.8K",
            "Gráficos Intel Iris Xe",
            "Diseño ultra delgado 1.5cm",
            "Batería de hasta 15 horas",
            "Windows 11 Pro"
        ],
        category: "Laptops",
        brand: "Asus"
    },
    13: {
        id: 13,
        name: "Apple MacBook Pro 14\" M3",
        price: 1999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "MacBook Pro con chip M3 de Apple, potencia y rendimiento excepcionales.",
        details: [
            "Chip Apple M3 Pro",
            "18GB RAM unificada",
            "Disco SSD 512GB",
            "Pantalla Liquid Retina XDR 14.2\"",
            "Hasta 18 horas de batería",
            "Cámara FaceTime HD 1080p",
            "Sistema de sonido de 6 altavoces",
            "macOS Sonoma preinstalado"
        ],
        category: "Laptops",
        brand: "Apple"
    },
    14: {
        id: 14,
        name: "Apple MacBook Air 13\" M2",
        price: 1299,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "MacBook Air ultra delgada con chip M2, perfecta para trabajo y creatividad.",
        details: [
            "Chip Apple M2",
            "8GB RAM unificada",
            "Disco SSD 256GB",
            "Pantalla Liquid Retina 13.6\"",
            "Hasta 18 horas de batería",
            "Cámara FaceTime HD 1080p",
            "Diseño sin ventilador",
            "macOS Sonoma preinstalado"
        ],
        category: "Laptops",
        brand: "Apple"
    },
    15: {
        id: 15,
        name: "HP Pavilion 15 Gaming",
        price: 1099,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "Laptop HP Gaming con potencia para jugar y trabajar sin límites.",
        details: [
            "Procesador AMD Ryzen 7 5800H",
            "16GB RAM DDR4",
            "Disco SSD 512GB",
            "Pantalla Full HD 15.6\" 144Hz",
            "Tarjeta gráfica NVIDIA GTX 1650",
            "Teclado retroiluminado RGB",
            "Audio B&O premium",
            "Windows 11 Home"
        ],
        category: "Laptops",
        brand: "HP"
    },
    16: {
        id: 16,
        name: "HP EliteBook 840 G9",
        price: 1399,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "Laptop empresarial HP EliteBook con seguridad avanzada y durabilidad militar.",
        details: [
            "Procesador Intel Core i7 de 12ª generación",
            "16GB RAM DDR5",
            "Disco SSD 512GB",
            "Pantalla Full HD 14\" antirreflejo",
            "Gráficos Intel Iris Xe",
            "Certificación MIL-STD 810H",
            "Batería de hasta 12 horas",
            "Windows 11 Pro"
        ],
        category: "Laptops",
        brand: "HP"
    },
    17: {
        id: 17,
        name: "MSI Katana GF66 Gaming",
        price: 1199,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "Laptop gaming MSI con diseño agresivo y rendimiento potente.",
        details: [
            "Procesador Intel Core i7 de 11ª generación",
            "16GB RAM DDR4",
            "Disco SSD 512GB NVMe",
            "Pantalla Full HD 15.6\" 144Hz",
            "Tarjeta gráfica NVIDIA RTX 3060",
            "Teclado SteelSeries RGB",
            "Cooler Boost 5",
            "Windows 11 Home"
        ],
        category: "Laptops",
        brand: "MSI"
    },
    18: {
        id: 18,
        name: "MSI Creator Z16 Professional",
        price: 1899,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
        description: "Laptop MSI Creator para profesionales creativos con pantalla 4K.",
        details: [
            "Procesador Intel Core i9 de 12ª generación",
            "32GB RAM DDR5",
            "Disco SSD 1TB NVMe",
            "Pantalla 4K UHD 16\" táctil",
            "Tarjeta gráfica NVIDIA RTX 3070 Ti",
            "Pantalla Calibrada 100% DCI-P3",
            "Batería de hasta 10 horas",
            "Windows 11 Pro"
        ],
        category: "Laptops",
        brand: "MSI"
    },
    19: {
        id: 19,
        name: "Bocina JBL Flip 6 Portátil",
        price: 149,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop",
        description: "Bocina Bluetooth JBL con sonido potente y resistencia al agua.",
        details: [
            "Bluetooth 5.1",
            "Sonido estéreo potente",
            "Resistente al agua IPX7",
            "Batería de hasta 12 horas",
            "Diseño portátil compacto",
            "Carga USB-C",
            "Ecualización JBL PartyBoost",
            "Múltiples colores disponibles"
        ],
        category: "Audio",
        brand: "JBL"
    },
    20: {
        id: 20,
        name: "Bocina JBL Charge 5 Premium",
        price: 199,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop",
        description: "Bocina JBL con batería de gran capacidad y sonido Hi-Fi.",
        details: [
            "Bluetooth 5.1",
            "Batería de 20 horas de reproducción",
            "Carga inalámbrica para dispositivos",
            "Resistente al agua IPX7",
            "Sonido estéreo 360°",
            "Ecualizador JBL PartyBoost",
            "Bass radiante",
            "Aplicación JBL Portable"
        ],
        category: "Audio",
        brand: "JBL"
    },
    21: {
        id: 21,
        name: "Audífonos MSI Immerse GH70 Gaming",
        price: 129,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
        description: "Audífonos gaming MSI con sonido surround 7.1 y micrófono desmontable.",
        details: [
            "Sonido surround virtual 7.1",
            "Controladores de 50mm",
            "Micrófono desmontable con cancelación de ruido",
            "Iluminación RGB personalizable",
            "Cable USB-A con control integrado",
            "Compatibilidad multiplataforma",
            "Cascos ajustables con almohadillas cómodas",
            "Software MSI Gaming Center"
        ],
        category: "Audio",
        brand: "MSI"
    },
    22: {
        id: 22,
        name: "Audífonos MSI Immerse GH61 Wireless",
        price: 179,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
        description: "Audífonos gaming inalámbricos MSI con baja latencia y calidad de sonido profesional.",
        details: [
            "Conexión inalámbrica 2.4GHz",
            "Latencia ultra baja <20ms",
            "Batería de hasta 20 horas",
            "Sonido surround 7.1 virtual",
            "Controladores de 50mm",
            "Micrófono con cancelación de ruido",
            "Iluminación RGB",
            "Compatibilidad PC, PlayStation, Xbox"
        ],
        category: "Audio",
        brand: "MSI"
    },
    23: {
        id: 23,
        name: "Bocina JBL Xtreme 3 Bluetooth",
        price: 379,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop",
        description: "Bocina JBL de gran tamaño con sonido potente y autonomía extendida.",
        details: [
            "Bluetooth 5.1",
            "Batería de 15 horas",
            "Resistente al agua IPX67",
            "Sonido estéreo potente",
            "Carga rápida USB-C",
            "JBL PartyBoost para conectar múltiples bocinas",
            "Bandas portátiles incluidas",
            "Sonido de alta fidelidad"
        ],
        category: "Audio",
        brand: "JBL"
    },
    24: {
        id: 24,
        name: "Audífonos Sony WH-1000XM5 Premium",
        price: 399,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
        description: "Audífonos Sony con cancelación de ruido líder en la industria.",
        details: [
            "Cancelación de ruido líder de la industria",
            "Batería de hasta 30 horas",
            "Carga rápida de 3 minutos = 3 horas",
            "Controladores de 30mm optimizados",
            "Bluetooth 5.2 multipunto",
            "Aplicación Sony Headphones Connect",
            "Diseño cómodo y premium",
            "Modo ambiente ajustable"
        ],
        category: "Audio",
        brand: "Sony"
    },
    25: {
        id: 25,
        name: "Bocina Bose SoundLink Revolve+",
        price: 329,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop",
        description: "Bocina Bose con sonido omnidireccional y diseño elegante.",
        details: [
            "Sonido 360° omnidireccional",
            "Bluetooth con rango de hasta 9 metros",
            "Batería de hasta 16 horas",
            "Resistente al agua IPX4",
            "Altavoz dual pasivo",
            "Conexión multipunto",
            "Aplicación Bose Connect",
            "Calidad de sonido Bose"
        ],
        category: "Audio",
        brand: "Bose"
    },
    26: {
        id: 26,
        name: "Audífonos Audio-Technica ATH-M50x",
        price: 179,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
        description: "Audífonos profesionales Audio-Technica con monitorización de estudio.",
        details: [
            "Controladores de 45mm con imanes de neodimio",
            "Respuesta de frecuencia excepcional",
            "Plegable para fácil transporte",
            "Cables desmontables (3 incluidos)",
            "Aislamiento de ruido pasivo",
            "Almohadillas cómodas y reemplazables",
            "Diseño profesional",
            "Ideal para DJs y productores"
        ],
        category: "Audio",
        brand: "Audio-Technica"
    },
    27: {
        id: 27,
        name: "Bocina JBL PartyBox 310",
        price: 549,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop",
        description: "Bocina JBL PartyBox de gran tamaño para fiestas y eventos.",
        details: [
            "240W de potencia total",
            "Batería de hasta 18 horas",
            "Efectos de luz RGB dinámicos",
            "Micrófono incluido con eco",
            "Entrada de guitarra",
            "Bluetooth 5.1",
            "Resistente al agua IPX4",
            "Soundboost para conectar múltiples unidades"
        ],
        category: "Audio",
        brand: "JBL"
    },
    28: {
        id: 28,
        name: "PlayStation 5 Console",
        price: 499,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=600&fit=crop",
        description: "Consola PlayStation 5 con tecnología de próxima generación y gráficos 4K.",
        details: [
            "CPU AMD Zen 2 personalizado",
            "GPU AMD RDNA 2 con ray tracing",
            "16GB RAM GDDR6",
            "825GB SSD ultra rápido",
            "Resolución hasta 8K",
            "120fps en juegos compatibles",
            "Controlador DualSense incluido",
            "Compatibilidad con PS4"
        ],
        category: "Gaming",
        brand: "PlayStation"
    },
    29: {
        id: 29,
        name: "PlayStation 5 Digital Edition",
        price: 399,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=600&fit=crop",
        description: "PlayStation 5 Digital Edition sin lector de discos, solo descargas digitales.",
        details: [
            "CPU AMD Zen 2 personalizado",
            "GPU AMD RDNA 2 con ray tracing",
            "16GB RAM GDDR6",
            "825GB SSD ultra rápido",
            "Resolución hasta 8K",
            "120fps en juegos compatibles",
            "Controlador DualSense incluido",
            "Solo juegos digitales"
        ],
        category: "Gaming",
        brand: "PlayStation"
    },
    30: {
        id: 30,
        name: "PlayStation 4 Pro 1TB",
        price: 349,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=600&fit=crop",
        description: "Consola PlayStation 4 Pro con potencia mejorada y gráficos 4K HDR.",
        details: [
            "Procesador AMD Jaguar de 8 núcleos",
            "GPU AMD con 4.20 TFLOPS",
            "8GB RAM GDDR5",
            "Disco duro 1TB",
            "Resolución 4K y HDR",
            "Compatibilidad con PS VR",
            "Controlador DualShock 4 incluido",
            "Biblioteca de juegos PS4"
        ],
        category: "Gaming",
        brand: "PlayStation"
    },
    31: {
        id: 31,
        name: "PlayStation 4 Slim 1TB",
        price: 279,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=600&fit=crop",
        description: "PlayStation 4 Slim con diseño compacto y excelente relación calidad-precio.",
        details: [
            "Procesador AMD Jaguar de 8 núcleos",
            "GPU AMD con 1.84 TFLOPS",
            "8GB RAM GDDR5",
            "Disco duro 1TB",
            "Resolución Full HD",
            "Compatibilidad HDR",
            "Controlador DualShock 4 incluido",
            "Biblioteca de juegos PS4"
        ],
        category: "Gaming",
        brand: "PlayStation"
    },
    32: {
        id: 32,
        name: "Nintendo Switch OLED",
        price: 349,
        image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&h=600&fit=crop",
        description: "Nintendo Switch OLED con pantalla OLED mejorada y mayor almacenamiento.",
        details: [
            "Pantalla OLED de 7 pulgadas",
            "64GB de almacenamiento interno",
            "Batería mejorada",
            "Modo TV, Portátil y Tabletop",
            "Joy-Con incluidos",
            "Soporte mejorado",
            "Audio estéreo mejorado",
            "Puerto Ethernet en el dock"
        ],
        category: "Gaming",
        brand: "Nintendo"
    },
    33: {
        id: 33,
        name: "Nintendo Switch Lite",
        price: 199,
        image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&h=600&fit=crop",
        description: "Nintendo Switch Lite diseñada específicamente para juego portátil.",
        details: [
            "Pantalla táctil de 5.5 pulgadas",
            "32GB de almacenamiento interno",
            "Batería de hasta 7 horas",
            "Diseño compacto y ligero",
            "Controles integrados",
            "Múltiples colores disponibles",
            "Compatible con todos los juegos Switch portátiles",
            "Carga USB-C"
        ],
        category: "Gaming",
        brand: "Nintendo"
    },
    34: {
        id: 34,
        name: "PlayStation 5 Bundle con Spiderman",
        price: 599,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=600&fit=crop",
        description: "Pack PlayStation 5 con juego exclusivo Marvel's Spider-Man 2 incluido.",
        details: [
            "Consola PlayStation 5 completa",
            "Juego Marvel's Spider-Man 2 incluido",
            "Controlador DualSense",
            "825GB SSD",
            "Resolución 4K/8K",
            "Ray tracing y 120fps",
            "Compatibilidad total con PS4",
            "Manual y garantía"
        ],
        category: "Gaming",
        brand: "PlayStation"
    },
    35: {
        id: 35,
        name: "PlayStation 4 Slim Bundle 1TB + 3 Juegos",
        price: 329,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=600&fit=crop",
        description: "Pack PlayStation 4 Slim con 3 juegos populares incluidos.",
        details: [
            "Consola PlayStation 4 Slim 1TB",
            "3 juegos seleccionados incluidos",
            "Controlador DualShock 4",
            "Cable HDMI",
            "Resolución Full HD con HDR",
            "Compatibilidad con PS VR",
            "Suscripción a PlayStation Plus de prueba",
            "Manual de usuario"
        ],
        category: "Gaming",
        brand: "PlayStation"
    },
    36: {
        id: 36,
        name: "Nintendo Switch + Mario Kart 8 Deluxe",
        price: 399,
        image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&h=600&fit=crop",
        description: "Pack Nintendo Switch con el juego Mario Kart 8 Deluxe incluido.",
        details: [
            "Consola Nintendo Switch completa",
            "Juego Mario Kart 8 Deluxe incluido",
            "Joy-Con izquierdo y derecho",
            "Dock para TV",
            "32GB de almacenamiento",
            "Modo TV, Portátil y Tabletop",
            "Cable HDMI",
            "Cargador AC"
        ],
        category: "Gaming",
        brand: "Nintendo"
    }
};

