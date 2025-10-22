// ========================================
// PROGRAMACIÓN FUNCIONAL - TIENDA DE AUTOS
// ========================================

// Base de datos de autos con características reales
const carsDatabase = [
    {
        id: 1,
        brand: "Toyota",
        model: "Corolla",
        year: 2023,
        price: 25000,
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500&h=300&fit=crop",
        engine: "2.0L 4-Cilindros",
        transmission: "CVT Automático",
        fuelType: "Gasolina",
        mileage: "8.5L/100km",
        horsepower: 169,
        features: ["Aire Acondicionado", "Bluetooth", "Cámara de Reversa", "Cruise Control", "Apple CarPlay", "Android Auto"],
        description: "Sedán compacto confiable con excelente eficiencia de combustible"
    },
    {
        id: 2,
        brand: "Honda",
        model: "Civic",
        year: 2022,
        price: 22000,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&h=300&fit=crop&auto=format&q=80",
        engine: "1.5L Turbo 4-Cilindros",
        transmission: "CVT Automático",
        fuelType: "Gasolina",
        mileage: "7.8L/100km",
        horsepower: 180,
        features: ["Aire Acondicionado", "Cámara de Reversa", "Sensores de Estacionamiento", "Sistema de Sonido Premium", "Llantas de Aleación"],
        description: "Deportivo y eficiente con tecnología Honda Sensing"
    },
    {
        id: 3,
        brand: "BMW",
        model: "X3",
        year: 2023,
        price: 45000,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&h=300&fit=crop&auto=format&q=80",
        engine: "2.0L Turbo 4-Cilindros",
        transmission: "Automático 8 Velocidades",
        fuelType: "Gasolina",
        mileage: "9.2L/100km",
        horsepower: 248,
        features: ["xDrive AWD", "Navegación GPS", "Asientos de Cuero", "Techo Solar", "Sistema de Sonido Harman Kardon", "Asientos Calefactables"],
        description: "SUV de lujo con tracción integral y tecnología BMW iDrive"
    },
    {
        id: 4,
        brand: "Mercedes",
        model: "C-Class",
        year: 2022,
        price: 40000,
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&h=300&fit=crop",
        engine: "2.0L Turbo 4-Cilindros",
        transmission: "Automático 9G-TRONIC",
        fuelType: "Gasolina",
        mileage: "8.9L/100km",
        horsepower: 255,
        features: ["4MATIC AWD", "MBUX Multimedia", "Asientos de Cuero", "Ambient Lighting", "Burmester Sound System", "Asientos con Masaje"],
        description: "Sedán de lujo con tecnología Mercedes-Benz MBUX"
    },
    {
        id: 5,
        brand: "Audi",
        model: "A4",
        year: 2023,
        price: 38000,
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500&h=300&fit=crop",
        engine: "2.0L TFSI Turbo",
        transmission: "S tronic 7 Velocidades",
        fuelType: "Gasolina",
        mileage: "8.1L/100km",
        horsepower: 201,
        features: ["quattro AWD", "Virtual Cockpit", "Techo Solar", "Bang & Olufsen Audio", "Asientos Deportivos", "Luces LED Matrix"],
        description: "Sedán premium con tracción quattro y tecnología virtual"
    },
    {
        id: 6,
        brand: "Ford",
        model: "Mustang",
        year: 2022,
        price: 35000,
        image: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=500&h=300&fit=crop&auto=format&q=80",
        engine: "5.0L V8",
        transmission: "Manual 6 Velocidades",
        fuelType: "Gasolina",
        mileage: "12.5L/100km",
        horsepower: 450,
        features: ["V8 Coyote", "Suspensión Deportiva", "Escape Deportivo", "Llantas de 19\"", "Asientos Recaro", "Modo Track"],
        description: "Muscle car legendario con motor V8 y transmisión manual"
    },
    {
        id: 7,
        brand: "Chevrolet",
        model: "Camaro",
        year: 2023,
        price: 32000,
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&h=300&fit=crop",
        engine: "2.0L Turbo 4-Cilindros",
        transmission: "Automático 8 Velocidades",
        fuelType: "Gasolina",
        mileage: "9.8L/100km",
        horsepower: 275,
        features: ["Turbo 4-Cilindros", "Suspensión FE3", "Escape Deportivo", "Llantas de 20\"", "Asientos Deportivos", "MyLink Infotainment"],
        description: "Deportivo americano con motor turbo y diseño agresivo"
    },
    {
        id: 8,
        brand: "Nissan",
        model: "Altima",
        year: 2022,
        price: 20000,
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&h=300&fit=crop",
        engine: "2.5L 4-Cilindros",
        transmission: "CVT Automático",
        fuelType: "Gasolina",
        mileage: "8.3L/100km",
        horsepower: 188,
        features: ["Aire Acondicionado", "Cruise Control", "Cámara de Reversa", "NissanConnect", "Asientos Calefactables", "Llantas de Aleación"],
        description: "Sedán familiar con tecnología ProPILOT Assist"
    },
    {
        id: 9,
        brand: "Hyundai",
        model: "Elantra",
        year: 2023,
        price: 18000,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&h=300&fit=crop&auto=format&q=80",
        engine: "2.0L 4-Cilindros",
        transmission: "CVT Automático",
        fuelType: "Gasolina",
        mileage: "7.9L/100km",
        horsepower: 147,
        features: ["Aire Acondicionado", "Android Auto", "Apple CarPlay", "Cámara de Reversa", "Bluetooth", "USB Ports"],
        description: "Sedán compacto con garantía de 5 años y tecnología moderna"
    },
    {
        id: 10,
        brand: "Kia",
        model: "Forte",
        year: 2022,
        price: 16000,
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500&h=300&fit=crop",
        engine: "2.0L 4-Cilindros",
        transmission: "CVT Automático",
        fuelType: "Gasolina",
        mileage: "8.1L/100km",
        horsepower: 147,
        features: ["Aire Acondicionado", "Bluetooth", "USB Ports", "Cruise Control", "Cámara de Reversa", "Llantas de Aleación"],
        description: "Sedán económico con excelente valor y garantía extendida"
    },
    {
        id: 11,
        brand: "Volkswagen",
        model: "Jetta",
        year: 2023,
        price: 24000,
        image: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=500&h=300&fit=crop&auto=format&q=80",
        engine: "1.4L TSI Turbo",
        transmission: "Automático 8 Velocidades",
        fuelType: "Gasolina",
        mileage: "7.2L/100km",
        horsepower: 147,
        features: ["Motor TSI Turbo", "Sistema de Sonido", "VW Car-Net", "Asientos Deportivos", "Llantas de Aleación", "Climatizador Automático"],
        description: "Sedán alemán con motor turbo y tecnología VW Car-Net"
    },
    {
        id: 12,
        brand: "Mazda",
        model: "CX-5",
        year: 2022,
        price: 28000,
        image: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=500&h=300&fit=crop&auto=format&q=80",
        engine: "2.5L 4-Cilindros",
        transmission: "Automático 6 Velocidades",
        fuelType: "Gasolina",
        mileage: "9.1L/100km",
        horsepower: 187,
        features: ["i-ACTIV AWD", "Techo Solar", "Cámara de Reversa", "Mazda Connect", "Asientos de Cuero", "Bose Audio System"],
        description: "SUV compacto con tracción i-ACTIV AWD y tecnología Mazda Connect"
    }
];

