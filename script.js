const garments = [
  {
    id: 1,
    name: "Studio Shirt #01",
    tag: "WARDROBE DROP",
    price: 1499,
    img: "https://images.meesho.com/images/products/1041353498/n2jvg_512.webp?width=512",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #01 — click to inspect full front view, size options, and instant checkout."
  },
  {
    id: 2,
    name: "Studio Shirt #02",
    tag: "WARDROBE DROP",
    price: 1549,
    img: "https://images.meesho.com/images/products/1024344017/p2zgz_512.jpg",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #02 — tailored shoulder cut with clean everyday finish."
  },
  {
    id: 3,
    name: "Studio Shirt #03",
    tag: "WARDROBE DROP",
    price: 1599,
    img: "https://images.meesho.com/images/products/1023240590/1apgk_512.webp?width=512",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #03 — breathable weave designed for sharp rack presentation."
  },
  {
    id: 4,
    name: "Studio Shirt #04",
    tag: "WARDROBE DROP",
    price: 1449,
    img: "https://images.meesho.com/images/products/780755404/wxwj4_512.webp?width=512",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #04 — versatile daily essential with clean drape."
  },
  {
    id: 5,
    name: "Studio Shirt #05",
    tag: "WARDROBE DROP",
    price: 1699,
    img: "https://t4.ftcdn.net/jpg/15/76/03/45/360_F_1576034543_YeOQ1KskMhV8zQaMhAiA8HIawVF7H2aT.jpg",
    fabric: "Premium Cotton Blend",
    fit: "Structured Fit",
    desc: "Curated wardrobe piece #05 — crisp studio styling with durable stitching."
  },
  {
    id: 6,
    name: "Studio Shirt #06",
    tag: "WARDROBE DROP",
    price: 1599,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHAjN8koDTI8BkbxWFK7d6uo05LdM00586PYbPdH2CNeCwc1EIQIy37KvG&s=10",
    fabric: "100% Cotton",
    fit: "Tailored Fit",
    desc: "Curated wardrobe piece #06 — refined silhouette for smart casual wear."
  },
  {
    id: 7,
    name: "Studio Shirt #07",
    tag: "WARDROBE DROP",
    price: 1649,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwQSg18iAKkgI0vekJwf8z8dGTrlIuULz6avAzV674KQ3Y8stC5RbYCL8&s=10",
    fabric: "100% Cotton",
    fit: "Tailored Fit",
    desc: "Curated wardrobe piece #07 — smooth fabric finish and comfortable fit."
  },
  {
    id: 8,
    name: "Studio Shirt #08",
    tag: "WARDROBE DROP",
    price: 1749,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmrllG0YQ_Wm3LPu5LP1kSztWPTOY9Smcb0Sy8fjsTkEuRSLTwxM1skAE&s=10",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #08 — clean rack profile and easy layering."
  },
  {
    id: 9,
    name: "Studio Shirt #09",
    tag: "WARDROBE DROP",
    price: 1799,
    img: "https://allshob.com/wp-content/uploads/2026/07/AS151.jpeg",
    fabric: "Premium Cotton",
    fit: "Regular Fit",
    desc: "Curated wardrobe piece #09 — rich tone with structured collar and cuffs."
  },
  {
    id: 10,
    name: "Studio Shirt #10",
    tag: "WARDROBE DROP",
    price: 1599,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS87tKDCHB39cvFT6UTVo9I9xjfG1gqoE5VSgePx18W6xI-f-A4U7aBWKoy&s=10",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #10 — sharp styling for everyday and evening outfits."
  },
  {
    id: 11,
    name: "Studio Shirt #11",
    tag: "WARDROBE DROP",
    price: 1649,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRfsBPoWwPzClTTJqhcfNn7ekLF1cfyGbm-_F_EmG5FnK7ZzVSgBmUBr-L&s=10",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #11 — breathable fabric with clean button placket."
  },
  {
    id: 12,
    name: "Studio Shirt #12",
    tag: "WARDROBE DROP",
    price: 1699,
    img: "https://allshob.com/wp-content/uploads/2026/07/As108-scaled-1-430x573.jpeg",
    fabric: "Premium Cotton",
    fit: "Tailored Fit",
    desc: "Curated wardrobe piece #12 — balanced shoulder cut and refined texture."
  },
  {
    id: 13,
    name: "Studio Shirt #13",
    tag: "WARDROBE DROP",
    price: 1549,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlz63cEgcAf0gxAD8EKFhAduSnbxANP0VGQMr6QlEu_XQxQBVbKKIlimib&s=10",
    fabric: "100% Cotton",
    fit: "Relaxed Fit",
    desc: "Curated wardrobe piece #13 — soft feel with clean everyday silhouette."
  },
  {
    id: 14,
    name: "Studio Shirt #14",
    tag: "HANGER EDITION",
    price: 1849,
    img: "https://funkycrabs.com/cdn/shop/files/tshirt-mockup-hanging-on-hanger-for-photoshoot-0304-6_4cc7655f-588f-424d-978e-8f7f9d195c4c.jpg?v=1736851169",
    fabric: "Heavy Combed Cotton",
    fit: "Structured Fit",
    desc: "Curated wardrobe piece #14 — studio hanger mockup piece with crisp shape."
  },
  {
    id: 15,
    name: "Studio Shirt #15",
    tag: "WARDROBE DROP",
    price: 1899,
    img: "https://m.media-amazon.com/images/I/91DXG2D1HfL._AC_CR449,0,1101,1668_UL1500_.jpg",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #15 — tailored cut with clean stitching details."
  },
  {
    id: 16,
    name: "Studio Shirt #16",
    tag: "WARDROBE DROP",
    price: 1799,
    img: "https://allshob.com/wp-content/uploads/2026/07/AS155.jpeg",
    fabric: "Premium Cotton",
    fit: "Regular Fit",
    desc: "Curated wardrobe piece #16 — classic studio shirt with smooth drape."
  },
  {
    id: 17,
    name: "Studio Shirt #17",
    tag: "WARDROBE DROP",
    price: 1599,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhgUD8wDFMU8MTIlXkMtb_j_n42GCsk8XaAFs-NTSjrszTf8q-K-OEfvYc&s=10",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #17 — versatile tone for casual & smart styling."
  },
  {
    id: 18,
    name: "Studio Shirt #18",
    tag: "WARDROBE DROP",
    price: 1649,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx7cMO2eTcTOEsBrY87n3tLIwEgoeOeTKuF59lEF4IE0vbQyncPzh7bvs&s=10",
    fabric: "100% Cotton",
    fit: "Tailored Fit",
    desc: "Curated wardrobe piece #18 — crisp finish and comfortable all-day wear."
  },
  {
    id: 19,
    name: "Studio Shirt #19",
    tag: "WARDROBE DROP",
    price: 1699,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTss373oiiZVPEEmzt7AH1NUzAAubyXRv7KTWRIbcOopubFq1FKOH9UoK4&s=10",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #19 — clean rack visibility and structured collar."
  },
  {
    id: 20,
    name: "Studio Shirt #20",
    tag: "WARDROBE DROP",
    price: 1499,
    img: "https://m.media-amazon.com/images/I/51pWNuaSY7L._SL263_QL70_.jpg",
    fabric: "Cotton Blend",
    fit: "Regular Fit",
    desc: "Curated wardrobe piece #20 — lightweight comfortable shirt for daily use."
  },
  {
    id: 21,
    name: "Studio Shirt #21",
    tag: "AMERICAN GIANT STYLE",
    price: 2199,
    img: "https://www.american-giant.com/cdn/shop/files/M2-2G-1B-SLG_dc757a70-4742-4b3a-8b6b-919c41051fd2.jpg?v=1793856005&width=360",
    fabric: "Heavyweight Cotton",
    fit: "Structured Fit",
    desc: "Curated wardrobe piece #21 — heavy-duty construction with clean slate finish."
  },
  {
    id: 22,
    name: "Studio Shirt #22",
    tag: "AMERICAN GIANT STYLE",
    price: 2299,
    img: "https://www.american-giant.com/cdn/shop/files/M2-2G-1A-BL_30694_5fc6a2e5-14d1-4100-b8cb-f59fbd59acae.jpg?v=1793856005&width=1350",
    fabric: "Heavyweight Cotton",
    fit: "Structured Fit",
    desc: "Curated wardrobe piece #22 — high-definition studio cut with strong seams."
  },
  {
    id: 23,
    name: "Studio Shirt #23",
    tag: "WARDROBE DROP",
    price: 1599,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRihRcxzFQARaYuvo_Xwhq0qHhlvrFzFzL721p5CzXWvTl9ePi-3qE7I-0&s=10",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #23 — sharp look with easy maintenance."
  },
  {
    id: 24,
    name: "Studio Shirt #24",
    tag: "ATELIER EDIT",
    price: 1999,
    img: "https://cdn.shopify.com/s/files/1/0670/5578/0143/files/Shirts_1bbbb75b-cb0d-43e4-ac3a-8dafdb56b395.jpg?v=1745222769",
    fabric: "Premium Woven Cotton",
    fit: "Tailored Fit",
    desc: "Curated wardrobe piece #24 — refined woven shirt with clean drape."
  },
  {
    id: 25,
    name: "Studio Shirt #25",
    tag: "WARDROBE DROP",
    price: 1649,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8j4aGVJ7FylbJq_EfHMqACAfU0691bX5-XHTu1rdkPw&s",
    fabric: "100% Cotton",
    fit: "Modern Fit",
    desc: "Curated wardrobe piece #25 — clean everyday shirt with neat collar."
  },
  {
    id: 26,
    name: "Chambray Blue Oxford Shirt",
    tag: "OXFORD ARCHIVE",
    price: 2099,
    img: "https://cdn.shopify.com/s/files/1/0419/1525/files/02-1024x1024-Men-OxfordShirt-ChambrayBlue-100626-Front.jpg?v=1794978878",
    fabric: "100% Oxford Cotton",
    fit: "Modern Tailored Fit",
    desc: "Curated wardrobe piece #26 — chambray blue front oxford shirt with crisp weave."
  },
  {
    id: 27,
    name: "Studio Shirt #27",
    tag: "AEO STYLE DROP",
    price: 1949,
    img: "https://s7d2.scene7.com/is/image/aeo/1354_6910_596_l2?$pdp-m-opt$",
    fabric: "Soft Cotton",
    fit: "Relaxed Fit",
    desc: "Curated wardrobe piece #27 — easy casual shirt with clean modern finish."
  },
  {
    id: 28,
    name: "Line Maroon Classic Shirt",
    tag: "MAROON EDITION",
    price: 1599,
    img: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/shirt/t/3/r/4xl-line-maroon-h-rodeiz-original-imahpjh3mdeuxr42.jpeg?q=70",
    fabric: "100% Cotton",
    fit: "Regular Fit",
    desc: "Curated wardrobe piece #28 — rich maroon shirt with crisp lines and comfortable fit."
  }
];

