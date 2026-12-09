// Data Produk (Menggunakan 1.jpg sampai 5.jpg yang ada di folder img/products/)
const productsData = [
  {
    id: 1,
    name: 'Nasi Goreng',
    img: '1.jpg',
    price: 20000,
    desc: 'Biji kopi Robusta pilihan asal Brazil dengan karakter rasa cokelat pekat, body tebal, dan tingkat keasaman rendah.'
  },
  {
    id: 2,
    name: 'Ayam Geprek',
    img: '2.jpg',
    price: 25000,
    desc: 'Perpaduan biji Arabika Nusantara dengan aroma floral lembut, manis alami karamel, dan aftertaste yang bersih.'
  },
  {
    id: 3,
    name: 'Ayam Goreng',
    img: '3.jpg',
    price: 20000,
    desc: 'Racikan house blend spesial untuk sajian espresso maupun kopi susu kekinian dengan crema yang tebal dan harum.'
  },
  {
    id: 4,
    name: 'Ayam panggang',
    img: '4.jpg',
    price: 20000,
    desc: 'Kopi single origin dari dataran tinggi Gayo, Aceh, terkenal dengan aroma rempah khas dan keseimbangan rasa yang kompleks.'
  },
  {
    id: 5,
    name: 'Nasi Kuning',
    img: '5.jpg',
    price: 25000,
    desc: 'Biji kopi premium Mandailing dengan tekstur kental, sentuhan earthy, dan rasa cokelat hitam yang tahan lama.'
  }
];

let cart = [];

// Format angka ke Rupiah
function rupiah(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number);
}

// Render Daftar Produk ke Halaman
function renderProducts() {
  const productList = document.getElementById('product-list');
  if (!productList) return;

  productList.innerHTML = productsData.map(item => `
    <div class="product-card">
      <div class="product-icons">
        <a href="#" onclick="addToCart(event, ${item.id})" title="Tambah ke Keranjang">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
        </a>
        <a href="#" class="item-detail-button" onclick="openProductModal(event, ${item.id})" title="Lihat Detail">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </a>
      </div>
      <div class="product-image">
        <img src="img/products/${item.img}" alt="${item.name}">
      </div>
      <div class="product-content">
        <h3>${item.name}</h3>
        <div class="product-stars">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
        </div>
        <div class="product-price"><span>${rupiah(item.price)}</span></div>
      </div>
    </div>
  `).join('');
}

// Buka Modal Detail Produk
function openProductModal(e, id) {
  if (e) e.preventDefault();
  const item = productsData.find(p => p.id === id);
  if (!item) return;

  const modal = document.getElementById('item-detail-modal');
  document.getElementById('modal-img').src = `img/products/${item.img}`;
  document.getElementById('modal-title').textContent = item.name;
  document.getElementById('modal-desc').textContent = item.desc;
  document.getElementById('modal-price').textContent = rupiah(item.price);

  document.getElementById('modal-add-cart').onclick = function (event) {
    event.preventDefault();
    addToCart(null, item.id);
    modal.style.display = 'none';
  };

  modal.style.display = 'flex';
}

// Tambah Item ke Keranjang
function addToCart(e, id) {
  if (e) e.preventDefault();
  const product = productsData.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
    existing.total = existing.price * existing.quantity;
  } else {
    cart.push({ ...product, quantity: 1, total: product.price });
  }
  updateCartUI();
}

// Kurangi Item di Keranjang
function removeFromCart(id) {
  const existing = cart.find(item => item.id === id);
  if (!existing) return;

  if (existing.quantity > 1) {
    existing.quantity--;
    existing.total = existing.price * existing.quantity;
  } else {
    cart = cart.filter(item => item.id !== id);
  }
  updateCartUI();
}

// Perbarui Tampilan Keranjang
function updateCartUI() {
  const container = document.getElementById('cart-items-container');
  const badge = document.getElementById('cart-badge');
  const emptyMsg = document.getElementById('cart-empty-msg');
  const totalMsg = document.getElementById('cart-total-msg');
  const totalSpan = document.getElementById('cart-total');
  const formContainer = document.getElementById('checkout-form-container');

  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.total, 0);

  if (totalQty > 0) {
    badge.style.display = 'inline-block';
    badge.textContent = totalQty;
    emptyMsg.style.display = 'none';
    totalMsg.style.display = 'block';
    totalSpan.textContent = rupiah(totalPrice);
    formContainer.style.display = 'flex';
  } else {
    badge.style.display = 'none';
    emptyMsg.style.display = 'block';
    totalMsg.style.display = 'none';
    formContainer.style.display = 'none';
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="img/products/${item.img}" alt="${item.name}">
      <div class="item-detail">
        <h3>${item.name}</h3>
        <div class="item-price">
          <span>${rupiah(item.price)}</span> &times;
          <button id="remove" onclick="removeFromCart(${item.id})">&minus;</button>
          <span>${item.quantity}</span>
          <button id="add" onclick="addToCart(null, ${item.id})">&plus;</button> &equals;
          <span>${rupiah(item.total)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Validasi Form & Kirim Pesanan ke WhatsApp
const checkoutForm = document.getElementById('checkoutForm');
const checkoutBtn = document.getElementById('checkout-button');

if (checkoutForm && checkoutBtn) {
  checkoutForm.addEventListener('input', function () {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (name !== '' && email !== '' && phone !== '') {
      checkoutBtn.disabled = false;
      checkoutBtn.classList.remove('disabled');
    } else {
      checkoutBtn.disabled = true;
      checkoutBtn.classList.add('disabled');
    }
  });

  checkoutForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const totalPrice = cart.reduce((sum, item) => sum + item.total, 0);

    const orderList = cart.map(item => `- ${item.name} (${item.quantity} x ${rupiah(item.price)}) = ${rupiah(item.total)}`).join('\n');
    const message = `Data Customer\nNama: ${name}\nEmail: ${email}\nNo HP: ${phone}\n\nData Pesanan:\n${orderList}\n\nTOTAL: ${rupiah(totalPrice)}\nTerima kasih.`;

    window.open('https://wa.me/6287822279082?text=' + encodeURIComponent(message), '_blank');
  });
}

// Jalankan render produk saat halaman dimuat
renderProducts();
