const navbarNav = document.querySelector('.navbar-nav');
const hamburgerMenu = document.querySelector('#hamburger-menu');

const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');
const searchButton = document.querySelector('#search-button');

const shoppingCart = document.querySelector('.shopping-cart');
const shoppingCartButton = document.querySelector('#shopping-cart-button');

// Fungsi Toggle Hamburger Menu (Dipanggil langsung oleh onclick di HTML)
function toggleHamburger(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  if (navbarNav) navbarNav.classList.toggle('active');
  if (searchForm) searchForm.classList.remove('active');
  if (shoppingCart) shoppingCart.classList.remove('active');
}

// Event Listener Search
if (searchButton) {
  searchButton.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    searchForm.classList.toggle('active');
    searchBox.focus();
    navbarNav.classList.remove('active');
    shoppingCart.classList.remove('active');
  });
}

// Event Listener Shopping Cart
if (shoppingCartButton) {
  shoppingCartButton.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    shoppingCart.classList.toggle('active');
    navbarNav.classList.remove('active');
    searchForm.classList.remove('active');
  });
}

// Klik di luar elemen untuk menutup menu yang terbuka
document.addEventListener('click', function (e) {
  if (hamburgerMenu && navbarNav && !hamburgerMenu.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }

  if (searchButton && searchForm && !searchButton.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove('active');
  }

  if (shoppingCartButton && shoppingCart && !shoppingCartButton.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove('active');
  }
});

// Tutup menu otomatis saat link navigasi diklik di mode HP
document.querySelectorAll('.navbar-nav a').forEach(link => {
  link.addEventListener('click', () => {
    if (navbarNav) navbarNav.classList.remove('active');
  });
});

// Modal Box Close Handler
const itemDetailModal = document.querySelector('#item-detail-modal');
const closeIcon = document.querySelector('.modal .close-icon');

if (closeIcon) {
  closeIcon.addEventListener('click', function (e) {
    e.preventDefault();
    itemDetailModal.style.display = 'none';
  });
}

window.addEventListener('click', function (e) {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = 'none';
  }
});
