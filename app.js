const rupee = n => `₹${Number(n).toLocaleString("en-IN")}`;

const img = {
  album:"/assets/products/album-a4.jpg",
  albumA3:"/assets/products/album-a3.jpg",
  signature:"/assets/products/signature.jpg",
  frame:"/assets/products/frame8.jpg",
  frameLarge:"/assets/products/frame18.jpg",
  calendar:"/assets/products/calendar3.jpg",
  calendarLarge:"/assets/products/calendar6.jpg",
  polaroid:"/assets/products/polaroids.jpg",
  family:"/assets/products/family.jpg",
  dad:"/assets/products/dad.jpg",
  mom:"/assets/products/mom.jpg",
  teacher:"/assets/products/teacher.jpg",
  friends:"/assets/products/friends.jpg",
  campus:"/assets/products/campus.jpg",
  travel:"/assets/products/travel.jpg",
  legacy:"/assets/products/legacy.jpg",
  combo:"/assets/products/signature.jpg"
};

const products = [
  {id:"a4-80",name:"A4 Premium Album",category:"Albums",price:2199,meta:"80 Photos",image:img.album},
  {id:"a4-100",name:"A4 Premium Album",category:"Albums",price:2399,meta:"100 Photos",image:img.album},
  {id:"a4-150",name:"A4 Premium Album",category:"Albums",price:2999,meta:"150 Photos",image:img.album},
  {id:"a4-200",name:"A4 Premium Album",category:"Albums",price:3799,meta:"200 Photos",image:img.album},
  {id:"a3-80",name:"A3 Premium Album",category:"Albums",price:2799,meta:"80 Photos",image:img.albumA3},
  {id:"a3-100",name:"A3 Premium Album",category:"Albums",price:2999,meta:"100 Photos",image:img.albumA3},
  {id:"a3-150",name:"A3 Premium Album",category:"Albums",price:3699,meta:"150 Photos",image:img.albumA3},
  {id:"a3-200",name:"A3 Premium Album",category:"Albums",price:4399,meta:"200 Photos",image:img.albumA3},
  {id:"signature-80",name:"Signature Album (Pad with Bag)",category:"Albums",price:3299,meta:"80 Photos",image:img.signature},
  {id:"signature-100",name:"Signature Album (Pad with Bag)",category:"Albums",price:3499,meta:"100 Photos",image:img.signature},
  {id:"signature-150",name:"Signature Album (Pad with Bag)",category:"Albums",price:4099,meta:"150 Photos",image:img.signature},
  {id:"signature-200",name:"Signature Album (Pad with Bag)",category:"Albums",price:4799,meta:"200 Photos",image:img.signature},
  {id:"frame-12x8",name:"12 × 8 Frame",category:"Frames",price:399,meta:"Standard photo frame",image:img.frame},
  {id:"frame-12x18",name:"12 × 18 Frame",category:"Frames",price:599,meta:"Large photo frame",image:img.frameLarge},
  {id:"calendar-3",name:"3-Page Wall Calendar",category:"Calendars",price:349,meta:"Wall mounted",image:img.calendar},
  {id:"calendar-6",name:"6-Page Wall Calendar",category:"Calendars",price:649,meta:"Wall mounted",image:img.calendarLarge},
  {id:"polaroid-10",name:"10 Polaroid Photos",category:"Polaroids",price:99,meta:"Set of 10",image:img.polaroid}
];

const categories = [
  {name:"The Family Collection",image:img.family,description:"For the people who made every ordinary day feel precious.",tag:"Family"},
  {name:"Dad's Little Prince/Princess",image:img.dad,description:"A tribute to your first hero.",tag:"Dad"},
  {name:"Mom's Little Prince/Princess",image:img.mom,description:"For the love that shaped you.",tag:"Mom"},
  {name:"My Teacher / Mentor",image:img.teacher,description:"Remembering guidance that changed a life.",tag:"Mentors"},
  {name:"Friends Forever",image:img.friends,description:"Keep the laughter, chaos and stories close.",tag:"Friends"},
  {name:"Gang of 3, 5, 6, 7",image:img.friends,description:"Every gang has a story worth preserving.",tag:"Groups"},
  {name:"Campus Memories",image:img.campus,description:"The people and places that became home.",tag:"Campus"},
  {name:"Travel & Tour Memories",image:img.travel,description:"Bring every journey back to life.",tag:"Travel"},
  {name:"Legacy Collection (Faculty / Department)",image:img.legacy,description:"Honour years of dedication and achievement.",tag:"Legacy"}
];

const combo = [
  {name:"Family Mini",price:799,items:["One 12 × 8 Framed Family Portrait","One 3-Page Wall Calendar","Five Polaroid Photos"],image:img.family},
  {name:"Family Memories",price:3747,items:["One 12 × 18 Framed Family Portrait","One 100-Photo A4 Album","One 6-Page Wall Calendar","Ten Polaroid Photos","One Journey Book"],image:img.family,note:"Journey Book: Contact for Price"},
  {name:"Daddy's Love",price:449,items:["One 12 × 8 Framed Father-Daughter Portrait","Five Polaroid Photos"],image:img.dad},
  {name:"Dad's Little Princess",price:2858,items:["One 12 × 18 Hero Photo Frame","Six Polaroid Photos","One 80-Photo A4 Album","One Journey Book"],image:img.dad,note:"Journey Book: Contact for Price"},
  {name:"Mom's Little Champ",price:449,items:["One 12 × 8 Framed Mother-Son Portrait","Five Polaroid Photos"],image:img.mom},
  {name:"Mom's Little Prince",price:2858,items:["One 12 × 18 Hero Photo Frame","Six Polaroid Photos","One 80-Photo A4 Album","One Journey Book"],image:img.mom,note:"Journey Book: Contact for Price"},
  {name:"Classic Combo 1",price:699,items:["12 × 8 Frame","3-Page Calendar"],image:img.combo},
  {name:"Classic Combo 2",price:799,items:["12 × 8 Frame","3-Page Calendar","10 Polaroid Photos"],image:img.combo},
  {name:"Large Memories 1",price:1399,items:["12 × 18 Frame","6-Page Calendar","20 Polaroid Photos"],image:img.combo},
  {name:"Friends Combo 1",price:849,items:["12 × 8 Frame","3-Page Calendar","15 Polaroid Photos"],image:img.friends},
  {name:"Friends Combo 2",price:1199,items:["12 × 18 Frame","6-Page Calendar"],image:img.friends},
  {name:"Album Celebration",price:2799,items:["80-Photo Album","12 × 8 Frame","3-Page Calendar"],image:img.album,note:"Upgrade to Premium Album: +₹600"},
  {name:"Legacy Album 1",price:3299,items:["100-Photo Album","12 × 8 Frame","6-Page Calendar"],image:img.legacy,note:"Upgrade to Premium Album: +₹600"},
  {name:"Legacy Album 2",price:3199,items:["100-Photo Album","12 × 18 Frame","3-Page Calendar"],image:img.legacy,note:"Upgrade to Premium Album: +₹600"},
  {name:"Travel Album",price:2699,items:["12 × 18 Frame","80-Photo Album"],image:img.travel,note:"Upgrade to Premium Album: +₹600"},
  {name:"Travel Album Plus",price:3299,items:["150-Photo Album","12 × 8 Frame"],image:img.travel,note:"Upgrade to Premium Album: +₹700"},
  {name:"Calendar & Album",price:2999,items:["100-Photo Album","6-Page Calendar"],image:img.calendar,note:"Upgrade to Premium Album: +₹600"},
  {name:"Calendar Keepsake",price:2799,items:["6-Page Calendar","80-Photo Album"],image:img.calendar,note:"Upgrade to Premium Album: +₹600"},
  {name:"A3 Legacy 1",price:3349,items:["80-Photo A3 Premium Album","6-Page Calendar"],image:img.legacy,note:"Upgrade to Signature Album (Pad with Bag): +₹500"},
  {name:"A3 Legacy 2",price:3599,items:["80-Photo Signature Album (Pad with Bag)","12 × 8 Frame"],image:img.legacy},
  {name:"A3 Legacy 3",price:3499,items:["100-Photo A3 Premium Album","12 × 18 Frame"],image:img.legacy,note:"Upgrade to Signature Album (Pad with Bag): +₹500"},
  {name:"A3 Legacy 4",price:4399,items:["150-Photo Signature Album","12 × 8 Frame"],image:img.legacy},
  {name:"A3 Legacy 5",price:4999,items:["200-Photo A3 Premium Album","6-Page Calendar"],image:img.legacy,note:"Upgrade to Signature Album (Pad with Bag): +₹400"},
  {name:"A3 Legacy 6",price:5299,items:["200-Photo Signature Album","12 × 18 Frame"],image:img.legacy},
  {name:"Group Frames 2",price:749,items:["Two 12 × 8 Frames"],image:img.friends},
  {name:"Group Frames 3",price:2099,items:["Three 12 × 8 Frames","Three 3-Page Calendars"],image:img.friends},
  {name:"Polaroid Bundle",price:849,items:["Two 12 × 8 Frames","Ten Polaroid Photos"],image:img.polaroid},
  {name:"Large Polaroid Bundle",price:749,items:["One 12 × 18 Frame","Twenty Polaroid Photos"],image:img.polaroid},
  {name:"Journey Mini",price:null,items:["One Journey Book","One 12 × 8 Frame"],image:img.combo,note:"Contact for Price"},
  {name:"Journey Large",price:null,items:["One 12 × 18 Frame","One Journey Book"],image:img.combo,note:"Contact for Price"}
];

