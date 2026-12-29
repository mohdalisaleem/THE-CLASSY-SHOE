// THE CLASSY SHOE — product catalogue and shopping bag
// Before launch, replace this with the store's WhatsApp number in international format,
// e.g. 919876543210 (digits only, no + sign or spaces).
const STORE_WHATSAPP_NUMBER = "REPLACE_WITH_WHATSAPP_NUMBER";

const products = [
  {id:1,name:"Asian Green & White Casual Sneakers",category:"Sneakers",price:720,colour:"Dark Green, White & Brown",sizes:[6,7,8,9],image:"images/product-1/1.webp",images:["images/product-1/1.webp","images/product-1/2.webp","images/product-1/3.webp"],description:"Bring a fresh touch to your everyday rotation with Asian's green, white and brown casual sneakers. A colour-blocked upper, lace-up front and chunky-style sole create a modern look for college days, casual outings and daily wear.",features:["Green, white and brown colour-blocked design","Lace-up closure","Chunky-style sole","Round-toe silhouette","Easy to pair with jeans and joggers"]},
  {id:2,name:"Asian White & Mustard Casual Sneakers",category:"Sneakers",price:720,colour:"White, Mustard, Grey, Beige & Navy",sizes:[6,7,8,9],image:"images/product-2/1.webp",images:["images/product-2/1.webp","images/product-2/2.webp","images/product-2/3.webp","images/product-2/4.webp"],description:"A crisp white base meets mustard accents and layered grey, beige and navy details. These Asian casual sneakers bring a sporty, colour-blocked look to everyday outfits, college wear and relaxed outings.",features:["White base with mustard side accents","Multi-tone layered detailing","Classic lace-up closure","Chunky textured-look sole","Sporty casual styling"]},
  {id:3,name:"Asian White & Yellow Knit Sports Shoes",category:"Sports Shoes",price:1150,colour:"White, Yellow & Brown",sizes:[6,7,8,9,10],image:"images/product-3/1.webp",images:["images/product-3/1.webp","images/product-3/2.webp","images/product-3/3.webp","images/product-3/4.webp"],description:"Add an athletic touch to your everyday footwear with Asian knit-style sports shoes. The white look is highlighted with yellow and brown accents, lace-up fastening and a distinctive textured outsole design.",features:["White, yellow and brown colour combination","Knit-style upper appearance","Lace-up fastening","Cushioned-look collar detail","Textured outsole design"]},
  {id:4,name:"Asian Unique White Sneakers",category:"Sneakers",price:799,colour:"Pure White",sizes:[6,7,8,9],image:"images/product-4/1.webp",images:["images/product-4/1.webp","images/product-4/2.png","images/product-4/3.webp","images/product-4/4.webp"],description:"A clean all-white sneaker with a distinctive detail: artistic painted-style graphics along the sides near the laces. Its fresh, versatile look makes it an easy choice for casual outfits and everyday styling.",features:["Pure white overall colour","Distinctive side artwork near the laces","Lace-up closure","Clean casual sneaker silhouette","Versatile everyday styling"]},
  {id:5,name:"Asian Black & White Sneakers",category:"Sneakers",price:720,colour:"Black & White",sizes:[6,7,8,9],image:"images/product-5/1.webp",images:["images/product-5/1.webp","images/product-5/2.webp","images/product-5/3.webp","images/product-5/4.webp"],description:"Make a confident everyday statement with Asian black and white sneakers. The contrasting two-tone panels and sporty lace-up silhouette create a versatile look that works with casual outfits.",features:["Black and white two-tone design","Sporty side detailing","Lace-up closure","Modern casual sneaker profile","Suitable for everyday casual styling"]},
  {id:6,name:"Asian All-Black Sneakers",category:"Sneakers",price:680,colour:"Black",sizes:[6,7,8,9],image:"images/product-6/1.webp",images:["images/product-6/1.webp","images/product-6/2.webp","images/product-6/3.webp","images/product-6/4.webp"],description:"Keep your look simple and versatile with Asian all-black sneakers. The dark finish, textured detailing and sporty lace-up design make them an easy match for everyday casual wear.",features:["All-black colourway","Textured upper detailing","Sporty lace-up design","Versatile everyday styling","Easy to pair with casual outfits"]}
];

