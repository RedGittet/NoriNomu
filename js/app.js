// ============================================
// NoriNomu - Main Application Script
// ============================================

// Sample menu data with categories
const menuData = {
    sushi: [
        { id: 1, name: 'California Roll', description: 'Crab, avocado & cucumber', price: 12.99, emoji: '🍣' },
        { id: 2, name: 'Spicy Tuna Roll', description: 'Spicy tuna with jalapeños', price: 13.99, emoji: '🌶️' },
        { id: 3, name: 'Philadelphia Roll', description: 'Salmon, cream cheese & cucumber', price: 14.99, emoji: '🍣' },
        { id: 4, name: 'Dragon Roll', description: 'Shrimp tempura with avocado', price: 15.99, emoji: '🐉' },
    ],
    sashimi: [
        { id: 5, name: 'Salmon Sashimi', description: 'Fresh Atlantic salmon', price: 16.99, emoji: '🐟' },
        { id: 6, name: 'Tuna Sashimi', description: 'Premium grade tuna', price: 18.99, emoji: '🐟' },
        { id: 7, name: 'Mixed Sashimi Platter', description: 'Assorted premium fish', price: 24.99, emoji: '🍽️' },
        { id: 8, name: 'Yellowtail Sashimi', description: 'Fresh yellowtail slices', price: 17.99, emoji: '🐟' },
    ],
    ramen: [
        { id: 9, name: 'Tonkotsu Ramen', description: 'Pork bone broth with noodles', price: 13.99, emoji: '🍜' },
        { id: 10, name: 'Miso Ramen', description: 'Rich miso broth with toppings', price: 12.99, emoji: '🍜' },
        { id: 11, name: 'Shoyu Ramen', description: 'Soy-based broth with chicken', price: 11.99, emoji: '🍜' },
        { id: 12, name: 'Spicy Miso Ramen', description: 'Fiery miso broth with chilies', price: 13.99, emoji: '🔥' },
    ],
    udon: [
        { id: 13, name: 'Kake Udon', description: 'Thick noodles in light broth', price: 9.99, emoji: '🍲' },
        { id: 14, name: 'Tempura Udon', description: 'Noodles with shrimp tempura', price: 12.99, emoji: '🍲' },
        { id: 15, name: 'Curry Udon', description: 'Thick noodles in curry broth', price: 11.99, emoji: '🍛' },
        { id: 16, name: 'Cold Udon', description: 'Refreshing chilled udon noodles', price: 10.99, emoji: '🧊' },
    ],
    tempura: [
        { id: 17, name: 'Shrimp Tempura', description: 'Crispy battered shrimp', price: 11.99, emoji: '🍤' },
        { id: 18, name: 'Vegetable Tempura', description: 'Assorted vegetables in batter', price: 9.99, emoji: '🥒' },
        { id: 19, name: 'Mixed Tempura', description: 'Shrimp & vegetable combo', price: 13.99, emoji: '🍤' },
        { id: 20, name: 'Soft Shell Crab', description: 'Tempura fried soft shell crab', price: 15.99, emoji: '🦀' },
    ],
    donburi: [
        { id: 21, name: 'Katsudon', description: 'Breaded pork cutlet over rice', price: 13.99, emoji: '🍚' },
        { id: 22, name: 'Gyudon', description: 'Beef and onion rice bowl', price: 12.99, emoji: '🍚' },
        { id: 23, name: 'Oyakodon', description: 'Chicken & egg rice bowl', price: 11.99, emoji: '🍚' },
        { id: 24, name: 'Unagi Donburi', description: 'Grilled eel over rice', price: 16.99, emoji: '🐍' },
    ],
    yakitori: [
        { id: 25, name: 'Chicken Yakitori', description: 'Grilled chicken skewers', price: 10.99, emoji: '🍗' },
        { id: 26, name: 'Beef Yakitori', description: 'Grilled beef with teriyaki glaze', price: 12.99, emoji: '🥩' },
        { id: 27, name: 'Vegetable Yakitori', description: 'Mixed grilled vegetables', price: 9.99, emoji: '🌽' },
        { id: 28, name: 'Scallop Yakitori', description: 'Grilled scallops on skewers', price: 14.99, emoji: '🐚' },
    ],
    appetizers: [
        { id: 29, name: 'Edamame', description: 'Steamed salted soybeans', price: 5.99, emoji: '🥒' },
        { id: 30, name: 'Gyoza', description: 'Pan-fried pork dumplings', price: 7.99, emoji: '🥟' },
        { id: 31, name: 'Mozzarella Sticks', description: 'Fried mozzarella (fusion)', price: 6.99, emoji: '🧀' },
        { id: 32, name: 'Seaweed Salad', description: 'Fresh seaweed with sesame', price: 6.99, emoji: '🥗' },
    ],
};

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const searchInput = document.getElementById('searchInput');
const deliveryLocation = document.getElementById('deliveryLocation');
const cartNotification = document.getElementById('cartNotification');
const exploreBtn = document.getElementById('exploreBtn');