let cart = JSON.parse(localStorage.getItem("mm-cart") || "[]");
let builder = JSON.parse(localStorage.getItem("mm-builder") || "{}");
function priceMarkup(product) {
  return `<div class="card-pricing">
    <div class="catalogue-price"><strong>${rupee(product.price)}</strong></div>
  </div>`;
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

function updateCartCount() {
  document.getElementById("cartCount").textContent = cart.reduce((sum,item) => sum + (item.qty || 1),0);
}

function addToCart(item) {
  const existing = cart.find(x => x.id === item.id);
  if (existing) existing.qty = (existing.qty || 1) + (item.qty || 1);
  else cart.push({...item, qty:item.qty || 1});
  localStorage.setItem("mm-cart",JSON.stringify(cart));
  updateCartCount();
  toast(`${item.name} added to your cart`);
}

function productCard(p) {
  return `<article class="product-card">
    <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='/assets/products/family.jpg'"><button class="wishlist" data-wishlist="${p.id}" aria-label="Add ${p.name} to wishlist">♡</button></div>
    <div class="product-info"><h3>${p.name}</h3><div class="product-meta">${p.category} · ${p.meta}</div><div class="product-pricing">${priceMarkup(p)}</div><div class="card-actions"><button class="customize-btn" data-customize="${p.id}">CUSTOMIZE</button><button class="add-cart-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">ADD TO CART</button></div></div>
  </article>`;
}

function renderHome() {
  const questions = ["What's your favourite memory?","Which moment deserves to be remembered forever?","What if your imagination became a photograph?","Ready to turn your memories into something beautiful?","Who deserves a special memory today?"];
  const categoryCards = categories.slice(0,5).map(c => `<a class="category-card" href="#collections"><img src="${c.image}" alt="${c.name}" loading="lazy"><div><h3>${c.name}</h3><p>Explore collection</p></div></a>`).join("");
  const popular = products.slice(0,8).filter((_,i) => [0,4,12,14].includes(i)).map(productCard).join("");
  return `<section class="hero">
    <div class="hero-bg"></div>
    <div class="hero-content"><div class="eyebrow">Campus Memory Week 2026</div><h1>Every moment.<br><em>Made to last.</em></h1><div class="hero-question" id="heroQuestion">${questions[0]}</div><div class="hero-actions"><a class="btn btn-gold" href="#collections">Explore Collections</a><a class="btn btn-outline" href="#customize">Create Your Own Memory</a><a class="btn" href="#combos">Shop Exclusive Combos</a></div></div>
    <div class="hero-polaroids"><div class="polaroid one"><img src="${img.family}" alt="Family memory"></div><div class="polaroid two"><img src="${img.friends}" alt="Friends memory"></div><div class="polaroid three"><img src="${img.campus}" alt="Campus memory"></div></div><div class="scroll-cue">Discover</div>
  </section>
  <section class="values">${["Create Smiles","Preserve Memories","Strengthen Relationships","Build Campus Connections"].map((v,i)=>`<div class="value"><span class="value-icon">${["◌","✦","♡","⌂"][i]}</span><span>${v}</span></div>`).join("")}</section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">For every kind of bond</div><h2>Featured Collections</h2></div><a class="text-link" href="#collections">View all collections</a></div><div class="category-grid">${categoryCards}</div></section>
  <section class="campaign-banner"><div class="campaign-banner-inner"><div class="eyebrow">CAMPUS MEMORY WEEK 2026</div><h2>A Week to Celebrate Relationships Through Memories</h2><p>Make Your Loved Ones Feel Special.</p><a class="btn btn-gold" href="#campus">Explore the Campaign</a></div></section>
  <section class="section" style="padding-top:20px"><div class="section-head"><div><div class="eyebrow">Thoughtfully made</div><h2>Best-Selling Products</h2></div><a class="text-link" href="#shop">Shop all products</a></div><div class="product-grid">${popular}</div></section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">Better together</div><h2>Popular Combos</h2></div><a class="text-link" href="#combos">Build your own</a></div><div class="combo-grid">${combo.slice(0,3).map(comboCard).join("")}</div></section>
  <section class="section" style="background:var(--cream); max-width:none"><div style="max-width:1320px;margin:auto"><div class="section-head"><div><div class="eyebrow">Memories created by you</div><h2>Customer Memories</h2></div><span class="text-link">Tag us and share yours</span></div><div class="gallery-grid">${[img.family,img.campus,img.friends,img.travel].map((src,i)=>`<img src="${src}" alt="MINDFUL MEMORIES customer collection ${i+1}" loading="lazy">`).join("")}</div></div></section>`;
}

function comboCard(c) {
  return `<article class="combo-card"><img src="${c.image}" alt="${c.name}" loading="lazy" onerror="this.onerror=null;this.src='/assets/products/family.jpg'"><div class="combo-card-body"><h3>${c.name}</h3><ul>${c.items.map(x=>`<li>${x}</li>`).join("")}</ul>${c.note?`<div class="product-meta">${c.note}</div>`:""}<div class="product-price"><strong>${c.price ? rupee(c.price) : "Contact for Price"}</strong><button class="add-cart-btn" data-combo="${c.name}">${c.price?"ADD TO CART":"ENQUIRE"}</button></div></div></article>`;
}

function renderShop(filter="All") {
  const categoriesList=["All","Albums","Frames","Calendars","Polaroids"];
  const shown=filter==="All"?products:products.filter(p=>p.category===filter);
  return `<section class="page-head"><div class="eyebrow">The collection</div><h1>Shop All Products</h1><p>Premium keepsakes, made to preserve the moments that matter.</p></section><section class="section"><div class="filters">${categoriesList.map(c=>`<button class="filter ${c===filter?"active":""}" data-filter="${c}">${c}</button>`).join("")}</div><div class="product-grid">${shown.map(productCard).join("")}</div></section>`;
}

function renderCollections() {
  return `<section class="page-head"><div class="eyebrow">Relationships, remembered</div><h1>Explore Collections</h1><p>Choose a collection shaped around the people and milestones in your story.</p></section><section class="section"><div class="category-grid" style="grid-template-columns:repeat(3,1fr)">${categories.map(c=>`<a class="category-card" href="#collection-${encodeURIComponent(c.tag)}"><img src="${c.image}" alt="${c.name}" loading="lazy"><div><h3>${c.name}</h3><p>${c.description}</p></div></a>`).join("")}</div></section>`;
}

function renderProductCustomize(productId) {
  const product=products.find(p=>p.id===productId)||products[0];
  const isAlbum=/Album/.test(product.name);
  const isPolaroid=/Polaroid/.test(product.name);
  const isCalendar=/Calendar/.test(product.name);
  const requiredPhotos=isPolaroid?10:isCalendar?(product.id==="calendar-6"?6:3):isAlbum?Number((product.meta.match(/\d+/)||["1"])[0]):1;
  const uploadHint=isAlbum?`Upload multiple photographs (up to ${requiredPhotos}).`:isPolaroid?`Upload up to ${requiredPhotos} individual photographs.`:isCalendar?`Upload photographs for the ${requiredPhotos} calendar pages.`:"Upload the photograph you want printed.";
  const styles=["Vintage","Cinematic","Royal","Traditional","Cartoon","Watercolor","Couple","Family","Professional","Aesthetic","Background Replacement"];
  return `<section class="page-head"><div class="eyebrow">Product customization</div><h1>Customize ${product.name}</h1><p>${product.meta} · ${rupee(product.price)}</p></section><section class="section"><div class="customizer"><div class="canvas-area" id="productCanvas"><img src="${product.image}" alt="${product.name}" id="productPreview" style="object-fit:cover"><div class="custom-preview-grid" id="customPreviewGrid"></div></div><aside class="custom-panel"><h3>Your personalization</h3><div class="field"><label>Photographs</label><input id="productPhotos" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" multiple ${isAlbum||isPolaroid||isCalendar?"":"max=1"}><p class="product-meta">${uploadHint}</p></div><div class="field"><label>Reference photograph</label><input id="productReference" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"></div><div class="field"><label>Customization style</label><select id="productStyle">${styles.map(style=>`<option>${style}</option>`).join("")}</select></div><div class="field"><label>Personalized message</label><input id="personalMessage" maxlength="180" placeholder="For example: Always together"></div><div class="field"><label>Instructions</label><textarea id="productInstructions" placeholder="Describe names, colours, layout or placement requests"></textarea></div><div class="field"><label>Quantity</label><div class="quantity"><button type="button" id="customQtyMinus">−</button><span id="customQty">1</span><button type="button" id="customQtyPlus">+</button></div></div><button class="customize-save-btn" id="saveCustomization" type="button">SAVE CUSTOMIZATION</button><button class="add-cart-btn" id="addCustomizedCart" type="button" style="width:100%;margin-top:8px">ADD CUSTOMIZED PRODUCT</button></aside></div></section>`;
}

function renderCustomize() {
  const styles=["Vintage Photography","Cinematic Portrait","Royal Portrait","Traditional Photography","Cartoon Illustration","Watercolor Style","Couple Portrait","Family Portrait","Professional Portrait","Aesthetic Photography","Background Replacement","Custom Reference Style"];
  return `<section class="page-head"><div class="eyebrow">AI-assisted creativity</div><h1>Your Photo. Your Imagination. Our Creativity.</h1><p>Upload a photograph and tell us how you want the memory to feel.</p></section><section class="section"><div class="customizer"><div class="canvas-area" id="canvasArea"><div class="upload-empty" id="uploadEmpty"><strong>Begin with a photograph</strong><p>JPG, JPEG, PNG or WebP</p><label class="btn" for="mainUpload">Upload Original Photo</label><input id="mainUpload" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" hidden></div><img id="previewImage" alt="Your photo preview" hidden><div class="canvas-tools" id="canvasTools" hidden><button data-edit="rotate" title="Rotate">↻</button><button data-edit="zoom-in" title="Zoom in">＋</button><button data-edit="zoom-out" title="Zoom out">－</button><button data-edit="reset" title="Reset">↺</button></div></div><aside class="custom-panel"><h3>Customization Studio</h3><div class="style-grid">${styles.map((s,i)=>`<button class="style-option ${i===0?"active":""}">${s}</button>`).join("")}</div><div class="field"><label for="referenceUpload">Reference photograph</label><input id="referenceUpload" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"></div><div class="field"><label>Custom description</label><textarea id="customDescription" placeholder="Recreate my photograph using this reference style. Maintain facial identity and natural appearance."></textarea></div><div class="field"><label>Background preference</label><input id="backgroundPreference" placeholder="Natural, studio, outdoor..."></div><div class="field"><label>Colour preference</label><input id="colourPreference" placeholder="Warm, monochrome, bright..."></div><div class="field"><label>Specific modifications</label><textarea id="modifications" placeholder="Tell us what you would like changed"></textarea></div><div class="range-row field"><label>Brightness</label><input id="brightness" type="range" min="50" max="150" value="100"></div><div class="range-row field"><label>Contrast</label><input id="contrast" type="range" min="50" max="150" value="100"></div><button class="btn" id="submitCustom" style="width:100%">Submit for Custom Design</button></aside></div></section>`;
}

function renderCombos() {
  return `<section class="page-head"><div class="eyebrow">Exclusive collections</div><h1>Memory Combo Collections</h1><p>Thoughtfully paired keepsakes for every relationship.</p></section><section class="section"><div class="section-head"><div><div class="eyebrow">Your story, your way</div><h2>Ready-Made & Custom</h2></div><a class="text-link" href="#build-combo">Build your own combo</a></div><div class="combo-grid">${combo.map(comboCard).join("")}</div></section>`;
}

function renderBuilder() {
  const builderProducts=[
    {id:"builder-frame8",name:"12 × 8 Frame",price:399,image:img.frame},
    {id:"builder-frame18",name:"12 × 18 Frame",price:599,image:img.frame},
    {id:"builder-calendar3",name:"3-Page Calendar",price:349,image:img.calendar},
    {id:"builder-calendar6",name:"6-Page Calendar",price:649,image:img.calendar},
    {id:"builder-polaroid",name:"10 Polaroid Photos",price:99,image:img.polaroid},
    {id:"builder-a4",name:"A4 Premium Album",price:2199,image:img.album},
    {id:"builder-a3",name:"A3 Premium Album",price:2799,image:img.album},
    {id:"builder-signature",name:"Signature Album",price:3299,image:img.album},
    {id:"builder-journey",name:"Journey Book",price:null,image:img.combo}
  ];
  if (!builder.items) builder.items=[];
  return `<section class="page-head"><div class="eyebrow">Made by you</div><h1>Build Your Own Combo</h1><p>Select your products and create a live memory package.</p></section><section class="section"><div class="combo-builder"><div class="builder-products">${builderProducts.map(p=>{const selected=builder.items?.find(x=>x.id===p.id); return `<article class="builder-item"><img src="${p.image}" alt="${p.name}"><h4>${p.name}</h4><p>${p.price?rupee(p.price):"Contact for Price"}</p><div class="quantity"><button data-builder-minus="${p.id}">−</button><span data-builder-qty="${p.id}">${selected?.qty||0}</span><button data-builder-plus="${p.id}" data-price="${p.price||0}" data-name="${p.name}">+</button></div></article>`}).join("")}</div><aside class="order-summary" id="builderSummary"></aside></div></section>`;
}

function updateBuilderSummary() {
  const box=document.getElementById("builderSummary");
  if(!box)return;
  const items=builder.items||[];
  const subtotal=items.reduce((sum,x)=>sum+(x.price||0)*x.qty,0);
  box.innerHTML=`<h3>Your Combo</h3>${items.length?items.map(x=>`<div class="summary-row"><span>${x.qty} × ${x.name}</span><span>${x.price?rupee(x.price*x.qty):"Enquiry"}</span></div>`).join(""):`<p style="font-size:12px">No items selected yet.</p>`}<div class="summary-total"><span>Subtotal</span><span>${rupee(subtotal)}</span></div><button class="btn" id="saveBuilder" style="width:100%">Save Combo</button><button class="btn btn-outline" id="addBuilderCart" style="width:100%;margin-top:8px;border-color:var(--green);color:var(--green)">Add to Cart</button>`;
}

function renderCampus() {
  return `<section class="campus-hero"><div class="campus-copy"><div class="eyebrow">CAMPUS MEMORY WEEK 2026</div><h1>Every Moment.<br>Every Friendship.<br><em>Every Memory.</em></h1><p>Celebrate your campus relationships and preserve your unforgettable college memories.</p><div class="hero-actions"><a class="add-cart-btn campus-cta-primary" href="#collections">EXPLORE CAMPUS COLLECTIONS</a><a class="add-cart-btn campus-cta-secondary" href="#customize">CREATE YOUR CAMPUS ALBUM</a></div></div><div class="campus-collage" aria-label="Indian campus memories collage"><div class="campus-photo polaroid-a"><img src="${img.campus}" alt="Indian campus celebration"></div><div class="campus-photo polaroid-b"><img src="${img.friends}" alt="Indian college friendship"></div><div class="campus-photo polaroid-c"><img src="${img.teacher}" alt="Faculty and student photography"></div><div class="campus-photo polaroid-d"><img src="${img.legacy}" alt="Department group photography"></div><div class="campus-photo polaroid-e"><img src="${img.travel}" alt="College tour photography"></div></div></section><section class="section"><div class="section-head"><div><div class="eyebrow">For your campus community</div><h2>Campaign Collections</h2></div></div><div class="campus-grid">${["Wall Calendars","Photo Frames","Photo Books","Premium Albums","Friends","Teachers & Mentors","Department Memories","Campus Events","College Tours","Faculty & Legacy"].map((x,i)=>`<a class="campus-card" href="#shop"><img src="${[img.calendar,img.frame,img.album,img.signature,img.friends,img.teacher,img.legacy,img.campus,img.travel,img.legacy][i]}" alt="${x}" loading="lazy" onerror="this.onerror=null;this.src='/assets/products/campus.jpg'"><div><h3>${x}</h3><span>Explore collection →</span></div></a>`).join("")}</div></section><section class="section" style="background:var(--cream);max-width:none"><div style="max-width:1320px;margin:auto"><div class="section-head"><div><div class="eyebrow">How it works</div><h2>From Moment to Memory</h2></div></div><div class="category-grid" style="grid-template-columns:repeat(5,1fr)">${[["01","Consultation","Relationship-based product recommendation"],["02","Order","Choose your collection"],["03","Edit & Design","Professional editing and album design"],["04","Production","High-quality printing with care"],["05","Delivery","Within 24–72 hours, subject to order confirmation"]].map(x=>`<div style="background:#fff;padding:24px;border:1px solid var(--border)"><div style="color:var(--gold);font-family:'Cormorant Garamond';font-size:30px">${x[0]}</div><h3 style="font-family:'Cormorant Garamond';color:var(--green);font-size:24px">${x[1]}</h3><p style="font-size:12px">${x[2]}</p></div>`).join("")}</div></div></section><section class="section"><div class="contact-layout"><div><div class="eyebrow">Bulk orders</div><h2 style="font-family:'Cormorant Garamond';font-size:46px;color:var(--green)">Plan a Campus Memory Event</h2><p>Individual student orders, group orders, department orders, faculty orders and campus event orders.</p></div><form id="campusForm" class="custom-panel">${contactFields(false)}<button class="btn" style="width:100%">Submit Campaign Enquiry</button></form></div></section><section class="section" style="padding-top:0"><div class="campaign-banner" style="margin:0;min-height:300px"><div class="campaign-banner-inner"><div class="eyebrow">MBA Department Collaboration</div><h2>Gain Real-World Exposure in</h2><p>Marketing · Customer Engagement · Sales & Event Management · Branding & Communication · Entrepreneurship</p></div></div></section>`;
}

function contactFields(campaign=false) {
  return `<div class="field"><label>Full Name</label><input name="name" required></div><div class="field"><label>Email</label><input name="email" type="email" required></div><div class="field"><label>Phone Number</label><input name="phone" type="tel" required></div><div class="field"><label>${campaign?"Order Type":"Subject"}</label><select name="type">${campaign?["Individual student","Group","Department","Faculty","Campus event"].map(x=>`<option>${x}</option>`).join(""):'<option>Product enquiry</option><option>Custom design</option><option>Bulk order</option><option>Support</option>'}</select></div><div class="field"><label>Message</label><textarea name="message" required></textarea></div>`;
}

function renderAbout() {
  const showcase=[
    ["A4 Premium Album","/assets/products/album-a4.jpg","Thoughtfully arranged family stories"],
    ["A3 Premium Album","/assets/products/album-a3.jpg","Room for life's biggest celebrations"],
    ["Signature Album","/assets/products/signature.jpg","A keepsake made to treasure"],
    ["Photo Frames","/assets/products/frame8.jpg","Your favourite moments, close at hand"],
    ["Wall Calendars","/assets/products/calendar6.jpg","A new memory in every month"],
    ["Polaroid Collections","/assets/products/polaroids.jpg","Little prints, lasting feelings"]
  ];
  const craft=[
    ["Own Manufacturing","/assets/products/album-a4.jpg","Made with care from design through finish."],
    ["Premium Printing","/assets/products/album-a3.jpg","Beautiful colour and detail for every story."],
    ["Quality-Focused Production","/assets/products/frame18.jpg","Thoughtful finishing for keepsakes made to last."],
    ["Personalized Designs","/assets/products/signature.jpg","Personal details that make each piece yours."],
    ["Affordable Pricing","/assets/products/polaroids.jpg","Meaningful memories, made more accessible."]
  ];
  const quotes=["Some moments last seconds. The memories last forever.","Every picture holds a thousand feelings.","The best memories are made together.","Turn your favourite moments into something timeless."];
  return `<div class="about-page">
    <section class="about-intro">
      <div class="about-photo-stage">
        <img class="about-main-photo" src="/assets/products/family.jpg" alt="Family sharing a meaningful moment">
        <figure class="about-polaroid about-polaroid-one"><img src="/assets/products/dad.jpg" alt="A cherished parent and child moment"><figcaption>Always by your side</figcaption></figure>
        <figure class="about-polaroid about-polaroid-two"><img src="/assets/products/friends.jpg" alt="Friends celebrating together"><figcaption>Our favourite people</figcaption></figure>
        <figure class="about-polaroid about-polaroid-three"><img src="/assets/products/mom.jpg" alt="A loving family memory"><figcaption>Love, kept close</figcaption></figure>
      </div>
      <div class="about-copy">
        <div class="about-eyebrow">ABOUT MINDFUL MEMORIES</div>
        <h1>Every Picture Holds a Beautiful Memory.</h1>
        <div class="about-paragraphs">
          <p>At Mindful Memories, we believe every photograph tells a story worth remembering.</p>
          <p>From premium photo albums and beautiful frames to personalized calendars and Polaroids, we turn your favourite moments into memories you can hold forever.</p>
          <p>With our own manufacturing, we bring creativity, quality and affordability together to make every memory special.</p>
          <p>Your memories are precious. Let us make them last forever.</p>
        </div>
        <p class="about-tagline">Mindful Memories – Creating Smiles. Preserving Relationships.</p>
        <a class="btn" href="#collections">Explore Our Collections</a>
      </div>
    </section>
    <section class="about-showcase about-reveal">
      <div class="about-section-heading"><span>MADE FOR YOUR MOST MEANINGFUL MOMENTS</span><h2>Memories, beautifully made tangible.</h2></div>
      <div class="about-carousel-controls"><button type="button" data-about-scroll="-1" aria-label="Scroll products left">←</button><button type="button" data-about-scroll="1" aria-label="Scroll products right">→</button></div>
      <div class="about-product-track" id="aboutProductTrack">${showcase.map(([name,image,copy])=>`<article class="about-product-card"><div class="about-product-image"><img src="${image}" alt="${name}" loading="lazy"></div><div class="about-product-copy"><h3>${name}</h3><p>${copy}</p></div></article>`).join("")}</div>
    </section>
    <section class="about-manufacturing about-reveal">
      <div class="about-manufacturing-heading"><span>MADE WITH CARE</span><h2>WE CREATE. WE PRINT. WE PRESERVE.</h2><p>Every memory product is thoughtfully crafted through our own manufacturing process, bringing quality, creativity and personalization together.</p></div>
      <div class="about-craft-grid">${craft.map(([title,image,copy])=>`<article class="about-craft-card"><img src="${image}" alt="${title} — finished product example" loading="lazy"><div><h3>${title}</h3><p>${copy}</p></div></article>`).join("")}</div>
      <p class="about-image-note">Product photographs show finished collection examples; they are not factory or production-floor photography.</p>
    </section>
    <section class="about-quote-section about-reveal"><span class="about-quote-mark">“</span><blockquote id="aboutQuote">${quotes[0]}</blockquote><span class="about-quote-rule"></span></section>
  </div>`;
}

let aboutQuoteTimer;
let aboutObserver;
function startAboutEffects() {
  clearInterval(aboutQuoteTimer);
  aboutObserver?.disconnect();
  const revealItems=document.querySelectorAll(".about-reveal,.about-product-card,.about-craft-card");
  if("IntersectionObserver" in window){
    aboutObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("about-is-visible");
          aboutObserver.unobserve(entry.target);
        }
      });
    },{threshold:.12});
    revealItems.forEach(item=>aboutObserver.observe(item));
  }else{
    revealItems.forEach(item=>item.classList.add("about-is-visible"));
  }
  const quotes=[
    "Some moments last seconds. The memories last forever.",
    "Every picture holds a thousand feelings.",
    "The best memories are made together.",
    "Turn your favourite moments into something timeless."
  ];
  let quoteIndex=0;
  const quote=document.getElementById("aboutQuote");
  aboutQuoteTimer=setInterval(()=>{
    if(!quote?.isConnected){clearInterval(aboutQuoteTimer);return;}
    quote.classList.add("about-quote-hidden");
    setTimeout(()=>{
      if(!quote.isConnected)return;
      quoteIndex=(quoteIndex+1)%quotes.length;
      quote.textContent=quotes[quoteIndex];
      quote.classList.remove("about-quote-hidden");
    },450);
  },3000);
  document.querySelectorAll("[data-about-scroll]").forEach(button=>button.addEventListener("click",()=>{
    const track=document.getElementById("aboutProductTrack");
    if(track)track.scrollBy({left:Number(button.dataset.aboutScroll)*Math.min(track.clientWidth*.8,360),behavior:"smooth"});
  }));
}

