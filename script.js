// ==========================================================================
// DATOS INICIALES DE MARKETPLACE CONECTA
// ==========================================================================
const products = [
  {
    id: 1,
    name: "Audífonos Inalámbricos Conecta ANC",
    category: "Audio Profesional",
    price: 129.99,
    stock: 4,
    description:
      "Auriculares circumaurales con cancelación activa de ruido híbrida, batería de 40 horas y conectividad multipunto de baja latencia.",
    specs: [
      "Cancelación activa de ruido hasta -42 dB",
      "Carga rápida USB-C: 10 min = 5 horas de uso",
      "Micrófonos duales con reducción de viento"
    ],
    svg: `<svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#0F2544" stroke-width="1.6">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" stroke="#F97316"></path>
          </svg>`,
    reviews: [
      { author: "Valeria Mendoza", rating: 5, comment: "Excelente aislamiento de sonido y muy cómodos para jornadas largas." },
      { author: "Diego Paredes", rating: 4, comment: "La batería dura muchísimo y el emparejamiento es instantáneo." }
    ]
  },
  {
    id: 2,
    name: "Teclado Mecánico Compacto TKL",
    category: "Periféricos",
    price: 89.50,
    stock: 18,
    description:
      "Teclado mecánico compacto al 75% con switches táctiles silenciosos, chasis de aluminio y retroiluminación ajustable.",
    specs: [
      "Switches mecánicos hot-swap de 50M pulsaciones",
      "Conexión triple: USB-C, Bluetooth 5.2 y 2.4 GHz",
      "Teclas PBT de doble inyección"
    ],
    svg: `<svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#0F2544" stroke-width="1.6">
            <rect x="2" y="6" width="20" height="12" rx="2"></rect>
            <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" stroke="#F97316" stroke-width="2"></path>
          </svg>`,
    reviews: [
      { author: "Andrés Silva", rating: 5, comment: "El tacto de las teclas es preciso y ocupa poco espacio en el escritorio." }
    ]
  },
  {
    id: 3,
    name: "Monitor UltraWide 29\" IPS",
    category: "Monitores",
    price: 259.00,
    stock: 42,
    description:
      "Pantalla panorámica 21:9 ideal para multitarea, edición y productividad con cobertura sRGB del 99% y tasa de refresco de 100 Hz.",
    specs: [
      "Resolución WFHD (2560 x 1080) panel IPS",
      "Puertos HDMI 2.0, DisplayPort y salida de audio",
      "Soporte ergonómico inclinable"
    ],
    svg: `<svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#0F2544" stroke-width="1.6">
            <rect x="2" y="4" width="20" height="13" rx="2"></rect>
            <path d="M8 21h8M12 17v4" stroke="#F97316" stroke-width="2"></path>
          </svg>`,
    reviews: [
      { author: "Lucía Rojas", rating: 5, comment: "Tener dos ventanas abiertas lado a lado mejora mucho mi flujo de trabajo." },
      { author: "Marco Peña", rating: 4, comment: "Muy buenos colores y nitidez." }
    ]
  }
];

let selectedProductId = 1;
let managedProductId = 1;
let selectedRating = 5;

// Carrito inicial con productos de ejemplo
let cart = [
  { productId: 1, quantity: 1 },
  { productId: 2, quantity: 1 }
];

// ==========================================================================
// NAVEGACIÓN ENTRE LOS 3 ESCENARIOS
// ==========================================================================
const navButtons = document.querySelectorAll(".nav-btn");
const scenarios = document.querySelectorAll(".scenario");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target;

    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    scenarios.forEach((sec) => {
      sec.classList.toggle("active", sec.id === targetId);
    });

    if (targetId === "escenario-2") renderCart();
    if (targetId === "escenario-3") renderInventoryManager();
  });
});

// ==========================================================================
// ESCENARIO 1: BÚSQUEDA, PRODUCTO Y RESEÑAS
// ==========================================================================
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search");
const searchResults = document.getElementById("search-results");

function renderSearchPills(query = "") {
  const term = query.trim().toLowerCase();
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term)
  );

  searchResults.innerHTML = "";

  if (filtered.length === 0) {
    searchResults.innerHTML = `<span class="rating-count">No se encontraron productos para "${query}".</span>`;
    return;
  }

  filtered.forEach((product) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = `search-pill ${product.id === selectedProductId ? "active" : ""}`;
    pill.innerHTML = `${product.name} — <span>$${product.price.toFixed(2)}</span>`;
    pill.addEventListener("click", () => {
      selectedProductId = product.id;
      managedProductId = product.id;
      renderSearchPills(searchInput.value);
      renderProductDetail();
    });
    searchResults.appendChild(pill);
  });
}

