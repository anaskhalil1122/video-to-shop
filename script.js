/*
  CHINA STORE — EASY EDITING
  Add your WhatsApp number using country code + number, digits only.
  Example format: 447700900123 (no +, spaces or dashes).
  Replace demo products with your real product details and licensed photos.
*/
const WHATSAPP_NUMBER = "REPLACE_WITH_YOUR_NUMBER";
const products = [
 {id:1,name:"Studio Wireless Headphones",category:"TECH & AUDIO",price:"$49.00",description:"A clean, comfortable everyday audio companion with a modern look.",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85"},
 {id:2,name:"Everyday Carry Backpack",category:"LIFESTYLE",price:"$35.00",description:"A practical everyday bag with a simple, versatile design.",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85"},
 {id:3,name:"Minimal Wristwatch",category:"ACCESSORIES",price:"$59.00",description:"A timeless minimalist style designed for everyday wear.",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85"}
];
const grid=document.getElementById("product-grid"),modal=document.getElementById("product-modal"),content=document.getElementById("modal-content");
document.getElementById("year").textContent=new Date().getFullYear();
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function wa(message){const n=WHATSAPP_NUMBER.replace(/\D/g,"");return n&&!WHATSAPP_NUMBER.includes("REPLACE")?`https://wa.me/${n}?text=${encodeURIComponent(message)}`:"";}
function render(){grid.innerHTML=products.map(p=>`<article class="product-card"><div class="product-image"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"><span class="product-number">FIND / ${String(p.id).padStart(2,"0")}</span></div><div class="product-info"><div class="category">${esc(p.category)}</div><h3>${esc(p.name)}</h3><p class="description">${esc(p.description)}</p><div class="product-bottom"><span class="price">${esc(p.price)}</span><button class="view-button" data-id="${p.id}">VIEW DETAILS ↗</button></div></div></article>`).join("");}
function show(id){const p=products.find(x=>x.id===Number(id));if(!p)return;const link=wa(`Hello China Store! I'm interested in ${p.name} (${p.price}). Please share current availability, more photos and delivery details.`);content.innerHTML=`<div class="modal-product"><img src="${esc(p.image)}" alt="${esc(p.name)}"><div><div class="category">${esc(p.category)}</div><h2 id="modal-title">${esc(p.name)}</h2><p>${esc(p.description)}</p><div class="modal-price">${esc(p.price)}</div>${link?`<a class="whatsapp" href="${link}" target="_blank" rel="noopener">MESSAGE US ON WHATSAPP ↗</a>`:`<p class="small-note">Add your WhatsApp number in script.js to enable ordering.</p>`}<p class="small-note">Please message us to confirm availability, final price and delivery options.</p></div></div>`;modal.hidden=false;document.body.style.overflow="hidden";}
function close(){modal.hidden=true;document.body.style.overflow="";}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)show(b.dataset.id);});
document.getElementById("modal-close").addEventListener("click",close);modal.addEventListener("click",e=>{if(e.target===modal)close();});document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
const general=wa("Hello China Store! I have a question about your products.");const gb=document.getElementById("general-whatsapp");if(general)gb.href=general;else gb.addEventListener("click",e=>{e.preventDefault();alert("The store owner needs to add a WhatsApp number in script.js first.");});
document.getElementById("menu-toggle").addEventListener("click",()=>document.querySelector("nav").classList.toggle("open"));document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("nav").classList.remove("open")));render();
