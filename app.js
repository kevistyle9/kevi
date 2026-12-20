
const SUPABASE_URL = "https://gkhojyvjhnmivuwxzkoc.supabase.co";
const SUPABASE_KEY = "sb_publishable_wHkx_w2blXOMgFkG4pHk_g_YhCoNy3C";

// KEVI STATE
let products = [];
let activeFilter = "all";

const grid = document.getElementById("g");
const filterButtons = document.querySelectorAll(".chips button");

// VISITOR ID
let visitorId = localStorage.getItem("kevi_visitor_id");

if (!visitorId) {
  visitorId = crypto.randomUUID();
  localStorage.setItem("kevi_visitor_id", visitorId);
}

// SAFE HTML
function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// SAFE URL
function safeURL(value) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.href;
    }
  } catch (error) {}

  return "#";
}

// ANALYTICS
async function keviTrack(eventType, product = null) {
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/kevi_analytics`, {
      method: "POST",
      keepalive: true,
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify({
        event_type: eventType,
        product_id: product?.id || null,
        product_name: product?.name || null,
        category: product?.category || null,
        page_url: window.location.pathname,
        visitor_id: visitorId
      })
    });
  } catch (error) {
    console.error("KEVI Analytics:", error);
  }
}

// LOAD PRODUCTS FROM SUPABASE
async function loadProducts() {
  if (!grid) {
    console.error("KEVI: Product grid not found.");
    return;
  }

  grid.innerHTML = "<p>Discovering the latest finds...</p>";

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/Kevi?select=id,name,brand,category,price,image_url,product_url,description&is_active=eq.true&order=created_at.desc`,
      {
        method: "GET",
        headers: {
          apikey: SUPABASE_KEY
        }
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    products = await response.json();

    renderProducts();

  } catch (error) {
    console.error("KEVI Product Error:", error);

    grid.innerHTML =
      "<p>Products could not be loaded. Please refresh the page.</p>";
  }
}

// RENDER PRODUCTS
function renderProducts() {
  if (!grid) return;

  const filteredProducts = products.filter(product => {
    const category = String(product.category || "")
      .trim()
      .toLowerCase();

    return activeFilter === "all" || category === activeFilter;
  });

  if (filteredProducts.length === 0) {
    grid.innerHTML =
      "<p>No products found in this collection yet.</p>";
    return;
  }

  grid.innerHTML = filteredProducts.map(product => {
    const name = safe(product.name || "KEVI Find");
    const brand = safe(product.brand || "KEVI");
    const price = Number(product.price || 0).toLocaleString("en-IN");
    const image = safeURL(product.image_url);
    const storeURL = safeURL(product.product_url);
    const category = safe(product.category || "");

    return `
      <a
        class="card"
        href="${storeURL}"
        target="_blank"
        rel="noopener noreferrer"
        data-product-id="${safe(product.id)}"
      >
        <div class="ph">

          ${
            image !== "#"
              ? `<img
                  src="${image}"
                  alt="${name}"
                  loading="lazy"
                  style="width:100%;height:100%;object-fit:cover;"
                  onerror="this.style.display='none'"
                >`
              : `<svg viewBox="0 0 64 64"
                  fill="none"
                  stroke="#1a1715"
                  stroke-width="1">
                  <path d="M22 8l10 6 10-6 16 10-6 12-6-3v29H18V27l-6 3L6 18z"/>
                </svg>`
          }

          <s>♡</s>
        </div>

        <h3>${name}</h3>

        <p>
          <span>${brand}${category ? " · " + category : ""}</span>
          <i>₹${price}</i>
        </p>

        <em>VIEW AT STORE ↗</em>
      </a>
    `;
  }).join("");
}

// CATEGORY FILTERS
filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    activeFilter = String(button.dataset.f || "all")
      .toLowerCase();

    filterButtons.forEach(item => {
      item.setAttribute(
        "aria-pressed",
        item === button ? "true" : "false"
      );
    });

    keviTrack("category_click", {
      category: activeFilter
    });

    renderProducts();
  });
});

// PRODUCT CLICK TRACKING
if (grid) {
  grid.addEventListener("click", event => {
    const card = event.target.closest(".card");

    if (!card) return;

    const product = products.find(
      item => String(item.id) === card.dataset.productId
    );

    if (product) {
      keviTrack("product_click", product);
    }
  });
}

// PAGE VIEW
keviTrack("page_view");

// START KEVI
loadProducts();