searchInput.addEventListener("input", (e) => {
  renderSearchPills(e.target.value);
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderSearchPills("");
});

function getAverageRating(reviews) {
  if (!reviews.length) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return sum / reviews.length;
}

function renderStarsString(rating) {
  const rounded = Math.round(rating);
  return "★".repeat(rounded) + "☆".repeat(5 - rounded);
}

function renderProductDetail() {
  const product = products.find((p) => p.id === selectedProductId);
  if (!product) return;

  document.getElementById("product-category").textContent = product.category;
  document.getElementById("product-illustration").innerHTML = product.svg;
  document.getElementById("product-title").textContent = product.name;
  document.getElementById("product-price").textContent = `$${product.price.toFixed(2)}`;
  document.getElementById("product-description").textContent = product.description;

  const stockLabel = document.getElementById("product-stock-label");
  stockLabel.textContent = product.stock > 0 ? `${product.stock} unidades` : "Agotado";

  const addBtn = document.getElementById("btn-add-to-cart");
  addBtn.disabled = product.stock === 0;
  addBtn.textContent = product.stock > 0 ? "Agregar al Carrito" : "Sin stock disponible";

  // Especificaciones
  const specsList = document.getElementById("product-specs");
  specsList.innerHTML = product.specs.map((s) => `<li>${s}</li>`).join("");

  // Calificación numérica y estrellas a primera vista
  const avg = getAverageRating(product.reviews);
  document.getElementById("rating-number").textContent = avg.toFixed(1);
  document.getElementById("rating-stars-top").textContent = renderStarsString(avg);
  document.getElementById("rating-count").textContent = `(${product.reviews.length} reseñas)`;

  // Lista de comentarios
  const reviewsList = document.getElementById("reviews-list");
  reviewsList.innerHTML = product.reviews
    .map(
      (rev) => `
      <div class="review-item">
        <div class="review-header">
          <span class="review-author">${rev.author}</span>
          <span class="review-stars">${renderStarsString(rev.rating)}</span>
        </div>
        <p class="review-text">${rev.comment}</p>
      </div>
    `
    )
    .join("");
}

// Selector interactivo de estrellas para nueva reseña
const starButtons = document.querySelectorAll(".star-btn");
starButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedRating = Number(btn.dataset.value);
    starButtons.forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.value) <= selectedRating);
    });
  });
});

// Envío de nuevo comentario
document.getElementById("review-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const product = products.find((p) => p.id === selectedProductId);
  const nameInput = document.getElementById("reviewer-name");
  const commentInput = document.getElementById("review-comment");

  product.reviews.unshift({
    author: nameInput.value.trim(),
    rating: selectedRating,
    comment: commentInput.value.trim()
  });

  nameInput.value = "";
  commentInput.value = "";
  renderProductDetail();
});

// Agregar producto al carrito desde Escenario 1
document.getElementById("btn-add-to-cart").addEventListener("click", () => {
  const product = products.find((p) => p.id === selectedProductId);
  const feedback = document.getElementById("add-feedback");

  if (!product || product.stock <= 0) return;

  const existing = cart.find((item) => item.productId === product.id);
  if (existing) {
    if (existing.quantity < product.stock) {
      existing.quantity += 1;
      feedback.textContent = "✓ Cantidad actualizada en el carrito";
    } else {
      feedback.textContent = "Alcanzaste el límite de stock disponible";
    }
  } else {
    cart.push({ productId: product.id, quantity: 1 });
    feedback.textContent = "✓ Agregado al carrito";
  }

  updateCartBadge();
  setTimeout(() => {
    feedback.textContent = "";
  }, 2200);
});

// ==========================================================================
// ESCENARIO 2: CARRITO DE COMPRAS
// ==========================================================================
function updateCartBadge() {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  document.getElementById("cart-badge").textContent = totalItems;
}