function renderContact() {
  return `<section class="page-head"><div class="eyebrow">Start a conversation</div><h1>Contact Us</h1><p>Tell us about the memory you would like to create.</p></section><section class="section"><div class="contact-layout"><div class="contact-card"><h2>Let’s make it memorable.</h2><p>Product enquiries<br>Custom photo recreation<br>Campus and bulk orders<br>Order support</p><a class="btn btn-gold" href="#tracking">Track an Order</a></div><form id="contactForm" class="custom-panel">${contactFields()}<button class="btn" style="width:100%">Send Enquiry</button></form></div></section>`;
}

function renderCart() {
  if (!cart.length) return `<section class="page-head"><div class="eyebrow">Your bag</div><h1>Your Cart</h1></section><section class="section"><div class="empty-state"><h2 style="font-family:'Cormorant Garamond';font-size:38px;color:var(--green)">Your cart is waiting for a memory</h2><a class="btn" href="#shop">Explore Products</a></div></section>`;
  const subtotal=cart.reduce((sum,x)=>sum+(x.price||0)*(x.qty||1),0);
  return `<section class="page-head"><div class="eyebrow">Your bag</div><h1>Shopping Cart</h1></section><section class="section"><div class="cart-layout"><div>${cart.map((item,i)=>`<article class="cart-item"><img src="${item.image||img.album}" alt="${item.name}"><div><h3>${item.name}</h3><div class="product-meta">${item.meta||"Customized memory product"}</div><div class="quantity" style="margin-top:10px"><button data-cart-minus="${i}">−</button><span>${item.qty||1}</span><button data-cart-plus="${i}">+</button></div><button class="remove-btn" data-cart-remove="${i}">Remove</button></div><strong>${item.price?rupee(item.price*(item.qty||1)):"Enquiry"}</strong></article>`).join("")}</div><aside class="order-summary"><h3>Order Summary</h3><div class="summary-row"><span>Subtotal</span><span>${rupee(subtotal)}</span></div><div class="summary-row"><span>Delivery</span><span>Calculated at checkout</span></div><div class="summary-total"><span>Total</span><span>${rupee(subtotal)}</span></div><a class="btn" href="#checkout" style="width:100%">Proceed to Checkout</a></aside></div></section>`;
}

