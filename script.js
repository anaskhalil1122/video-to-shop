/*
  EASY EDITING:
  1. Change STORE_NAME below.
  2. Add your WhatsApp number with country code, digits only (no +, spaces or dashes).
  3. Edit the products array to add/change products.
  Example WhatsApp number: 447700900123
*/
const STORE_NAME = "VYBE";
const WHATSAPP_NUMBER = "REPLACE_WITH_YOUR_NUMBER";

const products = [
  {
    id: 1,
    name: "Studio Wireless Headphones",
    category: "TECH & AUDIO",
    price: "$49.00",
    description: "Comfortable everyday headphones with a clean, modern look.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "Everyday Carry Backpack",
    category: "LIFESTYLE",
    price: "$35.00",
    description: "A practical everyday bag with a simple, versatile design.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "Minimal Wristwatch",
    category: "ACCESSORIES",
    price: "$59.00",
    description: "A timeless minimalist style that works for everyday wear.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"
  }
];

document.querySelectorAll("[data-store-name]").forEach(el => el.textContent = STORE_NAME);
document.title = `${STORE_NAME} — Video Finds`;
document.getElementById("year").textContent = new Date().getFullYear();

const grid = document.getElementById("product-grid");
const modal = document.getElementById("product-modal");
const modalContent = document.getElementById("modal-content");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function whatsappLink(product) {
  const message = `Hello! I'm interested in ${product.name} (${product.price}). Please share more details.`;
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (!number || WHATSAPP_NUMBER.includes("REPLACE")) return "";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function renderProducts() {
  grid.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
        <span class="product-number">FIND #${String(product.id).padStart(2, "0")}</span>
      </div>
      <div class="product-info">
        <div class="product-category">${escapeHTML(product.category)}</div>
        <h3>${escapeHTML(product.name)}</h3>
        <p class="product-description">${escapeHTML(product.description)}</p>
        <div class="product-bottom">
          <span class="price">${escapeHTML(product.price)}</span>
          <button class="view-button" data-product-id="${product.id}">View details ↗</button>
        </div>
      </div>
    </article>
  `).join("");
}

function showProduct(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  const link = whatsappLink(product);
  modalContent.innerHTML = `
    <div class="modal-product">
      <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
      <div>
        <div class="product-category">${escapeHTML(product.category)}</div>
        <h2 id="modal-title">${escapeHTML(product.name)}</h2>
        <p>${escapeHTML(product.description)}</p>
        <div class="modal-price">${escapeHTML(product.price)}</div>
        ${link
          ? `<a class="whatsapp-button" href="${link}" target="_blank" rel="noopener">● Chat on WhatsApp ↗</a>`
          : `<p class="small-note">WhatsApp ordering will be available once the store owner adds their number.</p>`}
        <p class="small-note">Message us to confirm availability, delivery and final order details.</p>
      </div>
    </div>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-product-id]");
  if (button) showProduct(button.dataset.productId);
});
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

renderProducts();