// ========================================
// FUNCIONES DE PROGRAMACIÓN FUNCIONAL
// ========================================

// Variables globales
let filteredCars = [...carsDatabase];

// Elementos del DOM
const searchInput = document.getElementById('search-input');
const priceMinInput = document.getElementById('price-min');
const priceMaxInput = document.getElementById('price-max');
const sortSelect = document.getElementById('sort-select');
const searchBtn = document.getElementById('search-btn');
const clearBtn = document.getElementById('clear-btn');
const carsGrid = document.getElementById('cars-grid');
const resultsCount = document.getElementById('results-count');

// ========================================
// FUNCIONES PURAS (PROGRAMACIÓN FUNCIONAL)
// ========================================

/**
 * Función pura para filtrar autos por texto de búsqueda
 * @param {Array} cars - Array de autos
 * @param {string} searchTerm - Término de búsqueda
 * @returns {Array} Array filtrado
 */
const filterBySearchTerm = (cars, searchTerm) => {
    if (!searchTerm || searchTerm.trim() === '') return cars;
    
    const term = searchTerm.toLowerCase().trim();
    return cars.filter(car => 
        car.brand.toLowerCase().includes(term) || 
        car.model.toLowerCase().includes(term)
    );
};

/**
 * Función pura para filtrar autos por rango de precios
 * @param {Array} cars - Array de autos
 * @param {number} minPrice - Precio mínimo
 * @param {number} maxPrice - Precio máximo
 * @returns {Array} Array filtrado
 */