function renderCheckout() {
  const subtotal=cart.reduce((sum,x)=>sum+(x.price||0)*(x.qty||1),0);
  return `<section class="page-head"><div class="eyebrow">Secure checkout</div><h1>Delivery & Payment</h1></section><section class="section"><div class="checkout-layout"><form id="checkoutForm" class="checkout-form"><div class="field wide"><label>Full Name</label><input name="name" required></div><div class="field"><label>Email</label><input name="email" type="email" required></div><div class="field"><label>Phone Number</label><input name="phone" type="tel" required></div><div class="field wide"><label>Delivery Address</label><textarea name="address" required></textarea></div><div class="field"><label>City</label><input name="city" required></div><div class="field"><label>State</label><input name="state" required></div><div class="field"><label>PIN Code</label><input name="pin" pattern="[0-9]{6}" title="Enter a 6-digit PIN code" required></div><div class="field"><label>Special Instructions</label><input name="instructions"></div><div class="field wide"><label>Payment Method</label><div class="payment-options"><label><input type="radio" name="payment" value="UPI" checked> UPI</label><label><input type="radio" name="payment" value="Card"> Card</label><label><input type="radio" name="payment" value="COD"> Cash on Delivery</label></div></div><button class="btn wide" style="grid-column:1/-1" ${cart.length?"":"disabled"}>Place Order</button></form><aside class="order-summary"><h3>Order Summary</h3><div class="summary-row"><span>Items</span><span>${cart.reduce((s,x)=>s+(x.qty||1),0)}</span></div><div class="summary-total"><span>Total</span><span>${rupee(subtotal)}</span></div><p style="font-size:11px;line-height:1.7">Delivery: within 24–72 hours, subject to order confirmation and operational availability.</p></aside></div></section>`;
}

