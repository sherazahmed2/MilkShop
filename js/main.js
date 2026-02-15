// Products Data Array (Expanded with Pexels images)
const products = [
    {
        id: 1,
        name: "Fresh Milk",
        description: "Pure, wholesome goodness. Straight from the farm to your glass.",
        price: 220,
        unit: "Litre",
        image: "https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 2,
        name: "Sweet Lassi",
        description: "Cool and refreshing traditional yogurt drink.",
        price: 150,
        unit: "Glass",
        image: "https://images.pexels.com/photos/12332573/pexels-photo-12332573.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 3,
        name: "Desi Ghee",
        description: "Aromatic and rich, perfect for your daily cooking.",
        price: 2500,
        unit: "Kg",
        image: "https://images.pexels.com/photos/5946633/pexels-photo-5946633.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 4,
        name: "Fresh Yogurt",
        description: "Thick, creamy, and set to perfection.",
        price: 240,
        unit: "Kg",
        image: "https://images.pexels.com/photos/4113886/pexels-photo-4113886.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 5,
        name: "Brown Bread",
        description: "Healthy and fiber-rich.",
        price: 120,
        unit: "Pack",
        image: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 6,
        name: "White Butter",
        description: "Soft, unsalted, and freshly churned.",
        price: 1200,
        unit: "Kg",
        image: "https://images.pexels.com/photos/53507/butter-dairy-product-fat-calories-53507.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 7,
        name: "Farm Eggs",
        description: "Organic, free-range eggs.",
        price: 350,
        unit: "Dozen",
        image: "https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 8,
        name: "Cheddar Cheese",
        description: "Aged cheddar, sharp and delicious.",
        price: 1500,
        unit: "Kg",
        image: "https://images.pexels.com/photos/773253/pexels-photo-773253.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 9,
        name: "Mozzarella Cheese",
        description: "Perfect stretchy cheese for pizza.",
        price: 1600,
        unit: "Kg",
        image: "https://images.pexels.com/photos/4109998/pexels-photo-4109998.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 10,
        name: "Rusk / Cake Rusk",
        description: "Crispy tea-time snack.",
        price: 200,
        unit: "Pack",
        image: "https://images.pexels.com/photos/20120286/pexels-photo-20120286/free-photo-of-rusk-on-a-plate.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 11,
        name: "Assorted Biscuits",
        description: "Bakery fresh biscuits.",
        price: 300,
        unit: "Kg",
        image: "https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 12,
        name: "Fresh Cream",
        description: "Thick fresh cream for desserts.",
        price: 400,
        unit: "Pack",
        image: "https://images.pexels.com/photos/1200657/pexels-photo-1200657.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
];

// State
let cart = [];
const whatsappNumber = "923001234567";

// DOM Elements
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total-price');
const cartCountEl = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const modalOverlay = document.getElementById('modal-overlay');
const closeModalBtn = document.getElementById('close-modal');
const checkoutForm = document.getElementById('checkout-form');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Format Price
function formatPrice(price) {
    return `Rs. ${price.toLocaleString()}`;
}

// Render Products
function renderProducts(items = products) {
    if (items.length === 0) {
        productGrid.innerHTML = '<p class="section-desc" style="grid-column: 1/-1;">No products found.</p>';
        return;
    }

    productGrid.innerHTML = items.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null; this.src='https://placehold.co/600x400/00b4d8/ffffff?text=${encodeURIComponent(product.name)}';">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <span class="product-price">${formatPrice(product.price)} / ${product.unit}</span>
                <button onclick="addToCart(${product.id})" class="btn btn-product">
                    <i class="fa-solid fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Search Logic
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
        renderProducts(products); // Reset if empty
        return;
    }
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
    renderProducts(filtered);
}

// Add to Cart
window.addToCart = function (id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    openCart(); // Optional: open cart when item added
}

// Remove from Cart
window.removeFromCart = function (id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Increase/Decrease Quantity (Optional, can extract to separate functions if needed)
window.updateQuantity = function (id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCart();
        }
    }
}

// Update Cart UI
function updateCart() {
    // Update Badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.innerText = totalItems;

    // Update Sidebar
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
        cartTotalEl.innerText = formatPrice(0);
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/100x100?text=Prod'">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${formatPrice(item.price)} x ${item.quantity}</p>
            </div>
            <div style="margin-left:auto; display:flex; align-items:center; gap:10px;">
                 <button onclick="updateQuantity(${item.id}, -1)" style="border:1px solid #ddd; width:25px; border-radius:5px;">-</button>
                 <span>${item.quantity}</span>
                 <button onclick="updateQuantity(${item.id}, 1)" style="border:1px solid #ddd; width:25px; border-radius:5px;">+</button>
            </div>
            <button onclick="removeFromCart(${item.id})" class="cart-item-remove">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `).join('');

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalEl.innerText = formatPrice(total);
}

// Cart Sidebar Toggles
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

// Modal Toggles
function openCheckout() {
    if (cart.length === 0) return alert("Your cart is empty!");
    closeCart(); // Close sidebar first
    checkoutModal.classList.add('active');
    modalOverlay.classList.add('active');
}

function closeCheckout() {
    checkoutModal.classList.remove('active');
    modalOverlay.classList.remove('active');
}

// Checkout Logic
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;
    const address = document.getElementById('cust-address').value;

    let message = `*New Order from MilkShop*\n\n*Customer Details:*\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\n\n*Order Summary:*\n`;

    cart.forEach(item => {
        message += `- ${item.name} (${item.quantity} x ${formatPrice(item.price)}) = ${formatPrice(item.price * item.quantity)}\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\n*Total Bill: ${formatPrice(total)}*`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Reset
    cart = [];
    updateCart();
    closeCheckout();
    document.getElementById('checkout-form').reset();
});

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('input', handleSearch); // Changed from keyup to input for better responsiveness

cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
});
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

checkoutBtn.addEventListener('click', openCheckout);
closeModalBtn.addEventListener('click', closeCheckout);
modalOverlay.addEventListener('click', closeCheckout);

// Mobile Navigation
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCart(); // Init empty cart state
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true
    });
});

// Preloader
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500); // 1.5s delay to show off the animation
});

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('active');
    } else {
        backToTopBtn.classList.remove('active');
    }
});
