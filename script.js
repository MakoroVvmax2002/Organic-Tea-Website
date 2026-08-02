// State Management
let cart = [];
let wishlistCount = 0;
let currentWheelRotation = 0;
let isSpinning = false;

// Language Switcher Dictionary
const translations = {
  en: {
    "Pyramid Tin": "Pyramid Tin",
    "Loose Tin": "Loose Tin"
  },
  de: {
    "Pyramid Tin": "Pyramiden-Dose",
    "Loose Tin": "Dose Loser Tee"
  }
};

// Ensure Video Autoplay Works
document.addEventListener('DOMContentLoaded', () => {
  const adVideo = document.querySelector('.ad-video');
  if (adVideo) {
    adVideo.play().catch(error => {
      console.log("Autoplay prevented or video loading issue:", error);
    });
  }

  // Language Switcher Listeners
  const langEnBtn = document.getElementById('lang-en');
  const langDeBtn = document.getElementById('lang-de');

  if (langEnBtn) langEnBtn.addEventListener('click', () => switchLanguage('en'));
  if (langDeBtn) langDeBtn.addEventListener('click', () => switchLanguage('de'));
});

// Toggle Wishlist Counter and Heart Icon Active State
function toggleWishlist(button) {
  const icon = button.querySelector('i');
  if (icon.classList.contains('fa-regular')) {
    icon.classList.remove('fa-regular');
    icon.classList.add('fa-solid');
    button.classList.add('active');
    wishlistCount++;
  } else {
    icon.classList.remove('fa-solid');
    icon.classList.add('fa-regular');
    button.classList.remove('active');
    wishlistCount--;
  }
  const countElem = document.getElementById('wishlist-count');
  if (countElem) countElem.textContent = wishlistCount;
}

// Add Item to Cart
function addToCart(title, price) {
  const existingIndex = cart.findIndex(item => item.title === title);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({ title, price, quantity: 1 });
  }
  updateCartUI();
  toggleCartDrawer(true);
}

// Update Cart Drawer UI
function updateCartUI() {
  const container = document.getElementById('cart-items-container');
  const countBadge = document.getElementById('cart-count');
  const totalPriceElem = document.getElementById('cart-total-price');

  if (!container || !countBadge || !totalPriceElem) return;

  container.innerHTML = '';
  let totalCount = 0;
  let totalPrice = 0;

  if (cart.length === 0) {
    container.innerHTML = '<p style="text-align:center; color:#888; margin-top:20px;">Your cart is empty.</p>';
  } else {
    cart.forEach((item, index) => {
      totalCount += item.quantity;
      totalPrice += item.price * item.quantity;

      const itemDiv = document.createElement('div');
      itemDiv.style.cssText = 'display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; border-bottom:1px solid #f0f0f0; padding-bottom:10px;';
      itemDiv.innerHTML = `
        <div>
          <strong style="display:block; font-size:0.9rem;">${item.title}</strong>
          <span style="font-size:0.8rem; color:#666;">€${item.price.toFixed(2)} x ${item.quantity}</span>
        </div>
        <div>
          <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#e63946; cursor:pointer;" aria-label="Remove item"><i class="fa-solid fa-trash"></i></button>
        </div>
      `;
      container.appendChild(itemDiv);
    });
  }

  countBadge.textContent = totalCount;
  totalPriceElem.textContent = `€${totalPrice.toFixed(2)}`;
}

// Remove Item from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// Cart Drawer Visibility
function toggleCartDrawer(forceOpen = false) {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  
  if (!drawer || !overlay) return;

  if (forceOpen || !drawer.classList.contains('open')) {
    drawer.classList.add('open');
    overlay.style.display = 'block';
  } else {
    drawer.classList.remove('open');
    overlay.style.display = 'none';
  }
}

// Checkout Navigation Views
function showCheckoutView() {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add items before checking out.");
    return;
  }
  document.getElementById('cart-view').style.display = 'none';
  document.getElementById('checkout-view').style.display = 'flex';
}

function showCartView() {
  document.getElementById('checkout-view').style.display = 'none';
  document.getElementById('cart-view').style.display = 'block';
}

// Payment method switcher details
function switchPaymentDetails(method) {
  const noteBox = document.getElementById('payment-note');
  const sepaBox = document.getElementById('sepa-inputs');

  if (!noteBox || !sepaBox) return;

  if (method === 'klarna') {
    noteBox.textContent = 'Invoice sent via Klarna. Pay within 30 days of tea delivery.';
    sepaBox.style.display = 'none';
  } else if (method === 'paypal') {
    noteBox.textContent = 'You will be redirected to PayPal to authorize payment after placing order.';
    sepaBox.style.display = 'none';
  } else if (method === 'sepa') {
    noteBox.textContent = 'Please enter your IBAN below for automatic SEPA direct debit.';
    sepaBox.style.display = 'block';
  }
}