const demoOrder={
  id:"MM202612001",
  tracking_id:"MMTRK202612001",
  customer_name:"Demo Customer",
  product_name:"A4 Premium Album",
  product_id:"a4-100",
  product_meta:"100 Photos",
  quantity:1,
  amount:2399,
  created_at:"2026-12-01T00:00:00.000Z",
  payment_status:"Paid",
  status:"Shipped",
  estimated_delivery:"2026-12-05",
  is_demo:true
};
const orderStages=["Order Placed","Order Confirmed","Photos Received","Designing & Editing","Manufacturing","Quality Check","Shipped","Out for Delivery","Delivered"];

function escapeHTML(value) {
  return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function orderItems(order) {
  if(Array.isArray(order.items))return order.items;
  try { return JSON.parse(order.items||"[]"); }
  catch { return []; }
}
function displayDate(value) {
  if(!value)return "Not available";
  const date=new Date(value);
  return Number.isNaN(date.getTime())?escapeHTML(value):date.toLocaleDateString("en-GB",{day:"2-digit",month:"2-digit",year:"numeric"});
}
function getOrderSummary(order) {
  if(order.is_demo)return [{id:demoOrder.product_id,name:demoOrder.product_name,meta:demoOrder.product_meta,qty:demoOrder.quantity,price:demoOrder.amount,customization:null}];
  return orderItems(order);
}
function renderOrderCard(order,index) {
  const items=getOrderSummary(order);
  const first=items[0]||{};
  const product=products.find(item=>item.id===first.id);
  const productImage=order.is_demo?"/assets/products/album-a4.jpg":(product?.image||img.album);
  const productName=first.name||"Memory product";
  const specifications=first.meta||first.customization?.meta||"Personalized photo product";
  const quantity=first.qty||1;
  const paymentStatus=order.payment_status||"Pending";
  const orderStatus=order.status||"Order Placed";
  const detailsId=`order-details-${index}`;
  const itemDetails=items.map(item=>{
    const customization=item.customization;
    const photoNames=Array.isArray(customization?.photoNames)?customization.photoNames:[];
    return `<div class="order-detail-product"><strong>${escapeHTML(item.name||"Memory product")}</strong><span>${escapeHTML(item.meta||"")} · Qty ${Number(item.qty)||1} · ${rupee(Number(item.price)||0)}</span>
      ${customization?`<p>Style: ${escapeHTML(customization.style||"Not selected")}</p>${customization.message?`<p>Personal message: ${escapeHTML(customization.message)}</p>`:""}${customization.instructions?`<p>Instructions: ${escapeHTML(customization.instructions)}</p>`:""}<p>Uploaded photographs: ${Number(customization.photos)||photoNames.length}${photoNames.length?` — ${photoNames.map(escapeHTML).join(", ")}`:""}</p>`:""}
    </div>`;
  }).join("");
  return `<article class="order-history-card ${order.is_demo?"is-demo-order":""}">
    <div class="order-card-top"><div><span class="order-id">${escapeHTML(order.id)}</span>${order.is_demo?'<span class="demo-order-badge">DEMO SAMPLE · NOT A PURCHASE</span>':""}</div><span class="order-status-badge">${escapeHTML(orderStatus)}</span></div>
    <div class="order-card-main"><img src="${productImage}" alt="${escapeHTML(productName)}"><div class="order-card-product"><h3>${escapeHTML(productName)}</h3><p>${escapeHTML(specifications)}</p><span>Quantity: ${quantity}</span></div><strong class="order-amount">${rupee(Number(order.amount)||0)}</strong></div>
    <div class="order-card-meta"><span><small>ORDER DATE</small>${displayDate(order.created_at)}</span><span><small>PAYMENT</small>${escapeHTML(paymentStatus)}</span><span><small>TRACKING ID</small>${escapeHTML(order.tracking_id||"Pending")}</span><span><small>EST. DELIVERY</small>${displayDate(order.estimated_delivery)}</span></div>
    <div class="order-card-actions"><button class="btn btn-outline order-details-toggle" data-order-details="${detailsId}" aria-expanded="false">View Details</button>${order.tracking_id?`<a class="text-link" href="#tracking">Track Order</a>`:""}</div>
    <div class="order-details-panel" id="${detailsId}" hidden>${itemDetails||"<p>Order details unavailable.</p>"}</div>
  </article>`;
}
function timelineIndex(status) {
  const value=String(status||"").toLowerCase();
  if(value==="delivered")return 8;
  if(value==="out for delivery")return 7;
  if(value==="shipped"||value==="dispatched")return 6;
  if(value==="printing & production"||value==="manufacturing")return 4;
  if(value==="awaiting customer approval"||value==="customization in progress"||value==="designing & editing")return 3;
  if(value==="order confirmed")return 1;
  return 0;
}
function renderOrderTimeline(order) {
  const current=order.is_demo?6:timelineIndex(order.status);
  const items=getOrderSummary(order);
  return `<div class="tracking-order-summary ${order.is_demo?"is-demo-order":""}">
    ${order.is_demo?'<span class="demo-order-badge">DEMO SAMPLE · NOT A REAL ORDER</span>':""}
    <h2>${order.is_demo?"Sample order":"Order"} ${escapeHTML(order.id)}</h2>
    <p>${escapeHTML(items.map(item=>`${item.name||"Memory product"}${item.meta?` — ${item.meta}`:""} × ${item.qty||1}`).join(", "))}</p>
    <p>Tracking ID: <strong>${escapeHTML(order.tracking_id||demoOrder.tracking_id)}</strong> · Estimated delivery: <strong>${displayDate(order.estimated_delivery)}</strong></p>
    <div class="order-timeline">${orderStages.map((stage,index)=>`<div class="order-timeline-stage ${index<current?"is-complete":index===current?"is-current":"is-pending"}"><span class="stage-marker">${index<current?"✓":index===current?"●":index+1}</span><strong>${stage}</strong><small>${index<current?"Completed":index===current?"Current status":"Pending"}</small></div>`).join("")}</div>
  </div>`;
}

function renderTracking() {
  return `<section class="page-head"><div class="eyebrow">Order management</div><h1>Track Your Memory</h1><p>Enter your tracking ID to see the latest order progress.</p></section><section class="tracking-box"><form class="tracking-form" id="trackingForm"><input name="trackingId" required placeholder="Tracking ID (e.g. MMTRK202612001)" aria-label="Tracking ID"><button class="btn">Track Order</button></form><p class="demo-hint">Demo tracking ID: <strong>MMTRK202612001</strong> <span>— sample order only</span></p><div id="trackingResult"></div></section>`;
}

function phoneVerificationForm() {
  return `<form class="phone-otp-form" data-phone-otp-form>
    <div class="field"><label>Registered mobile number</label><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Enter your registered number" required></div>
    <button class="btn btn-outline phone-send-otp" type="button" data-phone-send>Send OTP</button>
    <div class="phone-otp-entry" data-phone-otp-entry hidden><div class="field"><label>Verification OTP</label><input name="otp" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" placeholder="6-digit code"></div><button class="btn" type="submit">Verify OTP</button></div>
    <p class="phone-otp-status" data-phone-status role="status"></p>
  </form>`;
}

function renderAccount() {
  return `<section class="page-head"><div class="eyebrow">Customer account</div><h1>My Memories</h1></section><section class="section"><div class="account-grid"><aside class="account-menu"><button data-account-tab="Profile">Profile</button><button data-account-tab="Addresses">Saved Addresses</button><button data-account-tab="Orders">My Orders</button><button data-account-tab="Wishlist">Wishlist</button><button data-account-tab="Customizations">Saved Customizations</button></aside><div class="account-content" id="accountContent"><h2 style="font-family:'Cormorant Garamond';font-size:36px;color:var(--green)">Welcome to MINDFUL MEMORIES</h2><p>Your account workspace keeps addresses, orders and saved memories together.</p><a class="btn" href="/login">Login / Register</a></div></div></section>`;
}

function renderAdmin() {
  return `<section class="section"><div class="admin-layout"><aside class="admin-sidebar"><h3>MINDFUL MEMORIES</h3><button>Overview</button><button>Products & Prices</button><button>Orders</button><button>Customizations</button><button>Campaigns</button><button>Customers</button></aside><div class="admin-main"><div class="section-head"><div><div class="eyebrow">Protected workspace</div><h2>Admin Dashboard</h2></div></div><div class="stats"><div class="stat"><strong>—</strong>Orders</div><div class="stat"><strong>—</strong>Revenue</div><div class="stat"><strong>—</strong>Products</div><div class="stat"><strong>—</strong>Pending approvals</div></div><table class="table"><thead><tr><th>Area</th><th>Status</th><th>Action</th></tr></thead><tbody><tr><td>Catalogue prices</td><td>Published</td><td>Review</td></tr><tr><td>Payment gateway</td><td>Requires configuration</td><td>Configure</td></tr><tr><td>Photo storage</td><td>Requires secure backend</td><td>Configure</td></tr><tr><td>Customer account authentication</td><td>Requires secure backend</td><td>Configure</td></tr></tbody></table></div></div></section>`;
}

function simpleText(title,body) {
  return `<section class="page-head"><div class="eyebrow">MINDFUL MEMORIES</div><h1>${title}</h1></section><section class="section" style="max-width:850px"><p style="line-height:2">${body}</p></section>`;
}

function renderCustomerLogin() {
  return `<section class="auth-page"><div class="auth-card"><div class="brand" style="justify-content:center;margin-bottom:24px"><span class="brand-mark">M</span><span><strong>MINDFUL</strong><small>MEMORIES</small></span></div><div id="loginStep"><div class="eyebrow">Customer account</div><h1>Welcome back</h1><p>Enter your email to receive a secure verification code.</p><form id="customerLoginRequest"><div class="field"><label>Email Address</label><input type="email" name="email" autocomplete="email" required></div><button class="btn" style="width:100%">SEND VERIFICATION CODE</button></form></div></div></section>`;
}

function renderAdminLogin() {
  return `<section class="auth-page"><div class="auth-card"><div class="brand" style="justify-content:center;margin-bottom:24px"><span class="brand-mark">M</span><span><strong>MINDFUL</strong><small>MEMORIES</small></span></div><div class="eyebrow">Protected workspace</div><h1>Admin Login</h1><p>Authorized personnel only.</p><form id="adminLoginForm"><div class="field"><label>Email Address</label><input type="email" name="email" autocomplete="username" required></div><div class="field"><label>Password</label><input type="password" name="password" autocomplete="current-password" required></div><button class="btn" style="width:100%">LOGIN</button></form></div></section>`;
}

function renderOffers() {
  return `<section class="page-head"><div class="eyebrow">Thoughtful extras</div><h1>Album Offers</h1><p>Complimentary benefits with our album collections. Catalogue prices remain unchanged.</p></section><section class="section"><div id="offersGrid" class="album-offers-grid"><div class="empty-state"><p>Loading available offers...</p></div></div></section>`;
}

function route() {
  let raw=location.hash.replace("#","")||"home";
  if(location.pathname==="/login") raw="login";
  if(location.pathname==="/admin/login") raw="admin-login";
  if(location.pathname==="/admin") raw="admin";
  if(location.pathname==="/offers") raw="offers";
  const productCustomizeMatch=raw.match(/^customize-product-(.+)$/);
  if(raw==="admin"){
    fetch("/api/auth/me").then(r=>{
      if(!r.ok)return location.replace("/admin/login");
      return r.json();
    }).then(me=>{
      if(me&&me.role!=="ADMIN")location.replace("/admin/login");
    }).catch(()=>location.replace("/admin/login"));
  }
  const app=document.getElementById("app");
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===raw));
  let html="";
  if(raw==="home")html=renderHome();
  else if(raw==="shop"||raw.startsWith("shop-"))html=renderShop();
  else if(raw==="collections"||raw.startsWith("collection"))html=renderCollections();
  else if(raw==="customize")html=renderCustomize();
  else if(productCustomizeMatch)html=renderProductCustomize(decodeURIComponent(productCustomizeMatch[1]));
  else if(raw==="combos")html=renderCombos();
  else if(raw==="build-combo")html=renderBuilder();
  else if(raw==="campus")html=renderCampus();
  else if(raw==="about")html=renderAbout();
  else if(raw==="contact")html=renderContact();
  else if(raw==="cart")html=renderCart();
  else if(raw==="checkout")html=renderCheckout();
  else if(raw==="tracking")html=renderTracking();
  else if(raw==="account")html=renderAccount();
  else if(raw==="admin")html=renderAdmin();
  else if(raw==="login")html=renderCustomerLogin();
  else if(raw==="admin-login")html=renderAdminLogin();
  else if(raw==="offers")html=renderOffers();
  else if(raw==="privacy")html=simpleText("Privacy Policy","Customer photographs are private and should be stored only in secure, access-controlled storage. A production implementation should define photo retention and deletion periods, obtain consent for testimonial or gallery use, and provide customers with a photo-deletion request process.");
  else if(raw==="shipping")html=simpleText("Shipping Policy","Customized and standard orders are delivered within 24–72 hours subject to order confirmation and operational availability. Final estimates and applicable delivery conditions are shown during checkout.");
  else html=simpleText("Page Not Found","The page you requested could not be found.");
  app.innerHTML=html;
  window.scrollTo({top:0,behavior:"instant"});
  updateCartCount();
  bindRouteEvents();
  if(raw==="home")startQuestions();
  if(raw==="build-combo")updateBuilderSummary();
  if(raw==="offers")loadOffersSection();
  if(raw==="about")startAboutEffects();
}