function renderCart() {
  const container = document.getElementById("cart-items-container");
  const checkoutMsg = document.getElementById("checkout-message");
  checkoutMsg.hidden = true;

  if (cart.length === 0) {
    container.innerHTML = `<p>Tu carrito está vacío. Agrega productos desde la primera pantalla.</p>`;
    document.getElementById("summary-count").textContent = "0";
    document.getElementById("summary-subtotal").textContent = "$0.00";
    document.getElementById("summary-total").textContent = "$0.00";
    document.getElementById("btn-checkout").disabled = true;
    updateCartBadge();
    return;
  }

  let totalUnits = 0;
  let totalAmount = 0;

  container.innerHTML = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const lineTotal = product.price * item.quantity;
      totalUnits += item.quantity;
      totalAmount += lineTotal;

      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${product.name}</h4>
            <span class="cart-item-price text-orange">$${product.price.toFixed(2)} c/u</span>
            <small> · Subtotal: <strong class="text-orange">$${lineTotal.toFixed(2)}</strong></small>
          </div>

          <div class="cart-controls">
            <button class="qty-btn" onclick="changeCartQty(${product.id}, -1)">−</button>
            <strong>${item.quantity}</strong>
            <button class="qty-btn" onclick="changeCartQty(${product.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${product.id})">Eliminar</button>
          </div>
        </div>
      `;
    })
    .join("");

  document.getElementById("summary-count").textContent = totalUnits;
  document.getElementById("summary-subtotal").textContent = `$${totalAmount.toFixed(2)}`;
  document.getElementById("summary-total").textContent = `$${totalAmount.toFixed(2)}`;
  document.getElementById("btn-checkout").disabled = false;
  updateCartBadge();
}

window.changeCartQty = function (productId, delta) {
  const item = cart.find((i) => i.productId === productId);
  const product = products.find((p) => p.id === productId);
  if (!item || !product) return;

  const newQty = item.quantity + delta;
  if (newQty <= 0) {
    removeFromCart(productId);
  } else if (newQty <= product.stock) {
    item.quantity = newQty;
    renderCart();
  }
};

window.removeFromCart = function (productId) {
  cart = cart.filter((i) => i.productId !== productId);
  renderCart();
};

document.getElementById("btn-checkout").addEventListener("click", () => {
  if (cart.length === 0) return;

  // Descontar del inventario disponible
  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
    }
  });

  const paidTotal = document.getElementById("summary-total").textContent;
  cart = [];
  renderCart();
  renderProductDetail();

  const checkoutMsg = document.getElementById("checkout-message");
  checkoutMsg.hidden = false;
  checkoutMsg.innerHTML = `
    <strong class="text-orange">¡Compra confirmada!</strong><br/>
    Pedido procesado por <strong>${paidTotal}</strong>. El stock disponible se ha actualizado automáticamente.
  `;
});

// ==========================================================================
// ESCENARIO 3: GESTIÓN DE STOCK EDITABLE Y ASISTENTE INTELIGENTE
// ==========================================================================
const inventorySelect = document.getElementById("inventory-product-select");

function renderInventoryManager() {
  inventorySelect.innerHTML = products
    .map(
      (p) =>
        `<option value="${p.id}" ${p.id === managedProductId ? "selected" : ""}>${p.name}</option>`
    )
    .join("");

  const product = products.find((p) => p.id === managedProductId);
  if (!product) return;

  document.getElementById("inventory-illustration").innerHTML = product.svg;
  document.getElementById("inventory-category").textContent = product.category;
  document.getElementById("inventory-name").textContent = product.name;
  document.getElementById("edit-price").value = product.price.toFixed(2);
  document.getElementById("edit-stock").value = product.stock;

  const statusEl = document.getElementById("inventory-status-text");
  if (product.stock === 0) {
    statusEl.innerHTML = `<span class="text-orange">● Agotado (0 unidades)</span>`;
  } else if (product.stock <= 5) {
    statusEl.innerHTML = `<span class="text-orange">▲ Stock crítico (${product.stock} unidades)</span>`;
  } else {
    statusEl.innerHTML = `<span>● Stock operativo (${product.stock} unidades)</span>`;
  }

  generateAutomaticStockAdvice(product);
}

inventorySelect.addEventListener("change", (e) => {
  managedProductId = Number(e.target.value);
  renderInventoryManager();
});

document.getElementById("inventory-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const product = products.find((p) => p.id === managedProductId);
  if (!product) return;

  const newPrice = parseFloat(document.getElementById("edit-price").value);
  const newStock = parseInt(document.getElementById("edit-stock").value, 10);

  if (!isNaN(newPrice) && newPrice > 0) product.price = newPrice;
  if (!isNaN(newStock) && newStock >= 0) product.stock = newStock;

  // Sincronizar vistas
  renderInventoryManager();
  renderProductDetail();
  renderSearchPills(searchInput.value);

  const feedback = document.getElementById("inventory-feedback");
  feedback.textContent = "✓ Precio y stock actualizados";
  setTimeout(() => {
    feedback.textContent = "";
  }, 2400);
});

// ==========================================================================
// ASISTENTE INTELIGENTE DE GESTIÓN DE STOCK (ESQUINA INFERIOR)
// ==========================================================================
const assistantMessages = document.getElementById("assistant-messages");
const assistantBody = document.getElementById("assistant-body");
const assistantMinBtn = document.getElementById("assistant-min-btn");

document.getElementById("assistant-toggle").addEventListener("click", () => {
  const collapsed = assistantBody.classList.toggle("collapsed");
  assistantMinBtn.textContent = collapsed ? "+" : "−";
});

function appendAssistantMsg(html, sender = "ai") {
  const div = document.createElement("div");
  div.className = sender === "ai" ? "ai-msg" : "user-msg";
  div.innerHTML = html;
  assistantMessages.appendChild(div);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function generateAutomaticStockAdvice(product) {
  assistantMessages.innerHTML = "";
  let advice = "";

  if (product.stock === 0) {
    advice = `Alerta en <strong>${product.name}</strong>: tienes <span class="text-orange">0 unidades</span>. Recomiendo emitir una orden de compra urgente de al menos <strong>20 unidades</strong> para evitar pérdida de ventas.`;
  } else if (product.stock <= 5) {
    advice = `Stock bajo en <strong>${product.name}</strong> (<span class="text-orange">${product.stock} uds</span>). Sugiero reabastecer <strong>15 unidades</strong> esta semana y mantener el precio en <span class="text-orange">$${product.price.toFixed(2)}</span> para proteger margen.`;
  } else if (product.stock > 30) {
    const promoPrice = (product.price * 0.9).toFixed(2);
    advice = `Inventario alto en <strong>${product.name}</strong> (<span class="text-orange">${product.stock} uds</span>). Puedes lanzar una oferta temporal a <span class="text-orange">$${promoPrice}</span> (-10%) para acelerar la rotación.`;
  } else {
    advice = `Nivel saludable para <strong>${product.name}</strong> (<span class="text-orange">${product.stock} uds</span> a <span class="text-orange">$${product.price.toFixed(2)}</span>). Mantén un stock de seguridad mínimo de <strong>6 unidades</strong>.`;
  }

  appendAssistantMsg(advice, "ai");
}

function handleAssistantQuery(query) {
  const product = products.find((p) => p.id === managedProductId);
  const q = query.toLowerCase();

  if (q.includes("reorden") || q.includes("pedir") || q.includes("reabastecer")) {
    const suggestedOrder = Math.max(15, 25 - product.stock);
    appendAssistantMsg(
      `Para <strong>${product.name}</strong>, tu punto de reorden recomendado es <strong>6 unidades</strong>. Sugiero solicitar <span class="text-orange">${suggestedOrder} unidades</span> adicionales.`,
      "ai"
    );
  } else if (q.includes("precio") || q.includes("margen") || q.includes("descuento")) {
    const competitivePrice = (product.price * 0.95).toFixed(2);
    appendAssistantMsg(
      `Con <span class="text-orange">${product.stock} unidades</span> en inventario, un precio competitivo sugerido es <span class="text-orange">$${competitivePrice}</span> si buscas mayor volumen de pedidos.`,
      "ai"
    );
  } else {
    appendAssistantMsg(
      `Analizando <strong>${product.name}</strong>: valor total en inventario de <span class="text-orange">$${(product.price * product.stock).toFixed(2)}</span> (${product.stock} uds). ¿Deseas calcular punto de reorden o estrategia de precio?`,
      "ai"
    );
  }
}

document.querySelectorAll(".quick-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const label = chip.textContent;
    appendAssistantMsg(label, "user");
    handleAssistantQuery(chip.dataset.prompt);
  });
});

document.getElementById("assistant-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("assistant-input");
  const text = input.value.trim();
  if (!text) return;

  appendAssistantMsg(text, "user");
  input.value = "";
  handleAssistantQuery(text);
});

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================
renderSearchPills();
renderProductDetail();
updateCartBadge();
renderInventoryManager();