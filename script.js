// Base de datos local de productos
const perfumes = [
  { id: 1, name: "Dior Sauvage", brand: "Dior", category: "hombre", price: 130, stock: 12, img: "./img/perfumes/dior-sauvage.jpg" },
  { id: 2, name: "Chanel N°5", brand: "Chanel", category: "mujer", price: 150, stock: 8, img: "./img/perfumes/chanel-n5.jpg" },
  { id: 3, name: "Le Male", brand: "Jean Paul Gaultier", category: "hombre", price: 110, stock: 15, img: "./img/perfumes/le-male.jpg" },
  { id: 4, name: "Good Girl", brand: "Carolina Herrera", category: "mujer", price: 125, stock: 5, img: "./img/perfumes/good-girl.jpg" },
  { id: 5, name: "One Million", brand: "Paco Rabanne", category: "hombre", price: 105, stock: 0, img: "./img/perfumes/one-million.jpg" },
  { id: 6, name: "Versace Eros", brand: "Versace", category: "hombre", price: 95, stock: 20, img: "./img/perfumes/versace-eros.jpg" },
  { id: 7, name: "YSL Y", brand: "Yves Saint Laurent", category: "hombre", price: 135, stock: 7, img: "./img/perfumes/ysl-y.jpg" },
  { id: 8, name: "La Vie Est Belle", brand: "Lancôme", category: "mujer", price: 118, stock: 10, img: "./img/perfumes/la-vie-est-belle.jpg" },
  { id: 9, name: "Acqua Di Giò", brand: "Giorgio Armani", category: "unisex", price: 115, stock: 14, img: "./img/perfumes/acqua-di-gio.jpg" },
  { id: 10, name: "Oud Wood", brand: "Tom Ford", category: "unisex", price: 260, stock: 3, img: "./img/perfumes/oud-wood.jpg" },
  { id: 11, name: "212 VIP", brand: "Carolina Herrera", category: "hombre", price: 100, stock: 9, img: "./img/perfumes/212-vip.jpg" },
  { id: 12, name: "Light Blue", brand: "Dolce & Gabbana", category: "mujer", price: 90, stock: 18, img: "./img/perfumes/light-blue.jpg" }
];

let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const inventoryBody = document.getElementById('inventory-table-body');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const modalClose = document.getElementById('modal-close');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(perfumes);
  renderInventory(perfumes);
  setupEvents();
});

// Renderizar Catálogo
function renderProducts(items) {
  productsGrid.innerHTML = '';
  if (items.length === 0) {
    productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No se encontraron perfumes.</p>';
    return;
  }
  
  items.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/250x250?text=ESSENZA'">
      <span class="product-brand">${product.brand}</span>
      <h3 class="product-title">${product.name}</h3>
      <div class="product-price">$${product.price}.00</div>
      <button class="btn btn-primary btn-block" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
        ${product.stock > 0 ? 'Añadir al Carrito' : 'Agotado'}
      </button>
    `;
    productsGrid.appendChild(card);
  });
}

// Renderizar Inventario
function renderInventory(items) {
  inventoryBody.innerHTML = '';
  items.forEach(product => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${product.name}</strong></td>
      <td>${product.brand}</td>
      <td>${product.category.toUpperCase()}</td>
      <td>$${product.price}.00</td>
      <td>${product.stock}</td>
      <td>
        <span class="badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}">
          ${product.stock > 0 ? 'En Stock' : 'Agotado'}
        </span>
      </td>
    `;
    inventoryBody.appendChild(row);
  });
}

// Carrito
window.addToCart = function(id) {
  const product = perfumes.find(p => p.id === id);
  if (product && product.stock > 0) {
    cart.push(product);
    updateCartUI();
  }
};

function updateCartUI() {
  cartCount.textContent = cart.length;
  cartItemsContainer.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <div>$${item.price}.00</div>
      </div>
      <button onclick="removeFromCart(${index})" style="background:none; border:none; color:red; cursor:pointer;">Eliminar</button>
    `;
    cartItemsContainer.appendChild(cartItem);
  });

  cartTotalPrice.textContent = `$${total}.00`;
}

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  updateCartUI();
};

// Eventos
function setupEvents() {
  // Búsqueda
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = perfumes.filter(p => 
      p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term)
    );
    renderProducts(filtered);
  });

  // Filtros de categoría
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.category;
      if (cat === 'todos') {
        renderProducts(perfumes);
      } else {
        renderProducts(perfumes.filter(p => p.category === cat));
      }
    });
  });

  // Modal Carrito
  cartBtn.addEventListener('click', () => cartModal.classList.add('active'));
  modalClose.addEventListener('click', () => cartModal.classList.remove('active'));

  // Menú Responsive
  menuToggle.addEventListener('click', () => navMenu.classList.toggle('active'));

  // Formulario Contacto
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Gracias por comunicarte con ESSENZA! Tu mensaje ha sido enviado.');
    e.target.reset();
  });
}