async function loadOffersSection() {
  const grid=document.getElementById("offersGrid");
  if(!grid)return;
  try {
    const response=await fetch("/api/offers");
    if(!response.ok)throw new Error("Unable to load album offers");
    const offers=await response.json();
    if(!offers.length){
      grid.innerHTML=`<div class="empty-state"><p>No approved album offers are currently available.</p></div>`;
      return;
    }
    grid.innerHTML=offers.map(offer=>{
      let benefits=[];
      try { benefits=JSON.parse(offer.benefits||"[]"); }
      catch { benefits=[]; }
      return `<article class="album-offer-card">
        <div class="album-offer-image"><img src="${offer.image}" alt="${offer.product_name}" loading="lazy" onerror="this.onerror=null;this.src='/assets/products/album-a4.jpg'"><span class="album-offer-badge">${offer.badge}</span></div>
        <div class="album-offer-content"><div class="eyebrow">${offer.name}</div><h2>${offer.product_name}</h2><p class="album-offer-spec">${offer.product_meta}</p>
          <div class="album-offer-price"><strong>${rupee(offer.catalogue_price)}</strong><span>Catalogue price</span></div>
          <ul>${benefits.map(benefit=>`<li>${benefit}</li>`).join("")}</ul>
          <div class="album-offer-actions">
            <button class="album-offer-add" type="button" data-offer-add="${offer.product_id}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.2" fill="currentColor"/><circle cx="18" cy="20" r="1.2" fill="currentColor"/></svg> ADD TO CART</button>
            <a class="album-offer-cta" href="#shop">Explore Collection <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </article>`;
    }).join("");
    grid.querySelectorAll("[data-offer-add]").forEach(button=>button.addEventListener("click",()=>{
      const product=products.find(item=>item.id===button.dataset.offerAdd);
      if(product)addToCart(product);
    }));
  } catch(error) {
    grid.innerHTML=`<div class="empty-state"><p>${error.message}</p></div>`;
  }
}

let questionTimer;
async function bindPhoneVerification(container,onVerified) {
  const form=container.querySelector("[data-phone-otp-form]");
  if(!form)return;
  const status=form.querySelector("[data-phone-status]");
  const otpEntry=form.querySelector("[data-phone-otp-entry]");
  let sent=false;
  form.querySelector("[data-phone-send]").addEventListener("click",async()=>{
    status.textContent="";
    const phone=new FormData(form).get("phone");
    try {
      const response=await fetch("/api/account/phone-otp/request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({phone})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Unable to send OTP");
      sent=true;
      otpEntry.hidden=false;
      status.innerHTML=data.demoMode
        ?`<span class="demo-otp-label">Development test OTP (not sent by SMS): <strong>${escapeHTML(data.testOtp)}</strong></span>`
        :"OTP sent to your registered mobile number.";
    } catch(error) {
      status.textContent=error.message;
    }
  });
  form.addEventListener("submit",async event=>{
    event.preventDefault();
    if(!sent){status.textContent="Request an OTP first.";return;}
    const otp=form.querySelector('[name="otp"]').value.trim();
    try {
      const response=await fetch("/api/account/phone-otp/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({otp})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Unable to verify OTP");
      status.textContent="Mobile number verified.";
      await onVerified();
    } catch(error) {
      status.textContent=error.message;
    }
  });
}

function bindOrderDetails(container) {
  container.querySelectorAll("[data-order-details]").forEach(button=>button.addEventListener("click",()=>{
    const details=document.getElementById(button.dataset.orderDetails);
    if(!details)return;
    const expanded=button.getAttribute("aria-expanded")==="true";
    button.setAttribute("aria-expanded",String(!expanded));
    button.textContent=expanded?"View Details":"Hide Details";
    details.hidden=expanded;
  }));
}