// Handle Order Payment Submission
function handlePayment(e) {
  e.preventDefault();
  alert('Thank you for your order! A confirmation email with your invoice has been sent.');
  cart = [];
  updateCartUI();
  showCartView();
  toggleCartDrawer(false);
}

// Carousel Controls
function moveCarousel(sliderId, direction) {
  const slider = document.getElementById(sliderId);
  if (!slider) return;
  const scrollAmount = 360;
  slider.scrollBy({
    left: direction * scrollAmount,
    behavior: 'smooth'
  });
}

// Event Registration Modal
function openEventRegisterModal(title, date, location) {
  document.getElementById('modal-event-title').textContent = title;
  document.getElementById('modal-event-date').textContent = date;
  document.getElementById('modal-event-location').textContent = location;
  document.getElementById('event-modal').style.display = 'block';
  document.getElementById('event-modal-overlay').style.display = 'block';
}

function closeEventRegisterModal() {
  document.getElementById('event-modal').style.display = 'none';
  document.getElementById('event-modal-overlay').style.display = 'none';
}

function handleEventRegistration(e) {
  e.preventDefault();
  alert('Registration Successful! Confirmation details sent to your email.');
  closeEventRegisterModal();
}

// 🎡 SPINNING WHEEL MODAL HANDLERS
function spinRewardsWheel() {
  document.getElementById('wheel-modal').style.display = 'block';
  document.getElementById('wheel-modal-overlay').style.display = 'block';
}

function closeWheelModal() {
  if (isSpinning) return;
  document.getElementById('wheel-modal').style.display = 'none';
  document.getElementById('wheel-modal-overlay').style.display = 'none';
}

function executeWheelSpin() {
  if (isSpinning) return;
  
  isSpinning = true;
  const wheelRing = document.getElementById('wheel-ring');
  const spinBtn = document.getElementById('start-spin-btn');
  const resultDiv = document.getElementById('wheel-result');

  resultDiv.textContent = '';
  spinBtn.disabled = true;

  const randomDegrees = Math.floor(Math.random() * 360) + 1800;
  currentWheelRotation += randomDegrees;

  wheelRing.style.transform = `rotate(${currentWheelRotation}deg)`;

  setTimeout(() => {
    isSpinning = false;
    spinBtn.disabled = false;

    const rewards = [
      '🎉 You Won 10% OFF! Code: CEYLON10',
      '🍃 You Won A FREE Tea Sample Bag!',
      '🎁 You Won 15% OFF! Code: TEA15',
      '🚚 You Won FREE SHIPPING! Code: FREESHIP',
      '✨ You Won 5% OFF! Code: CEYLON5',
      '🔥 You Won 20% OFF! Code: GRAND20'
    ];

    const actualDeg = currentWheelRotation % 360;
    const segmentIndex = Math.floor((360 - actualDeg + 30) % 360 / 60);

    resultDiv.textContent = rewards[segmentIndex];
  }, 4000);
}

// Interactive Quiz Handler
function startTeaQuiz() {
  alert('Quiz Starting! Test your knowledge on Sri Lanka\'s tea regions.');
}

// Chat Widget Toggle
function toggleChat() {
  const chat = document.getElementById('chat-drawer');
  if (chat) {
    chat.style.display = chat.style.display === 'flex' ? 'none' : 'flex';
  }
}

// Mobile Menu Handler
function toggleMobileMenu() {
  const navLinks = document.getElementById('nav-links');
  if (!navLinks) return;
  
  if (navLinks.style.display === 'flex') {
    navLinks.style.display = 'none';
  } else {
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '60px';
    navLinks.style.left = '0';
    navLinks.style.width = '100%';
    navLinks.style.background = '#ffffff';
    navLinks.style.padding = '20px';
    navLinks.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
  }
}

function closeMobileMenu() {
  const navLinks = document.getElementById('nav-links');
  if (navLinks && window.innerWidth <= 768) {
    navLinks.style.display = 'none';
  }
}

// Language Switcher Logic
function switchLanguage(lang) {
  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`lang-${lang}`);
  if (activeBtn) activeBtn.classList.add('active');

  document.querySelectorAll('[data-en]').forEach(elem => {
    elem.textContent = elem.getAttribute(`data-${lang}`);
  });
}

// Back to Top Button
window.onscroll = function() {
  const btn = document.getElementById('back-to-top-btn');
  if (!btn) return;
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    btn.style.display = 'block';
  } else {
    btn.style.display = 'none';
  }
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}