const filterByPriceRange = (cars, minPrice, maxPrice) => {
    return cars.filter(car => {
        const price = car.price;
        const min = minPrice || 0;
        const max = maxPrice || Infinity;
        return price >= min && price <= max;
    });
};

/**
 * Función pura para ordenar autos
 * @param {Array} cars - Array de autos
 * @param {string} sortBy - Criterio de ordenamiento
 * @returns {Array} Array ordenado
 */
const sortCars = (cars, sortBy) => {
    const sortFunctions = {
        'price-asc': (a, b) => a.price - b.price,
        'price-desc': (a, b) => b.price - a.price,
        'year-desc': (a, b) => b.year - a.year,
        'brand-asc': (a, b) => a.brand.localeCompare(b.brand),
        'horsepower-desc': (a, b) => b.horsepower - a.horsepower
    };
    
    const sortFunction = sortFunctions[sortBy] || sortFunctions['price-asc'];
    return [...cars].sort(sortFunction);
};

/**
 * Función pura para combinar múltiples filtros
 * @param {Array} cars - Array de autos
 * @param {Object} filters - Objeto con filtros
 * @returns {Array} Array filtrado y ordenado
 */
const applyFilters = (cars, filters) => {
    const { searchTerm, minPrice, maxPrice, sortBy } = filters;
    
    const filteredBySearch = filterBySearchTerm(cars, searchTerm);
    const filteredByPrice = filterByPriceRange(filteredBySearch, minPrice, maxPrice);
    const sortedCars = sortCars(filteredByPrice, sortBy);
    
    return sortedCars;
};

/**
 * Función pura para crear una tarjeta de auto
 * @param {Object} car - Objeto auto
 * @returns {string} HTML de la tarjeta
 */
const createCarCard = (car) => {
    const featuresHTML = car.features
        .map(feature => `<span class="feature-tag">${feature}</span>`)
        .join('');
    
    return `
        <div class="car-card">
            <div class="car-image">
                <img src="${car.image}" alt="${car.brand} ${car.model}" onerror="this.src='https://via.placeholder.com/500x300/3498db/ffffff?text=${car.brand}+${car.model}'">
                <div class="car-badge">${car.year}</div>
            </div>
            <div class="car-info">
                <div class="car-header">
                    <div class="car-title">${car.brand} ${car.model}</div>
                    <div class="car-price">$${car.price.toLocaleString()}</div>
                </div>
                <div class="car-description">${car.description}</div>
                <div class="car-specs">
                    <div class="spec-item">
                        <span class="spec-label">Motor:</span>
                        <span class="spec-value">${car.engine}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Transmisión:</span>
                        <span class="spec-value">${car.transmission}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Combustible:</span>
                        <span class="spec-value">${car.fuelType}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Consumo:</span>
                        <span class="spec-value">${car.mileage}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Potencia:</span>
                        <span class="spec-value">${car.horsepower} HP</span>
                    </div>
                </div>
                <div class="car-features">
                    ${featuresHTML}
                </div>
            </div>
        </div>
    `;
};

/**
 * Función pura para mostrar autos en el grid
 * @param {Array} cars - Array de autos
 * @param {HTMLElement} container - Contenedor HTML
 */