async function loadMyOrdersTab(content) {
  content.innerHTML=`<h2 class="account-section-title">My Orders</h2><p class="account-section-intro">Your purchases and delivery updates in one place.</p><div class="order-history-list">${renderOrderCard(demoOrder,"sample")}</div><div class="phone-verify-prompt" id="myOrdersVerification"><p>Sign in and verify your registered mobile number to view your private order history.</p><a class="btn" href="/login">Customer Login</a></div>`;
  bindOrderDetails(content);
  const me=await fetch("/api/auth/me").then(response=>response.ok?response.json():null).catch(()=>null);
  if(!me||me.role!=="CUSTOMER")return;
  const verification=document.getElementById("myOrdersVerification");
  if(!verification)return;
  verification.innerHTML=`<h3>Verify your mobile number</h3><p>We’ll send an OTP to your registered number before displaying your orders.</p>${phoneVerificationForm()}`;
  bindPhoneVerification(verification,async()=>{
    const response=await fetch("/api/orders/my");
    const result=await response.json();
    if(!response.ok)throw new Error(result.error||"Unable to load your orders");
    const existing=content.querySelector(".order-history-list");
    if(existing)existing.innerHTML=[renderOrderCard(demoOrder,"sample"),...result.map((order,index)=>renderOrderCard(order,index))].join("");
    verification.innerHTML=`<p class="verified-message">✓ Mobile verified. Your private order history is unlocked for 15 minutes.</p>`;
    bindOrderDetails(content);
  });
}

function startQuestions() {
  clearInterval(questionTimer);
  const questions=["What's your favourite memory?","Which moment deserves to be remembered forever?","What if your imagination became a photograph?","Ready to turn your memories into something beautiful?","Who deserves a special memory today?"];
  let i=0;
  questionTimer=setInterval(()=>{const el=document.getElementById("heroQuestion");if(el){i=(i+1)%questions.length;el.style.opacity=0;setTimeout(()=>{el.textContent=questions[i];el.style.opacity=1},220)}},3300);
}

