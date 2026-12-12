const products=[
 {name:"Essential Heavyweight Tee",cat:"T-Shirts",style:"Casual",price:899,store:"Retailer link",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",url:"#"},
 {name:"Relaxed Oxford Shirt",cat:"Shirts",style:"Old Money",price:1499,store:"Retailer link",img:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80",url:"#"},
 {name:"Straight Fit Denim",cat:"Jeans",style:"Casual",price:1899,store:"Retailer link",img:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",url:"#"},
 {name:"Minimal Leather Sneakers",cat:"Shoes",style:"Quiet Luxury",price:3299,store:"Retailer link",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",url:"#"},
 {name:"Everyday Oversized Tee",cat:"T-Shirts",style:"Streetwear",price:999,store:"Retailer link",img:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=700&q=80",url:"#"},
 {name:"Classic Metal Watch",cat:"Accessories",style:"Formal",price:2499,store:"Retailer link",img:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=80",url:"#"},
 {name:"Tailored Smart Shirt",cat:"Shirts",style:"Formal",price:1799,store:"Retailer link",img:"https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=80",url:"#"},
 {name:"Everyday Court Sneakers",cat:"Shoes",style:"Streetwear",price:2799,store:"Retailer link",img:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=700&q=80",url:"#"}
];
let active="All";
const grid=document.getElementById("productGrid");
function render(){let list=products.filter(p=>active==="All"||p.cat===active);const sort=document.getElementById("sort").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-photo"><img loading="lazy" src="${p.img}" alt="${p.name}"></div><div class="product-info"><span class="product-category">${p.style.toUpperCase()} · ${p.cat.toUpperCase()}</span><h3>${p.name}</h3><div class="product-bottom"><strong>₹${p.price.toLocaleString("en-IN")}</strong><a href="${p.url}" target="_blank" rel="noopener">View at store ↗</a></div></div></article>`).join("");document.getElementById("emptyNote").hidden=list.length>0}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;active=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()});
document.querySelectorAll(".collection").forEach(a=>a.addEventListener("click",()=>{active="All";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));render()}));
document.getElementById("sort").addEventListener("change",render);render();
document.getElementById("feedbackForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("formNote").textContent="Thanks for your feedback! This demo does not transmit or store submissions yet. A secure backend and email integration are required before launch.";e.target.reset()});