let activeIndex = 0;
let selectedSize = "M";
let cart = [];

function initWardrobe() {
  const railTrack = document.getElementById("railTrack");
  const lookbookGrid = document.getElementById("lookbookGrid");

  railTrack.innerHTML = "";
  lookbookGrid.innerHTML = "";

  garments.forEach((item, index) => {
    const slot = document.createElement("div");
    slot.className = `hanger-slot ${index === activeIndex ? "active" : ""}`;
    slot.onclick = () => selectGarment(index);

    slot.innerHTML = `
      <div class="hanger-hook"></div>
      <div class="hanger-bar"></div>
      <div class="real-photo-card">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        <span class="price-pill">₹${item.price}</span>
      </div>
      <div class="slot-label">${item.name}</div>
    `;
    railTrack.appendChild(slot);

    const card = document.createElement("div");
    card.className = "lookbook-card";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="lookbook-img" loading="lazy" />
      <span class="badge">${item.tag}</span>
      <h3>${item.name}</h3>
      <p class="detail-price">₹${item.price}</p>
      <button type="button" class="btn-primary full-width" onclick="inspectFromLookbook(${index})">Inspect on Rail</button>
    `;
    lookbookGrid.appendChild(card);
  });

  updateDetailsPanel(garments[activeIndex]);
}

function selectGarment(index) {
  activeIndex = index;
  document.querySelectorAll(".hanger-slot").forEach((slot, idx) => {
    slot.classList.toggle("active", idx === index);
  });
  updateDetailsPanel(garments[index]);
}

function inspectFromLookbook(index) {
  switchTab("wardrobe");
  selectGarment(index);
}

function updateDetailsPanel(item) {
  document.getElementById("detailPreviewImg").src = item.img;
  document.getElementById("detailTag").textContent = item.tag;
  document.getElementById("detailName").textContent = item.name;
  document.getElementById("detailPrice").textContent = `₹${item.price.toLocaleString("en-IN")}`;
  document.getElementById("detailDesc").textContent = item.desc;
  document.getElementById("detailFabric").textContent = item.fabric;
  document.getElementById("detailFit").textContent = item.fit;
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.getElementById(`tab-${tabName}`).classList.add("active");
}

function selectSize(btn, size) {
  selectedSize = size;
  document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function addToBag(openDrawerImmediately) {
  const item = garments[activeIndex];
  cart.push({ ...item, size: selectedSize, uid: Date.now() });
  renderCart();
  if (openDrawerImmediately) {
    toggleCart(true);
  }
}

function removeFromCart(uid) {
  cart = cart.filter(c => c.uid !== uid);
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const checkoutBox = document.getElementById("checkoutBox");
  document.getElementById("bagCount").textContent = cart.length;

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-msg">Aapka bag abhi khaali hai. Rail se shirt select karein.</p>`;
    checkoutBox.style.display = "none";
    return;
  }

  checkoutBox.style.display = "block";
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <div style="color:#9ca3af; font-size:0.78rem;">Size: ${item.size} • ₹${item.price}</div>
      </div>
      <button type="button" class="remove-item" onclick="removeFromCart(${item.uid})">Remove</button>
    </div>
  `).join("");

  updateTotals();
}

function updateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const isExpress = document.querySelector('input[name="deliveryType"]:checked')?.value === "express";
  const fee = isExpress ? 149 : 0;

  document.getElementById("subTotal").textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  document.getElementById("deliveryFee").textContent = fee === 0 ? "FREE" : `₹${fee}`;
  document.getElementById("grandTotal").textContent = `₹${(subtotal + fee).toLocaleString("en-IN")}`;
}

function toggleUpiBox() {
  const mode = document.querySelector('input[name="payMode"]:checked').value;
  document.getElementById("onlinePayHint").style.display = mode.includes("Online") ? "block" : "none";
}

function toggleCart(open) {
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("drawerBackdrop").classList.toggle("open", open);
}

function placeOrder(e) {
  e.preventDefault();
  const name = document.getElementById("custName").value;
  const phone = document.getElementById("custPhone").value;
  const addr = document.getElementById("custAddress").value;
  const payMode = document.querySelector('input[name="payMode"]:checked').value;
  const total = document.getElementById("grandTotal").textContent;
  const orderId = "PKR-" + Math.floor(100000 + Math.random() * 900000);

  document.getElementById("orderReceiptText").innerHTML = `
    Thank you <strong>${name}</strong>! Order ID <strong>#${orderId}</strong> confirm ho gaya hai.<br/>
    <strong>Amount:</strong> ${total} (${payMode})<br/>
    <strong>Address:</strong> ${addr} (${phone})
  `;

  cart = [];
  renderCart();
  toggleCart(false);
  document.getElementById("orderModal").classList.add("open");
}

function closeOrderModal() {
  document.getElementById("orderModal").classList.remove("open");
}

function submitHelpForm(e) {
  e.preventDefault();
  document.getElementById("helpStatus").textContent =
    "Aapka message Asif Patel (+91 7498889295) ko bhej diya gaya hai.";
  e.target.reset();
}

window.addEventListener("DOMContentLoaded", initWardrobe);