const displayCars = (cars, container) => {
    if (cars.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <h3>No se encontraron autos</h3>
                <p>Intenta ajustar tus criterios de búsqueda</p>
            </div>
        `;
        return;
    }
    
    const carsHTML = cars
        .map(createCarCard)
        .join('');
    
    container.innerHTML = carsHTML;
};

/**
 * Función pura para actualizar el contador de resultados
 * @param {number} total - Total de autos
 * @param {number} filtered - Autos filtrados
 * @param {HTMLElement} element - Elemento HTML
 */
const updateResultsCount = (total, filtered, element) => {
    if (filtered === total) {
        element.textContent = `Mostrando todos los autos (${total})`;
    } else {
        element.textContent = `Mostrando ${filtered} de ${total} autos`;
    }
};

/**
 * Función pura para obtener estadísticas de autos
 * @param {Array} cars - Array de autos
 * @returns {Object} Estadísticas
 */
const getCarStatistics = (cars) => {
    if (cars.length === 0) return { count: 0, avgPrice: 0, minPrice: 0, maxPrice: 0 };
    
    const prices = cars.map(car => car.price);
    const totalPrice = prices.reduce((sum, price) => sum + price, 0);
    
    return {
        count: cars.length,
        avgPrice: Math.round(totalPrice / cars.length),
        minPrice: Math.min(...prices),
        maxPrice: Math.max(...prices)
    };
};

/**
 * Función pura para encontrar el auto más caro
 * @param {Array} cars - Array de autos
 * @returns {Object|null} Auto más caro o null
 */
const findMostExpensiveCar = (cars) => {
    return cars.reduce((mostExpensive, current) => 
        current.price > mostExpensive.price ? current : mostExpensive
    );
};

/**
 * Función pura para agrupar autos por marca
 * @param {Array} cars - Array de autos
 * @returns {Object} Autos agrupados por marca
 */
const groupCarsByBrand = (cars) => {
    return cars.reduce((groups, car) => {
        const brand = car.brand;
        if (!groups[brand]) {
            groups[brand] = [];
        }
        groups[brand].push(car);
        return groups;
    }, {});
};

// ========================================
// FUNCIONES DE CONTROL (NO PURAS)
// ========================================

/**
 * Función principal de búsqueda
 */
const performSearch = () => {
    const searchTerm = searchInput.value;
    const minPrice = parseFloat(priceMinInput.value) || 0;
    const maxPrice = parseFloat(priceMaxInput.value) || Infinity;
    const sortBy = sortSelect.value;
    
    const filters = { searchTerm, minPrice, maxPrice, sortBy };
    filteredCars = applyFilters(carsDatabase, filters);
    
    displayCars(filteredCars, carsGrid);
    updateResultsCount(carsDatabase.length, filteredCars.length, resultsCount);
    
    // Mostrar estadísticas en consola (para demostrar programación funcional)
    const stats = getCarStatistics(filteredCars);
    console.log('📊 Estadísticas de búsqueda:', stats);
    
    if (filteredCars.length > 0) {
        const mostExpensive = findMostExpensiveCar(filteredCars);
        console.log('💰 Auto más caro:', mostExpensive.brand, mostExpensive.model, `$${mostExpensive.price.toLocaleString()}`);
    }
};

/**
 * Función para limpiar filtros
 */
const clearFilters = () => {
    searchInput.value = '';
    priceMinInput.value = '';
    priceMaxInput.value = '';
    sortSelect.value = 'price-asc';
    
    filteredCars = [...carsDatabase];
    displayCars(filteredCars, carsGrid);
    updateResultsCount(carsDatabase.length, filteredCars.length, resultsCount);
};

/**
 * Función para inicializar la aplicación
 */
const initializeApp = () => {
    displayCars(filteredCars, carsGrid);
    updateResultsCount(carsDatabase.length, filteredCars.length, resultsCount);
    setupEventListeners();
    
    // Demostrar funciones de programación funcional
    console.log('🚗 Aplicación AutoStore inicializada');
    console.log('📈 Estadísticas generales:', getCarStatistics(carsDatabase));
    console.log('🏷️ Autos agrupados por marca:', groupCarsByBrand(carsDatabase));
};

/**
 * Función para configurar event listeners
 */
const setupEventListeners = () => {
    searchBtn.addEventListener('click', performSearch);
    clearBtn.addEventListener('click', clearFilters);
    
    // Búsqueda en tiempo real
    searchInput.addEventListener('input', performSearch);
    priceMinInput.addEventListener('input', performSearch);
    priceMaxInput.addEventListener('input', performSearch);
    sortSelect.addEventListener('change', performSearch);
    
    // Búsqueda al presionar Enter
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
};

// ========================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ========================================

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initializeApp);

// ========================================
// FUNCIONES ADICIONALES DE PROGRAMACIÓN FUNCIONAL
// ========================================

/**
 * Función para exportar resultados a CSV
 */
const exportToCSV = () => {
    const headers = ['Marca', 'Modelo', 'Año', 'Precio', 'Motor', 'Transmisión', 'Potencia', 'Características'];
    const csvData = filteredCars.map(car => [
        car.brand,
        car.model,
        car.year,
        car.price,
        car.engine,
        car.transmission,
        car.horsepower,
        car.features.join(', ')
    ]);
    
    const csv = [headers, ...csvData]
        .map(row => row.join(','))
        .join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'autos_filtrados.csv';
    a.click();
    window.URL.revokeObjectURL(url);
};

// Hacer funciones disponibles globalmente para demostración
window.exportToCSV = exportToCSV;
window.getCarStatistics = getCarStatistics;
window.findMostExpensiveCar = findMostExpensiveCar;
window.groupCarsByBrand = groupCarsByBrand;