// State Management
let cart = [];
let selectedLocation = '';
let selectedCategory = 'all';

// ============================================
// Utility Functions
// ============================================

/**
 * Debounce function to limit function execution frequency
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

/**
 * Show notification with animation
 */
function showNotification(message) {
    cartNotification.textContent = message;
    cartNotification.classList.add('show');
    setTimeout(() => {
        cartNotification.classList.remove('show');
    }, 2500);
}

/**
 * Load cart from localStorage
 */
function loadCart() {
    const savedCart = localStorage.getItem('norinomuCart');
    return savedCart ? JSON.parse(savedCart) : [];
}

/**
 * Save cart to localStorage
 */
function saveCart() {
    localStorage.setItem('norinomuCart', JSON.stringify(cart));
}

/**
 * Load selected location from localStorage
 */
function loadLocation() {
    const saved = localStorage.getItem('norinomuLocation');
    if (saved) {
        deliveryLocation.value = saved;
        selectedLocation = saved;
    }
}

// ============================================
// Rendering Functions
// ============================================

/**
 * Create and render a dish card
 */
function createDishCard(dish) {
    const card = document.createElement('div');
    card.className = 'dish-card';
    card.innerHTML = `
        <div class="dish-image">${dish.emoji}</div>
        <div class="dish-content">
            <h4 class="dish-name">${dish.name}</h4>
            <p class="dish-description">${dish.description}</p>
            <div class="dish-footer">
                <span class="dish-price">$${dish.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" data-id="${dish.id}">Add</button>
            </div>
        </div>
    `;

    // Add event listener to "Add" button
    card.querySelector('.add-to-cart-btn').addEventListener('click', () => {
        addToCart(dish);
    });

    return card;
}

/**
 * Render dishes for a specific category
 */
function renderCategory(category) {
    const gridId = `${category}-grid`;
    const grid = document.getElementById(gridId);

    if (!grid || !menuData[category]) return;

    // Clear existing content
    grid.innerHTML = '';

    // Render each dish in the category
    menuData[category].forEach(dish => {
        grid.appendChild(createDishCard(dish));
    });
}

/**
 * Render all categories
 */
function renderAllCategories() {
    Object.keys(menuData).forEach(category => {
        renderCategory(category);
    });
}

/**
 * Filter and display dishes based on search term
 */
function searchDishes(searchTerm) {
    const term = searchTerm.toLowerCase().trim();

    if (!term) {
        renderAllCategories();
        return;
    }

    // Search across all categories
    Object.keys(menuData).forEach(category => {
        const gridId = `${category}-grid`;
        const grid = document.getElementById(gridId);
        const section = document.getElementById(`category-${category}`);

        if (!grid || !section) return;

        const filtered = menuData[category].filter(dish =>
            dish.name.toLowerCase().includes(term) ||
            dish.description.toLowerCase().includes(term)
        );

        // Show/hide section based on results
        if (filtered.length === 0) {
            section.style.display = 'none';
        } else {
            section.style.display = 'block';
            grid.innerHTML = '';
            filtered.forEach(dish => {
                grid.appendChild(createDishCard(dish));
            });
        }
    });
}

const debouncedSearch = debounce(searchDishes, 300);

// ============================================
// Cart Management
// ============================================

/**
 * Add item to cart
 */
function addToCart(dish) {
    if (!selectedLocation) {
        showNotification('⚠️ Please select a delivery location first!');
        deliveryLocation.focus();
        return;
    }

    const existingItem = cart.find(item => item.id === dish.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...dish,
            quantity: 1
        });
    }

    saveCart();
    showNotification(`✅ ${dish.name} added to cart!`);
}

// ============================================
// Event Listeners
// ============================================

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Search functionality
searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
});

// Location selector
deliveryLocation.addEventListener('change', (e) => {
    selectedLocation = e.target.value;
    localStorage.setItem('norinomuLocation', selectedLocation);

    if (selectedLocation) {
        showNotification(`📍 Delivery set to ${e.target.options[e.target.selectedIndex].text}`);
    }
});

// Explore button
exploreBtn.addEventListener('click', () => {
    const categorySection = document.getElementById('category-sushi');
    categorySection.scrollIntoView({ behavior: 'smooth' });
});

// ============================================
// Performance Optimization with Intersection Observer
// ============================================

/**
 * Lazy load sections when they come into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add visible class or perform actions as needed
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all category sections
document.querySelectorAll('.category-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(10px)';
    section.style.transition = 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out';
    observer.observe(section);
});

// ============================================
// Initialization
// ============================================

function init() {
    // Load saved cart and location
    cart = loadCart();
    loadLocation();

    // Render all dishes
    renderAllCategories();

    // Set initial focus for accessibility
    searchInput.setAttribute('aria-label', 'Search for dishes by name or description');

    console.log('🍣 NoriNomu app initialized successfully!');
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================
// Service Worker Registration (for future PWA support)
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // PWA service worker registration can be added here
        console.log('📱 PWA support ready');
    });
}
