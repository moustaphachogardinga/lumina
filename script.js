// === Données des produits (simulées) ===
const products = [
  { id: 1, name: "Huile essentielle de lavande", price: 5000 ,category: "soin", image: "imag-fs4.png", eco: true },
  { id: 2, name: "Savon au lait d'ânesse", price: 8000, category: "soin", image: "image-fs3.png", eco: true },
  { id: 3, name: "Brosse à vaisselle en bois", price: 7500, category: "maison", image: "imag-fs2.png", eco: true },
  { id: 4, name: "Miel bio des montagnes", price: 10000, category: "alimentation", image: "imag-fs1.png", eco: true },
];

// === Panier (localStorage) ===
let cart = JSON.parse(localStorage.getItem('natura-cart')) || [];

function saveCart() {
  localStorage.setItem('natura-cart', JSON.stringify(cart));
  updateCartCount();
  renderCartItems();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').textContent = count;
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  alert(`${product.name} ajouté au panier !`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function renderCartItems() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  if (cart.length === 0) {
    container.innerHTML = '<li>Votre panier est vide.</li>';
    totalEl.textContent = 'Total : FCFA';
    return;
  }

  container.innerHTML = cart.map(item => `
    <li class="cart-item">
      <div>
        <img src="${item.image}" alt="${item.name}" style="width:50px;height:50px;object-fit:cover;">
      </div>
      <div class="cart-item-info">
        <strong>${item.name}</strong><br>
        ${item.qty} × ${item.price.toFixed(0).replace('.', ',')} FCFA
      </div>
      <div class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</div>
    </li>
  `).join('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  totalEl.textContent = `Total : ${total.toFixed(0).replace('.', ',')} FCFA`;
}

function openCartModal() {
  renderCartItems();
  document.getElementById('cart-modal').style.display = 'block';
}

function closeCartModal() {
  document.getElementById('cart-modal').style.display = 'none';
}

function clearCart() {
  if (confirm("Voulez-vous vraiment vider votre panier ?")) {
    cart = [];
    saveCart();
  }
}

// === Affichage des produits ===
function displayProducts() {
  const container = document.getElementById('product-grid');
  const search = document.getElementById('search-input').value.toLowerCase();
  const category = document.getElementById('category-filter').value;
  const ecoOnly = document.getElementById('eco-filter').checked;

  const filtered = products.filter(p => {
    return (
      p.name.toLowerCase().includes(search) &&
      (category === '' || p.category === category) &&
      (!ecoOnly || p.eco)
    );
  });

  container.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="price">${p.price.toFixed(0).replace('.', ',')} FCFA</div>
        <button class="btn-sm" onclick="addToCart(${p.id})">Ajouter au panier</button>
      </div>
    </div>
  `).join('');
}

// === Filtres dynamiques ===
document.getElementById('search-input').addEventListener('input', displayProducts);
document.getElementById('category-filter').addEventListener('change', displayProducts);
document.getElementById('eco-filter').addEventListener('change', displayProducts);

// === Formulaire de contact ===
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;

  // Reset errors
  document.querySelectorAll('.error').forEach(el => el.style.display = 'none');

  if (!document.getElementById('name').value) {
    document.getElementById('name-error').style.display = 'block';
    valid = false;
  }
  if (!document.getElementById('email').value.includes('@')) {
    document.getElementById('email-error').style.display = 'block';
    valid = false;
  }
  if (!document.getElementById('message').value) {
    document.getElementById('message-error').style.display = 'block';
    valid = false;
  }

  if (valid) {
    document.getElementById('contact-form').style.display = 'none';
    document.getElementById('success-message').style.display = 'block';
  }
});

// === FAQ Accordion ===
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    item.classList.toggle('active');
  });
});

// === Menu responsive ===
document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('show');
});

// === Initialisation ===
displayProducts();
updateCartCount();

// Fermer le modal si clic en dehors
window.addEventListener('click', (e) => {
  const modal = document.getElementById('cart-modal');
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