let bag = JSON.parse(localStorage.getItem("tcsBag") || "[]");
let activeProduct = null;
const $ = (id) => document.getElementById(id);
const money = (value) => "₹" + value.toLocaleString("en-IN");

function renderProducts(filter = "All") {
  const shown = filter === "All" ? products : products.filter(p => p.category === filter);
  $("productGrid").innerHTML = shown.map(p => `
    <article class="product-card">
      <div class="product-photo" data-product="${p.id}" role="button" tabindex="0" aria-label="View ${p.name}">
        <span class="product-tag">ASIAN</span><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="quick-view">VIEW DETAILS&nbsp; ↗</span>
      </div>
      <div class="product-meta"><div><h3>${p.name}</h3><span class="product-category">${p.category}</span></div><strong class="product-price">${money(p.price)}</strong></div>
      <p class="product-sizes">Sizes: UK ${p.sizes.join(", ")}</p>
    </article>`).join("");
  document.querySelectorAll(".product-photo").forEach(el => {
    el.addEventListener("click", () => openProduct(Number(el.dataset.product)));
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProduct(Number(el.dataset.product)); } });
  });
}

function openProduct(id) {
  activeProduct = products.find(p => p.id === id);
  $("modalCategory").textContent = `${activeProduct.category} / ASIAN`;
  $("modalTitle").textContent = activeProduct.name;
  $("modalPrice").textContent = money(activeProduct.price);
  $("modalDescription").textContent = activeProduct.description;
  $("modalFeatures").innerHTML = activeProduct.features.map(f => `<li>${f}</li>`).join("");
  $("sizeSelect").innerHTML = '<option value="">Choose a size</option>' + activeProduct.sizes.map(s => `<option value="${s}">UK ${s}</option>`).join("");
  $("sizeError").textContent = "";
  const mainImage = $("modalImage"); mainImage.src = activeProduct.images[0]; mainImage.alt = activeProduct.name;
  $("galleryThumbs").innerHTML = activeProduct.images.map((src,i) => `<button class="${i===0?'active':''}" data-src="${src}" aria-label="View product image ${i+1}"><img src="${src}" alt=""></button>`).join("");
  $("galleryThumbs").querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => { mainImage.src=btn.dataset.src; $("galleryThumbs").querySelectorAll("button").forEach(b=>b.classList.remove("active")); btn.classList.add("active"); }));
  $("productModal").classList.add("open"); $("productModal").setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
}
function closeProduct() { $("productModal").classList.remove("open"); $("productModal").setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
function saveBag() { localStorage.setItem("tcsBag", JSON.stringify(bag)); renderBag(); }
function addToBag() {
  const size = $("sizeSelect").value;
  if (!size) { $("sizeError").textContent = "Please choose your UK size."; return; }
  const existing = bag.find(item => item.id === activeProduct.id && item.size === Number(size));
  if (existing) existing.qty += 1; else bag.push({id:activeProduct.id,size:Number(size),qty:1});
  saveBag(); closeProduct(); openCart();
}
function renderBag() {
  const count = bag.reduce((sum,item)=>sum+item.qty,0);
  $("cartCount").textContent = count; $("drawerCount").textContent = `(${count})`;
  const subtotal = bag.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  $("cartSubtotal").textContent = money(subtotal); $("checkoutButton").disabled = bag.length===0;
  if (!bag.length) { $("cartItems").innerHTML='<div class="empty-bag">Your bag is waiting.<br><a href="#collection" id="continueShopping">Explore the collection →</a></div>'; const link=$("continueShopping"); if(link) link.addEventListener("click",closeCart); return; }
  $("cartItems").innerHTML = bag.map((item,index)=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-line"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><p>Size: UK ${item.size}</p><strong>${money(p.price*item.qty)}</strong><div class="quantity-control"><button data-action="minus" data-index="${index}" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-action="plus" data-index="${index}" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-action="remove" data-index="${index}" aria-label="Remove item">×</button></div>`;}).join("");
  $("cartItems").querySelectorAll("button[data-action]").forEach(btn=>btn.addEventListener("click",()=>{const i=Number(btn.dataset.index),action=btn.dataset.action;if(action==="plus")bag[i].qty++;if(action==="minus")bag[i].qty--;if(action==="remove"||bag[i]?.qty<=0)bag.splice(i,1);saveBag();}));
}
function openCart(){ $("cartDrawer").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");$("overlay").classList.add("open"); }
function closeCart(){ $("cartDrawer").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");$("overlay").classList.remove("open"); }
function checkout(){
  if(!bag.length)return;
  if(!/^\d{10,15}$/.test(STORE_WHATSAPP_NUMBER)){alert("The store WhatsApp number has not been configured yet. Please add the official number in script.js before accepting orders.");return;}
  closeCart();
  $("checkoutError").textContent = "";
  $("checkoutModal").classList.add("open");
  $("checkoutModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCheckout(){
  $("checkoutModal").classList.remove("open");
  $("checkoutModal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function submitCheckout(event){
  event.preventDefault();
  const form = $("checkoutForm");
  if(!form.reportValidity()) return;
  const data = new FormData(form);
  const customer = {
    name: String(data.get("customerName")).trim(),
    phone: String(data.get("customerPhone")).trim(),
    address: String(data.get("address")).trim(),
    city: String(data.get("city")).trim(),
    state: String(data.get("state")).trim(),
    pincode: String(data.get("pincode")).trim(),
    email: String(data.get("email")).trim(),
    landmark: String(data.get("landmark")).trim()
  };
  if(!/^[0-9]{6}$/.test(customer.pincode)){
    $("checkoutError").textContent = "Please enter a valid 6-digit PIN code.";
    return;
  }
  const lines=bag.map(item=>{const p=products.find(x=>x.id===item.id);return `• ${p.name}\n  Size: UK ${item.size} | Qty: ${item.qty} | ${money(p.price*item.qty)}`;}).join("\n");
  const total=bag.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  const message=`Hello THE CLASSY SHOE! I would like to place an order.\n\nCUSTOMER DETAILS\nName: ${customer.name}\nMobile: ${customer.phone}\nDelivery address: ${customer.address}, ${customer.city}, ${customer.state} - ${customer.pincode}${customer.landmark ? `\nLandmark / note: ${customer.landmark}` : ""}${customer.email ? `\nEmail: ${customer.email}` : ""}\n\nORDER DETAILS\n${lines}\n\nSubtotal: ${money(total)}\nDelivery charges: To be confirmed\n\nPlease confirm my order and delivery details.`;
  const whatsappUrl = `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl,"_blank","noopener");
  closeCheckout();
}

document.querySelectorAll(".filter-chip").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter-chip").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter);}));
$("openCart").addEventListener("click",openCart); $("closeCart").addEventListener("click",closeCart); $("overlay").addEventListener("click",closeCart);
$("closeModal").addEventListener("click",closeProduct); $("closeCheckout").addEventListener("click",closeCheckout); $("checkoutModal").addEventListener("click",e=>{if(e.target===$("checkoutModal"))closeCheckout();}); $("checkoutForm").addEventListener("submit",submitCheckout); $("addToCart").addEventListener("click",addToBag); $("checkoutButton").addEventListener("click",checkout);
$("productModal").addEventListener("click",e=>{if(e.target===$("productModal"))closeProduct();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeProduct();closeCart();closeCheckout();}});
$("menuToggle").addEventListener("click",()=>{const open=$("mainNav").classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>{$("mainNav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");}));
$("year").textContent=new Date().getFullYear();
renderProducts(); renderBag();
