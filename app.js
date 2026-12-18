
const SUPABASE_URL = "https://gkhojyvjhnmivuwxzkoc.supabase.co";
const SUPABASE_KEY = "sb_publishable_wHkx_w2blXOMgFkG4pHk_g_YhCoNy3C";

let products = [];
let active = "All";

const grid = document.getElementById("productGrid");

async function loadProducts() {
  grid.innerHTML = "<p>Loading KEVI products...</p>";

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
console.log("Supabase response:", response.status);
    if (!response.ok) {
  const errorText = await response.text();
  alert("Status: " + response.status + "\n" + errorText);
  throw new Error(errorText);
    }

    products = await response.json();
    alert("Products received: " + products.length);
    render();

  } catch (error) {
    console.error(error);
    alert("KEVI Error: " + error.message);
    grid.innerHTML = "<p>Products load nahi ho paaye. Please refresh.</p>";
  }
}

function render() {
  let list = products.filter(p =>
    active === "All" || p.category === active
  );

  const sort = document.getElementById("sort").value;

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  grid.innerHTML = list.map(p => `
    <article class="product-card" onclick='keviTrack("product_click", ${JSON.stringify(p).replace(/'/g, "&#39;")})'>
      <div class="product-photo">
        <img loading="lazy"
          src="${p.image_url || 'https://placehold.co/600x700?text=KEVI'}"
          alt="${p.name}">
      </div>
      <div class="product-info">
        <span class="product-category">
          ${p.brand || "KEVI"} · ${p.category}
        </span>
        <h3>${p.name}</h3>
        <div class="product-bottom">
          <strong>₹${Number(p.price).toLocaleString("en-IN")}</strong>
          <a href="${p.product_url || '#'}"
             target="_blank" rel="noopener">
            View at store ↗
          </a>
        </div>
      </div>
    </article>
  `).join("");

  document.getElementById("emptyNote").hidden = list.length > 0;
}

document.getElementById("filters").addEventListener("click", e => {
  const b = e.target.closest("button[data-filter]");
  if (!b) return;

  active = b.dataset.filter;

  keviTrack("category_click", { category: active });

  document.querySelectorAll(".filter").forEach(x =>
    x.classList.toggle("active", x === b)
  );

  render();
});

document.querySelectorAll(".collection").forEach(a =>
  a.addEventListener("click", () => {
    active = "All";

    document.querySelectorAll(".filter").forEach(x =>
      x.classList.toggle("active", x.dataset.filter === "All")
    );

    render();
  })
);

document.getElementById("sort").addEventListener("change", render);

document.getElementById("feedbackForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("formNote").textContent =
    "Thanks for your feedback!";
  e.target.reset();
});

loadProducts();

async function keviTrack(eventType, product = null) {
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/kevi_analytics`, {
      method: "POST",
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
        page_url: window.location.href
      })
    });
  } catch (error) {
    console.error("KEVI Analytics:", error);
  }
}

let visitorId = localStorage.getItem("kevi_visitor_id");

if (!visitorId) {
  visitorId = crypto.randomUUID();
  localStorage.setItem("kevi_visitor_id", visitorId);
}

async function keviTrack(eventType, product = null) {
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/kevi_analytics`, {
      method: "POST",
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

keviTrack("page_view");

// KEVI ADMIN LOGIN

const adminForm = document.getElementById("adminLoginForm");
const adminMessage = document.getElementById("adminMessage");
const adminDashboard = document.getElementById("adminDashboard");

adminForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  adminMessage.textContent = "Logging in...";

  const email = document.getElementById("adminEmail").value;
  const password = document.getElementById("adminPassword").value;

  try {
    const loginResponse = await fetch(
      `${SUPABASE_URL}/auth/v1/token?grant_type=password`,
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      }
    );

    const loginData = await loginResponse.json();

    if (!loginResponse.ok) {
      throw new Error(loginData.msg || loginData.message || "Login failed");
    }

    const statsResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/get_kevi_dashboard`,
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${loginData.access_token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({})
      }
    );

    const stats = await statsResponse.json();

    if (!statsResponse.ok) {
      throw new Error("Dashboard access failed");
    }

    const data = stats[0];

    document.getElementById("adminStats").innerHTML = `
      <p>Total Unique Visitors: ${data.total_unique_visitors}</p>
      <p>Total Page Views: ${data.total_visits}</p>
      <p>Today's Visitors: ${data.todays_visitors}</p>
    `;

    adminDashboard.hidden = false;
    adminMessage.textContent = "Login successful!";

  } catch (error) {
    adminMessage.textContent = error.message;
    alert("KEVI Login Error: " + error.message);
  }
});
