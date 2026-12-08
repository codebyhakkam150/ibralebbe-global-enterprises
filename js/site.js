import {supabase,configured} from "./supabaseClient.js";
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("navBtn").onclick=()=>{const nav=document.getElementById("nav"),open=nav.classList.toggle("open");document.getElementById("navBtn").setAttribute("aria-expanded",open);};
let all=[],filter="all",loaded=false;const grid=document.getElementById("productsGrid");
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function render(){
  if(!loaded){grid.querySelectorAll(".product").forEach(p=>p.style.display=filter==="all"||p.dataset.cat===filter?"":"none");return;}
  if(!all.length){grid.innerHTML="<p>No published products yet.</p>";return;}
  const products=all.filter(p=>filter==="all"||p.category===filter);
  grid.innerHTML=products.length?products.map(p=>`<article class="product" data-cat="${esc(p.category)}"><div class="prodimg">${p.image_url?`<img src="${esc(p.image_url)}" alt="${esc(p.name)}">`:`<svg class="ico"><use href="#i-box"/></svg>`}<span class="pill ${esc(p.category)}">${esc(p.category)}</span></div><div class="prodinfo"><small class="kicker">${esc(p.category)} product</small><h3>${esc(p.name)}</h3><p>${esc(p.description||"Contact us for product details and availability.")}</p><a class="enq" target="_blank" rel="noopener" href="https://wa.me/94770404967?text=${encodeURIComponent("I would like to enquire about "+p.name)}">Enquire on WhatsApp <svg class="ico"><use href="#i-whatsapp"/></svg></a></div></article>`).join(""):"<p>No published products yet.</p>";
}
document.getElementById("filters").onclick=e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll("#filters [data-filter]").forEach(x=>x.classList.toggle("active",x===b));render();};
if(configured){const {data,error}=await supabase.from("products").select("id,name,category,description,image_url").eq("is_active",true).order("sort_order");if(error)console.error(error);else{all=(data||[]).filter(p=>!["cosmetics","paint"].includes(String(p.name||"").trim().toLowerCase()));loaded=true;}}render();