function bindRouteEvents() {
  document.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(products.find(p=>p.id===btn.dataset.add))));
  document.querySelectorAll("[data-customize]").forEach(btn=>btn.addEventListener("click",()=>{location.hash=`customize-product-${encodeURIComponent(btn.dataset.customize)}`}));
  document.querySelectorAll("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{document.getElementById("app").innerHTML=renderShop(btn.dataset.filter);bindRouteEvents()}));
  document.querySelectorAll("[data-wishlist]").forEach(btn=>btn.addEventListener("click",()=>toast("Saved to wishlist")));
  document.querySelectorAll("[data-combo]").forEach(btn=>btn.addEventListener("click",()=>{const c=combo.find(x=>x.name===btn.dataset.combo);if(c?.price)addToCart({id:`combo-${c.name}`,name:c.name,price:c.price,meta:c.items.join(", "),image:c.image});else toast("Enquiry submitted for this Journey Book combo")}));

  document.querySelectorAll("[data-builder-plus]").forEach(btn=>btn.addEventListener("click",()=>{builder.items=builder.items||[];const item=builder.items.find(x=>x.id===btn.dataset.builderPlus);if(item)item.qty++;else builder.items.push({id:btn.dataset.builderPlus,name:btn.dataset.name,price:Number(btn.dataset.price)||null,qty:1});localStorage.setItem("mm-builder",JSON.stringify(builder));document.querySelector(`[data-builder-qty="${btn.dataset.builderPlus}"]`).textContent=builder.items.find(x=>x.id===btn.dataset.builderPlus).qty;updateBuilderSummary()}));
  document.querySelectorAll("[data-builder-minus]").forEach(btn=>btn.addEventListener("click",()=>{const item=builder.items?.find(x=>x.id===btn.dataset.builderMinus);if(item){item.qty--;if(item.qty<=0)builder.items=builder.items.filter(x=>x!==item);localStorage.setItem("mm-builder",JSON.stringify(builder));const qtyEl=document.querySelector(`[data-builder-qty="${btn.dataset.builderMinus}"]`);if(qtyEl)qtyEl.textContent=item.qty>0?item.qty:0;updateBuilderSummary()}}));
  const saveBuilder=document.getElementById("saveBuilder");
  if(saveBuilder)saveBuilder.addEventListener("click",()=>toast("Combo saved"));
  const addBuilderCart=document.getElementById("addBuilderCart");
  if(addBuilderCart)addBuilderCart.addEventListener("click",()=>{const items=builder.items||[];if(!items.length)return toast("Select at least one product");const priced=items.filter(x=>x.price);const total=priced.reduce((sum,x)=>sum+x.price*x.qty,0);addToCart({id:"custom-combo-"+Date.now(),name:"Custom Memory Combo",price:total,meta:items.map(x=>`${x.qty} × ${x.name}`).join(", "),image:img.combo})});

  document.querySelectorAll("[data-cart-plus]").forEach(btn=>btn.addEventListener("click",()=>{cart[Number(btn.dataset.cartPlus)].qty=(cart[Number(btn.dataset.cartPlus)].qty||1)+1;localStorage.setItem("mm-cart",JSON.stringify(cart));route()}));
  document.querySelectorAll("[data-cart-minus]").forEach(btn=>btn.addEventListener("click",()=>{const i=Number(btn.dataset.cartMinus);cart[i].qty=(cart[i].qty||1)-1;if(cart[i].qty<=0)cart.splice(i,1);localStorage.setItem("mm-cart",JSON.stringify(cart));route()}));
  document.querySelectorAll("[data-cart-remove]").forEach(btn=>btn.addEventListener("click",()=>{cart.splice(Number(btn.dataset.cartRemove),1);localStorage.setItem("mm-cart",JSON.stringify(cart));route()}));

  const mainUpload=document.getElementById("mainUpload");
  if(mainUpload)mainUpload.addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;if(file.size>10*1024*1024)return toast("Please select an image under 10 MB");const reader=new FileReader();reader.onload=()=>{const imgEl=document.getElementById("previewImage");imgEl.src=reader.result;imgEl.hidden=false;document.getElementById("uploadEmpty").hidden=true;document.getElementById("canvasTools").hidden=false};reader.readAsDataURL(file)});
  document.querySelectorAll(".style-option").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".style-option").forEach(b=>b.classList.remove("active"));btn.classList.add("active")}));
  let rotation=0,zoom=1;
  document.querySelectorAll("[data-edit]").forEach(btn=>btn.addEventListener("click",()=>{const preview=document.getElementById("previewImage");if(!preview)return;if(btn.dataset.edit==="rotate")rotation+=90;if(btn.dataset.edit==="zoom-in")zoom+=.1;if(btn.dataset.edit==="zoom-out")zoom=Math.max(.5,zoom-.1);if(btn.dataset.edit==="reset"){rotation=0;zoom=1;document.getElementById("brightness").value=100;document.getElementById("contrast").value=100}preview.style.transform=`rotate(${rotation}deg) scale(${zoom})`;if(btn.dataset.edit==="reset")preview.style.filter=""}));
  ["brightness","contrast"].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener("input",()=>{const preview=document.getElementById("previewImage");if(preview)preview.style.filter=`brightness(${document.getElementById("brightness").value}%) contrast(${document.getElementById("contrast").value}%)`})});
  const submitCustom=document.getElementById("submitCustom");
  if(submitCustom)submitCustom.addEventListener("click",()=>{const main=document.getElementById("mainUpload");if(!main.files.length)return toast("Please upload an original photograph");const desc=document.getElementById("customDescription").value.trim();if(!desc)return toast("Please add a custom design description");toast("Custom design request ready for secure submission")});

  const productPhotos=document.getElementById("productPhotos");
  if(productPhotos)productPhotos.addEventListener("change",()=>{
    const productId=location.hash.replace("#customize-product-","");
    const product=products.find(p=>p.id===decodeURIComponent(productId))||products[0];
    const required=/Polaroid/.test(product.name)?10:/Calendar/.test(product.name)?(product.id==="calendar-6"?6:3):/Album/.test(product.name)?Number((product.meta.match(/\d+/)||["1"])[0]):1;
    if(!/Album|Polaroid|Calendar/.test(product.category)&&productPhotos.files.length>1){
      Array.from(productPhotos.files).slice(1).forEach(()=>{});
      toast("Frames allow one photograph for printing");
    }
    if(productPhotos.files.length>required)return toast(`Please select no more than ${required} photographs`);
    const grid=document.getElementById("customPreviewGrid");
    if(grid)grid.innerHTML="";
    Array.from(productPhotos.files).slice(0,required).forEach(file=>{
      const reader=new FileReader();
      reader.onload=()=>{
        const item=document.createElement("img");
        item.src=reader.result;
        item.alt="Uploaded customization photograph";
        grid?.appendChild(item);
      };
      reader.readAsDataURL(file);
    });
  });
  let customQty=1;
  const qtyMinus=document.getElementById("customQtyMinus");
  const qtyPlus=document.getElementById("customQtyPlus");
  const qtyText=document.getElementById("customQty");
  if(qtyMinus)qtyMinus.addEventListener("click",()=>{customQty=Math.max(1,customQty-1);qtyText.textContent=customQty});
  if(qtyPlus)qtyPlus.addEventListener("click",()=>{customQty=Math.min(99,customQty+1);qtyText.textContent=customQty});
  const saveCustomization=document.getElementById("saveCustomization");
  if(saveCustomization)saveCustomization.addEventListener("click",()=>{
    const productId=decodeURIComponent(location.hash.replace("#customize-product-",""));
    const uploadedNames=Array.from(document.getElementById("productPhotos")?.files||[]).map(file=>file.name);
    const customization={productId,style:document.getElementById("productStyle")?.value,message:document.getElementById("personalMessage")?.value,instructions:document.getElementById("productInstructions")?.value,referenceUploaded:!!document.getElementById("productReference")?.files.length,photos:uploadedNames.length,photoNames:uploadedNames,qty:customQty};
    const saved=JSON.parse(localStorage.getItem("mm-customizations")||"[]");
    saved.push(customization);
    localStorage.setItem("mm-customizations",JSON.stringify(saved));
    toast("Customization saved");
  });
  const addCustomizedCart=document.getElementById("addCustomizedCart");
  if(addCustomizedCart)addCustomizedCart.addEventListener("click",()=>{
    const productId=decodeURIComponent(location.hash.replace("#customize-product-",""));
    const product=products.find(p=>p.id===productId)||products[0];
    const uploadedNames=Array.from(document.getElementById("productPhotos")?.files||[]).map(file=>file.name);
    addToCart({...product,id:`custom-${product.id}-${Date.now()}`,name:`Customized ${product.name}`,qty:customQty,customization:{style:document.getElementById("productStyle")?.value,message:document.getElementById("personalMessage")?.value,instructions:document.getElementById("productInstructions")?.value,referenceUploaded:!!document.getElementById("productReference")?.files.length,photos:uploadedNames.length,photoNames:uploadedNames}});
  });

  const trackingForm=document.getElementById("trackingForm");
  if(trackingForm)trackingForm.addEventListener("submit",async e=>{
    e.preventDefault();
    const data=new FormData(trackingForm);
    const trackingId=String(data.get("trackingId")||"").trim().toUpperCase();
    const result=document.getElementById("trackingResult");
    if(!/^MMTRK[A-Z0-9]{6,24}$/.test(trackingId)){
      result.innerHTML=`<div class="empty-state"><p>Please enter a valid tracking ID.</p></div>`;
      return;
    }
    if(trackingId===demoOrder.tracking_id){
      result.innerHTML=renderOrderTimeline(demoOrder);
      return;
    }
    const me=await fetch("/api/auth/me").then(response=>response.ok?response.json():null).catch(()=>null);
    if(!me||me.role!=="CUSTOMER"){
      result.innerHTML=`<div class="phone-verify-prompt"><p>Sign in to verify your registered mobile number and view private tracking details.</p><a class="btn" href="/login">Customer Login</a></div>`;
      return;
    }
    result.innerHTML=`<div class="phone-verify-prompt"><h3>Verify your mobile number</h3><p>We’ll send an OTP to your registered number before showing order information.</p>${phoneVerificationForm()}</div>`;
    bindPhoneVerification(result,async()=>{
      const response=await fetch(`/api/orders/track/${encodeURIComponent(trackingId)}`);
      const order=await response.json();
      if(!response.ok){
        result.insertAdjacentHTML("beforeend",`<p class="form-error">${escapeHTML(order.error||"Unable to find that order")}</p>`);
        return;
      }
      result.innerHTML=renderOrderTimeline(order);
    });
  });

  const checkoutForm=document.getElementById("checkoutForm");
  if(checkoutForm)checkoutForm.addEventListener("submit",async e=>{
    e.preventDefault();
    if(!cart.length)return toast("Your cart is empty");
    const data=new FormData(checkoutForm);
    const me=await fetch("/api/auth/me").then(r=>r.ok?r.json():null).catch(()=>null);
    if(!me || me.role!=="CUSTOMER"){
      toast("Please verify your customer account before checkout");
      location.href="/login";
      return;
    }
    const payloadItems=cart.map(item=>{
      const id=item.id.startsWith("custom-")?item.id.replace(/^custom-/,"").replace(/-\d{10,}$/,""):item.id;
      return {id,qty:item.qty||1,customization:item.customization||null};
    });
    const response=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:data.get("name"),phone:data.get("phone"),email:data.get("email"),address:data.get("address"),city:data.get("city"),state:data.get("state"),pin:data.get("pin"),payment:data.get("payment"),items:payloadItems})});
    const result=await response.json();
    if(!response.ok)return toast(result.error||"Unable to place order");
    const order={id:result.id,tracking_id:result.trackingId,estimated_delivery:result.estimatedDelivery,name:data.get("name"),phone:data.get("phone"),email:data.get("email"),address:data.get("address"),city:data.get("city"),state:data.get("state"),pin:data.get("pin"),payment:data.get("payment"),items:cart,statusIndex:0,createdAt:new Date().toISOString()};
    const orders=JSON.parse(localStorage.getItem("mm-orders")||"[]");
    orders.push(order);
    localStorage.setItem("mm-orders",JSON.stringify(orders));
    cart=[];
    localStorage.setItem("mm-cart","[]");
    updateCartCount();
    document.getElementById("app").innerHTML=`<section class="page-head"><div class="eyebrow">Order confirmed</div><h1>Thank You, ${escapeHTML(order.name)}</h1></section><section class="section" style="max-width:760px;text-align:center"><div class="custom-panel"><h2 style="font-family:'Cormorant Garamond';font-size:38px;color:var(--green)">Your Order Is Placed</h2><p>Order ID</p><strong style="font-size:24px">${escapeHTML(order.id)}</strong><p>Tracking ID: <strong>${escapeHTML(order.tracking_id)}</strong></p><p style="margin-top:24px">Your customized designs require customer approval before production.</p><a class="btn" href="#tracking" style="margin-top:16px">Track This Order</a></div></section>`;
  });

  document.querySelectorAll("[data-account-tab]").forEach(btn=>btn.addEventListener("click",async()=>{
    const tab=btn.dataset.accountTab;
    const content=document.getElementById("accountContent");
    if(tab==="Orders"){
      await loadMyOrdersTab(content);
    }else if(tab==="Wishlist"){
      content.innerHTML=`<h2 style="font-family:'Cormorant Garamond';font-size:36px;color:var(--green)">Wishlist</h2><p>Saved items are available after account authentication is configured.</p>`;
    }else{
      content.innerHTML=`<h2 style="font-family:'Cormorant Garamond';font-size:36px;color:var(--green)">${tab}</h2><p>No ${tab.toLowerCase()} have been saved yet.</p>`;
    }
  }));

  const accountLogin=document.getElementById("accountLogin");
  if(accountLogin)accountLogin.addEventListener("click",()=>toast("Secure account authentication requires a configured backend"));
  ["contactForm","campusForm","newsletterForm"].forEach(id=>{
    const form=document.getElementById(id);
    if(form)form.addEventListener("submit",e=>{e.preventDefault();toast(id==="newsletterForm"?"Subscription request received":"Enquiry submitted successfully");form.reset()});
  });

  const customerRequest=document.getElementById("customerLoginRequest");
  if(customerRequest)customerRequest.addEventListener("submit",async e=>{
    e.preventDefault();
    const email=new FormData(customerRequest).get("email");
    try{
      const response=await fetch("/api/auth/customer/request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"Unable to send code");
      document.getElementById("loginStep").innerHTML=`<div class="eyebrow">Check your email</div><h1>Enter verification code</h1><p>A 6-digit code was sent to ${email}.</p><form id="customerVerify"><div class="field"><label>Verification Code</label><input name="otp" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required></div><button class="btn" style="width:100%">VERIFY & CONTINUE</button></form>`;
      document.getElementById("customerVerify").addEventListener("submit",async ev=>{
        ev.preventDefault();
        const otp=new FormData(ev.currentTarget).get("otp");
        const verify=await fetch("/api/auth/customer/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,otp})});
        const result=await verify.json();
        if(!verify.ok)return toast(result.error||"Verification failed");
        location.href="/#shop";
      });
    }catch(error){toast(error.message)}
  });

  const adminLoginForm=document.getElementById("adminLoginForm");
  if(adminLoginForm)adminLoginForm.addEventListener("submit",async e=>{
    e.preventDefault();
    const values=Object.fromEntries(new FormData(adminLoginForm));
    const response=await fetch("/api/auth/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(values)});
    const data=await response.json();
    if(!response.ok)return toast(data.error||"Login failed");
    location.href="/#admin";
  });

}

const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
if(menuToggle)menuToggle.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  document.body.classList.toggle("menu-open",open);
});
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");document.body.classList.remove("menu-open");menuToggle.setAttribute("aria-expanded","false")}));

const searchPanel=document.getElementById("searchPanel");
document.getElementById("searchBtn").addEventListener("click",()=>{searchPanel.classList.add("open");searchPanel.setAttribute("aria-hidden","false");document.getElementById("searchInput").focus()});
document.getElementById("closeSearch").addEventListener("click",()=>{searchPanel.classList.remove("open");searchPanel.setAttribute("aria-hidden","true")});
document.getElementById("searchInput").addEventListener("input",e=>{
  const term=e.target.value.toLowerCase().trim();
  const results=term?(products.filter(p=>(p.name+" "+p.category+" "+p.meta).toLowerCase().includes(term))).slice(0,6):[];
  document.getElementById("searchResults").innerHTML=results.length?results.map(p=>`<a class="search-result" href="#shop"><img src="${p.image}" alt=""><span><strong>${p.name}</strong><br>${rupee(p.price)}</span></a>`).join(""):`<span style="font-size:12px">${term?"No matching products":"Start typing to search"}</span>`;
});

window.addEventListener("hashchange",route);
route();
