/**
 * Yorker Tools Centre - Premium Web Application & GSAP Controller
 * Bharat ka viswas, मजबूत टूल्स के साथ
 */

// Yorker Product Catalog with Quick Specs & Badges
const PRODUCTS = [
  {
    id: 1,
    name: "Yorker 10mm Electric Drill (L+R)",
    brand: "Yorker",
    series: "Yorker Pro Series",
    category: "power-tools",
    price: 1450,
    mrp: 2100,
    image: "assets/images/prod-drill-10mm.jpg",
    rating: 4.8,
    reviews: 132,
    badge: "Top Seller",
    quickSpecs: ["450W Motor", "10mm Chuck", "2600 RPM", "L+R Reverse"],
    specs: {
      "Chuck Size": "10 mm Keyed Steel Chuck",
      "Power Input": "450W 100% Pure Copper Motor",
      "Rotation": "Forward & Reverse Selector (L+R)",
      "No-Load Speed": "0 - 2,600 RPM Variable",
      "Drilling Capacity": "Steel: 10mm | Wood: 20mm"
    },
    description: "Compact 10mm reversible electric drill with variable speed trigger and lock-on switch, built for rigorous daily workshop, furniture making, and fabrication jobs."
  },
  {
    id: 2,
    name: "Yorker Angle Grinder FC-6100 (Googly Series)",
    brand: "Yorker",
    series: "Googly Series",
    category: "power-tools",
    price: 1850,
    mrp: 2600,
    image: "assets/images/prod-grinder-6100.jpg",
    rating: 4.9,
    reviews: 215,
    badge: "Googly Series",
    quickSpecs: ["850W Power", "100mm Disc", "11000 RPM", "Slim Body"],
    specs: {
      "Wheel Diameter": "100 mm (4 Inch)",
      "Motor Capacity": "850W High-Speed Copper Armature",
      "No-Load Speed": "11,000 RPM",
      "Spindle Thread": "M10 Standard",
      "Body Design": "Ultra-Slim Ergonomic Barrel Grip"
    },
    description: "The famous Yorker Googly Series 4-inch angle grinder engineered for fast metal cutting, structural weld grinding, and masonry profiling."
  },
  {
    id: 3,
    name: "Yorker Angle Grinder AG-125 (Gold Series)",
    brand: "Yorker",
    series: "Yorker Gold Series",
    category: "power-tools",
    price: 2350,
    mrp: 3200,
    image: "assets/images/prod-grinder-ag125.jpg",
    rating: 4.9,
    reviews: 94,
    badge: "Gold Series",
    quickSpecs: ["1050W Heavy", "125mm Disc", "Continuous Duty", "Rear Toggle"],
    specs: {
      "Wheel Diameter": "125 mm (5 Inch)",
      "Rated Power": "1050 Watts Industrial Grade",
      "Armature": "100% Epoxy Coated Heavy Armature",
      "Switch Type": "Rear Dust-Sealed Toggle Switch",
      "Duty Cycle": "Heavy-Duty Continuous Workshop Use"
    },
    description: "Heavy-duty 125mm 1050W grinder from Yorker Gold Series designed for structural steel cutting, pipe fabrication, and masonry profiling."
  },
  {
    id: 4,
    name: "Yorker Cordless Drill YK-DR21V Li-Ion Kit",
    brand: "Yorker",
    series: "Cordless Series",
    category: "cordless",
    price: 3600,
    mrp: 4900,
    image: "assets/images/prod-cordless-drill-21v.jpg",
    rating: 4.8,
    reviews: 88,
    badge: "21V Li-Ion",
    quickSpecs: ["21V Li-Ion", "42 N.m Torque", "2-Speed Gear", "Auto-Lock"],
    specs: {
      "Battery": "21V 2.0Ah High Drain Li-ion",
      "Torque Settings": "18 + 1 Torque Clutch",
      "Max Torque": "42 N.m",
      "Chuck": "10mm Keyless Auto-Lock Chuck",
      "Gears": "2-Speed Mechanical All-Metal Gearbox"
    },
    description: "Multi-purpose 21V cordless drill/driver with LED work light, dual-speed gearing, and ergonomic rubberized balance grip for on-site mobility."
  },
  {
    id: 5,
    name: "Yorker Cordless Brushless Power Wrench",
    brand: "Yorker",
    series: "Cordless Series",
    category: "cordless",
    price: 4250,
    mrp: 5800,
    image: "assets/images/prod-cordless-wrench.png",
    rating: 4.9,
    reviews: 73,
    badge: "Brushless",
    quickSpecs: ["Brushless", "380 N.m", "1/2\" Anvil", "Auto-Brake"],
    specs: {
      "Drive": "1/2 Inch Square Anvil",
      "Motor": "Brushless Heavy Duty Motor",
      "Max Torque": "380 N.m High Impact",
      "Impact Rate": "0 - 3,300 BPM",
      "Reverse Stop": "Intelligent Auto-Brake Reverse Protection"
    },
    description: "High-torque brushless cordless impact wrench engineered for scaffolders, automobile workshops, and structural bolt tightening."
  },
  {
    id: 6,
    name: "Yorker Cordless Angle Grinder 21V",
    brand: "Yorker",
    series: "Cordless Series",
    category: "cordless",
    price: 3950,
    mrp: 5400,
    image: "assets/images/prod-cordless-grinder.png",
    rating: 4.7,
    reviews: 62,
    badge: "Cordless Pro",
    quickSpecs: ["21V Wireless", "100mm Disc", "8500 RPM", "Soft-Start"],
    specs: {
      "Disc Diameter": "100 mm (4 Inch)",
      "Battery Type": "21V Li-Ion Interchangeable",
      "Speed": "8,500 RPM",
      "Safety": "Overload & Soft-Start Protection"
    },
    description: "Cordless liberty on the job site with Yorker 21V cordless grinder. Ideal for quick cuts on roofs, scaffolding, and remote job sites."
  },
  {
    id: 7,
    name: "Yorker Cordless Blower YK-BL21V",
    brand: "Yorker",
    series: "Cordless Series",
    category: "cordless",
    price: 2150,
    mrp: 2900,
    image: "assets/images/prod-cordless-blower.png",
    rating: 4.6,
    reviews: 51,
    badge: "High Velocity",
    quickSpecs: ["21V Power", "2.8 m³/min", "Flexible Rubber", "1.4 kg Light"],
    specs: {
      "Voltage": "21V Li-Ion",
      "Air Volume": "2.8 m³/min High Flow",
      "Nozzle": "Flexible Rubber Extension Nozzle",
      "Weight": "1.4 kg Ultra-Lightweight"
    },
    description: "Fast job-site dust clearing, workshop cleanups, and machinery maintenance with compact high-velocity airflow."
  },
  {
    id: 8,
    name: "Yorker Tile Vibration Machine YK-TTV-12/21V",
    brand: "Yorker",
    series: "Cordless Series",
    category: "cordless",
    price: 2800,
    mrp: 3900,
    image: "assets/images/prod-tile-vibrator.png",
    rating: 4.9,
    reviews: 110,
    badge: "Tiling Pro",
    quickSpecs: ["50 kg Suction", "10,000 VPM", "6 Speed Gears", "130mm Cup"],
    specs: {
      "Suction Cup": "130 mm Strong Rubber Suction Plate",
      "Adsorption Capacity": "50 kg Lifting Load",
      "Vibration Frequency": "0 - 10,000 VPM (6 Adjustable Gears)",
      "Application": "Wall Tiles, Floor Tiles & Granite Slabs"
    },
    description: "Professional cordless tiler suction and vibrator machine ensuring hollow-free tile adhesion and rapid leveling."
  },
  {
    id: 9,
    name: "Yorker Zirconia Flap Disc 100mm (Pack of 10)",
    brand: "Yorker",
    series: "Abrasives",
    category: "abrasives",
    price: 650,
    mrp: 900,
    image: "assets/images/prod-flap-disc.png",
    rating: 4.8,
    reviews: 178,
    badge: "Zirconia Grain",
    quickSpecs: ["100x16 mm", "Grit 60/80", "13700 RPM", "Pack of 10"],
    specs: {
      "Size": "100 x 16 mm (4 Inch)",
      "Grit": "Grit 60 / 80 High Density Zirconia Alumina",
      "Backing": "Reinforced Fiberglass Mesh",
      "Max Speed": "13,700 RPM"
    },
    description: "Premium self-sharpening abrasive grains for smooth weld removal, rust scraping, and metal surface finishing."
  },
  {
    id: 10,
    name: "Yorker Felt Buff Wool Polishing Pad 4 Inch",
    brand: "Yorker",
    series: "Abrasives",
    category: "abrasives",
    price: 120,
    mrp: 180,
    image: "assets/images/prod-felt-buff.jpg",
    rating: 4.7,
    reviews: 84,
    badge: "Mirror Polish",
    quickSpecs: ["100% Pure Wool", "100mm Disc", "Mirror Finish", "High Density"],
    specs: {
      "Material": "100% Compressed Australian Wool",
      "Diameter": "100 mm",
      "Bore": "16 mm Standard",
      "Application": "Stainless Steel Mirror Polishing & Marble"
    },
    description: "Dense compressed pure wool buffing wheel designed to yield high-gloss mirror finish when used with green or white compound bars."
  },
  {
    id: 11,
    name: "Yorker Cocktail Saw Noki Ari Hand Saw",
    brand: "Yorker",
    series: "Hand Tools",
    category: "handtools",
    price: 380,
    mrp: 550,
    image: "assets/images/prod-cocktail-saw.png",
    rating: 4.8,
    reviews: 95,
    badge: "SK-5 Steel",
    quickSpecs: ["SK-5 Steel", "Triple Edge", "250mm Blade", "TPR Grip"],
    specs: {
      "Blade Material": "SK-5 High Carbon Japanese Steel",
      "Teeth": "Triple Edge Induction Hardened",
      "Handle": "Slip-Resistant Ergonomic TPR Grip",
      "Blade Length": "250 mm"
    },
    description: "Razor sharp cocktail saw for rapid flush cutting, branch pruning, PVC pipe cutting, and fine joinery woodwork."
  },
  {
    id: 12,
    name: "Yorker Premium Garden Tool Set (4 Pcs)",
    brand: "Yorker",
    series: "Garden Tools",
    category: "handtools",
    price: 850,
    mrp: 1200,
    image: "assets/images/prod-garden-set.png",
    rating: 4.9,
    reviews: 140,
    badge: "Complete Kit",
    quickSpecs: ["4 Pc Tools", "Rust-Proof", "Soft Grip", "1 Yr Warranty"],
    specs: {
      "Included": "Trowel, Transplanter, Cultivator & Weeder",
      "Material": "Heavy Gauge Rust-Proof Coated Steel",
      "Handles": "Comfort Ergonomic Soft Rubber",
      "Warranty": "1 Year Yorker Guarantee"
    },
    description: "Complete 4-piece garden care kit designed for nursery work, soil loosening, transplantation, and weeding."
  },
  {
    id: 13,
    name: "Yorker Flower Cutter Eco Garden Pruner",
    brand: "Yorker",
    series: "Garden Tools",
    category: "handtools",
    price: 290,
    mrp: 420,
    image: "assets/images/prod-flower-cutter.png",
    rating: 4.7,
    reviews: 67,
    badge: "Eco Series",
    quickSpecs: ["Stainless Steel", "Safety Lock", "Volute Spring", "Clean Cut"],
    specs: {
      "Blade": "Stainless Steel Bypass Blades",
      "Lock": "Single Hand Safety Thumb Lock",
      "Spring": "High Tensile Volute Spring"
    },
    description: "Effortless clean pruning for rose bushes, bonsai, floral stems, and nursery shrubs without bruising the plant."
  },
  {
    id: 14,
    name: "Yorker Aluminium Spirit Level (Pro Series Magnetic) 24\"",
    brand: "Yorker",
    series: "Measuring Tools",
    category: "measuring",
    price: 590,
    mrp: 850,
    image: "assets/images/prod-spirit-level-pro.png",
    rating: 4.9,
    reviews: 123,
    badge: "Pro Magnetic",
    quickSpecs: ["600mm / 24\"", "Rare-Earth Magnets", "0.5mm/m Acc.", "3 Vials"],
    specs: {
      "Length": "600 mm (24 Inch)",
      "Magnets": "Milled Bottom with Powerful Rare-Earth Magnets",
      "Accuracy": "0.5 mm/m High Precision Shockproof Vials",
      "Vials": "Horizontal, Vertical & 45 Degree"
    },
    description: "Heavy-duty extruded aluminum frame spirit level with magnetic V-groove base for pipefitters, masons, and interior fabricators."
  },
  {
    id: 15,
    name: "Yorker High Performance Carbon Brushes (Set of 10)",
    brand: "Yorker",
    series: "Spares & Armatures",
    category: "spares",
    price: 220,
    mrp: 350,
    image: "assets/images/prod-carbon-brush.jpg",
    rating: 4.8,
    reviews: 205,
    badge: "OEM Spares",
    quickSpecs: ["Low Spark", "Electrolytic Graphite", "Set of 10", "Universal"],
    specs: {
      "Grade": "High Density Electrolytic Graphite",
      "Copper Wire": "High-Flex Pure Copper Shunt with Spring",
      "Compatibility": "Angle Grinders, Marble Cutters, Drills"
    },
    description: "Ultra-low spark, long-life carbon brushes protecting armatures and commutators from excessive heat wear."
  }
];

// Yorker Authorized Dealer Network
const DEALERS = [
  { state: "Delhi", city: "New Delhi", name: "Yorker Tools Flagship Centre", address: "5093, Gali Phatak Bans Wali, Sirkiwalan, Lal Kuan, Chawri Bazar, Delhi 110006", phone: "+91 99991 18454" },
  { state: "Delhi", city: "Old Delhi", name: "Lal Kuan Hardware & Machine Mart", address: "Shop 42, Hauz Qazi, Chawri Bazar, Delhi 110006", phone: "+91 98112 34567" },
  { state: "Haryana", city: "Faridabad", name: "NCR Power Tools & Hardware", address: "Plot 18, Bata Chowk, NIT Faridabad 121001", phone: "+91 98180 99234" },
  { state: "Uttar Pradesh", city: "Noida", name: "Noida Industrial Hardware Traders", address: "Sector 10 Industrial Area, Noida 201301", phone: "+91 98710 44521" },
  { state: "Maharashtra", city: "Mumbai", name: "Yorker West India Distribution Hub", address: "314 Yusuf Manzil, Byculla, Mumbai 400008", phone: "+91 85919 49488" },
  { state: "Gujarat", city: "Ahmedabad", name: "Gujarat Yorker Tools Mart", address: "Relief Road, Kalupur, Ahmedabad 380001", phone: "+91 98250 11988" },
  { state: "Karnataka", city: "Bengaluru", name: "Bangalore Power Tool Depot", address: "SP Road, Silver Jubilee Park Road, Bengaluru 560002", phone: "+91 94480 33210" }
];

// Cart & Wishlist State
let cart = JSON.parse(localStorage.getItem("yorker_cart")) || [
  { id: 1, name: "Yorker 10mm Electric Drill (L+R)", price: 1450, image: "assets/images/prod-drill-10mm.jpg", qty: 1 },
  { id: 2, name: "Yorker Angle Grinder FC-6100 (Googly Series)", price: 1850, image: "assets/images/prod-grinder-6100.jpg", qty: 1 }
];
let wishlist = JSON.parse(localStorage.getItem("yorker_wishlist")) || [3, 4];

// Elements
const cartDrawerOverlay = document.getElementById("cartDrawerOverlay");
const cartItemsContainer = document.getElementById("cartItemsList");
const cartBadge = document.getElementById("cartBadge");
const mobileCartBadge = document.getElementById("mobileCartBadge");
const wishlistBadge = document.getElementById("wishlistBadge");
const mobileWishlistBadge = document.getElementById("mobileWishlistBadge");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const shippingFill = document.getElementById("shippingFill");
const shippingText = document.getElementById("shippingText");
const productsGrid = document.getElementById("productsGrid");
const quickViewModal = document.getElementById("quickViewModal");
const dealerModal = document.getElementById("dealerModal");
const toastContainer = document.getElementById("toastContainer");

function formatINR(val) {
  return "₹" + val.toLocaleString("en-IN");
}

function saveCart() {
  localStorage.setItem("yorker_cart", JSON.stringify(cart));
  renderCart();
}

function saveWishlist() {
  localStorage.setItem("yorker_wishlist", JSON.stringify(wishlist));
  updateWishlistBadges();
}

function updateWishlistBadges() {
  const count = wishlist.length;
  if (wishlistBadge) wishlistBadge.textContent = count;
  if (mobileWishlistBadge) mobileWishlistBadge.textContent = count;
}

function toggleWishlist(id, btnElement) {
  const index = wishlist.indexOf(id);
  const prod = PRODUCTS.find(p => p.id === id);
  if (index > -1) {
    wishlist.splice(index, 1);
    if (btnElement) btnElement.classList.remove("active");
    showToast(`Removed from Wishlist`);
  } else {
    wishlist.push(id);
    if (btnElement) btnElement.classList.add("active");
    showToast(`Saved to Wishlist: ${prod ? prod.name : ''}`);
    
    // GSAP heart pop animation
    if (window.gsap && btnElement) {
      gsap.fromTo(btnElement, { scale: 0.7 }, { scale: 1.25, duration: 0.25, yoyo: true, repeat: 1, ease: "back.out(2)" });
    }
  }
  saveWishlist();
}

// Render Products with Quick Specs & Badges
let currentCategory = "all";
let currentSort = "featured";

function renderProducts(categoryFilter = currentCategory, sortBy = currentSort) {
  currentCategory = categoryFilter;
  currentSort = sortBy;
  if (!productsGrid) return;

  let filtered = currentCategory === "all" 
    ? [...PRODUCTS] 
    : PRODUCTS.filter(p => p.category === currentCategory || p.series.toLowerCase().includes(currentCategory.toLowerCase()));

  // Sorting
  if (currentSort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (currentSort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  productsGrid.innerHTML = filtered.map(p => {
    const isWishlisted = wishlist.includes(p.id);
    const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);

    return `
      <div class="product-card" data-id="${p.id}">
        <div class="product-badge-group">
          <span class="product-badge">${p.badge}</span>
        </div>
        <button class="wishlist-btn-card ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${p.id}, this)" title="Save to wishlist" aria-label="Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
        <div class="product-img-box">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <button class="quick-view-btn" onclick="openQuickView(${p.id})">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:-2px;margin-right:4px;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            Quick View
          </button>
        </div>
        <div class="product-info">
          <div class="product-brand">${p.series}</div>
          <h4 class="product-title" title="${p.name}">${p.name}</h4>
          
          <div class="quick-specs-row">
            ${(p.quickSpecs || []).slice(0, 3).map(s => `<span class="spec-chip">${s}</span>`).join("")}
          </div>

          <div class="product-rating">
            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            <span class="rating-count">(${p.reviews} verified reviews)</span>
          </div>
          
          <div class="product-price-row">
            <span class="product-price">${formatINR(p.price)}</span>
            <span class="product-mrp">${formatINR(p.mrp)}</span>
            <span class="discount-pill">${discount}% OFF</span>
          </div>

          <div class="card-action-btns">
            <button class="add-to-cart-btn" onclick="addToCart(${p.id})">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              Add
            </button>
            <button class="buy-now-card-btn" onclick="buyNow(${p.id})">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // GSAP Entrance Animation for Product Cards (Safe fromTo)
  if (window.gsap) {
    try {
      gsap.fromTo(".product-card", 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: "power2.out" }
      );
    } catch(e) {
      document.querySelectorAll(".product-card").forEach(c => c.style.opacity = 1);
    }
  } else {
    document.querySelectorAll(".product-card").forEach(c => c.style.opacity = 1);
  }
}

function buyNow(id) {
  addToCart(id, 1);
  setTimeout(() => {
    proceedToCheckout();
  }, 400);
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartBadge) cartBadge.textContent = totalItems;
  if (mobileCartBadge) mobileCartBadge.textContent = totalItems;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  if (cartSubtotalEl) cartSubtotalEl.textContent = formatINR(subtotal);

  const freeThreshold = 999;
  if (shippingFill && shippingText) {
    if (subtotal >= freeThreshold) {
      shippingFill.style.width = "100%";
      shippingText.innerHTML = `<strong>🎉 Bharat Special!</strong> You have unlocked Free Nationwide Shipping!`;
    } else {
      const pct = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
      shippingFill.style.width = pct + "%";
      const remaining = freeThreshold - subtotal;
      shippingText.innerHTML = `Add <strong>${formatINR(remaining)}</strong> more for <strong>FREE Pan-India Delivery</strong>!`;
    }
  }

  if (!cartItemsContainer) return;
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <h4>Your Yorker Cart is Empty</h4>
        <p style="margin-top:6px;font-size:13px;">Add durable Yorker power tools or abrasives to get started.</p>
        <button class="btn btn-primary" style="margin-top:16px;" onclick="closeCart();">Explore Yorker Products</button>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">${formatINR(item.price)}</div>
        <div class="cart-qty-row">
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
          <span class="cart-remove-btn" onclick="removeFromCart(${item.id})">Remove</span>
        </div>
      </div>
    </div>
  `).join("");
}

function addToCart(productId, qty = 1) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.image,
      qty: qty
    });
  }
  saveCart();
  showToast(`Added "${prod.name}" to cart!`);
  openCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    saveCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function openCart() {
  if (cartDrawerOverlay) cartDrawerOverlay.classList.add("open");
}
function closeCart() {
  if (cartDrawerOverlay) cartDrawerOverlay.classList.remove("open");
}

function openQuickView(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p || !quickViewModal) return;

  document.getElementById("qvImg").src = p.image;
  document.getElementById("qvBrand").textContent = p.series + " • Yorker Tools Centre Delhi";
  document.getElementById("qvTitle").textContent = p.name;
  document.getElementById("qvPrice").textContent = formatINR(p.price);
  document.getElementById("qvDesc").textContent = p.description;

  const specsList = document.getElementById("qvSpecs");
  specsList.innerHTML = Object.entries(p.specs).map(([k, v]) => `
    <li><span>${k}</span><strong>${v}</strong></li>
  `).join("");

  document.getElementById("qvAddToCartBtn").onclick = () => {
    const qty = parseInt(document.getElementById("qvQtyInput").value) || 1;
    addToCart(p.id, qty);
    closeQuickView();
  };

  quickViewModal.classList.add("open");
}
function closeQuickView() {
  if (quickViewModal) quickViewModal.classList.remove("open");
}

function openDealerModal() {
  if (dealerModal) {
    dealerModal.classList.add("open");
    renderDealers();
  }
}
function closeDealerModal() {
  if (dealerModal) dealerModal.classList.remove("open");
}
function renderDealers(query = "") {
  const container = document.getElementById("dealerListContainer");
  if (!container) return;

  const q = query.toLowerCase().trim();
  const filtered = DEALERS.filter(d => 
    d.city.toLowerCase().includes(q) || 
    d.state.toLowerCase().includes(q) || 
    d.name.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    container.innerHTML = `<p style="padding:20px;text-align:center;color:#64748b;">No outlets found for "${query}". Call our Chawri Bazar Delhi Head Office directly at +91 99991 18454.</p>`;
    return;
  }

  container.innerHTML = filtered.map(d => `
    <div style="background:#f8fafc;padding:16px;border-radius:10px;border:1px solid #e2e8f0;margin-bottom:12px;transition:var(--transition);" onmouseover="this.style.borderColor='#cbd5e1'" onmouseout="this.style.borderColor='#e2e8f0'">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong style="color:#0f172a;font-size:15px;font-family:var(--font-display);">${d.name}</strong>
        <span style="background:#fff1f2;color:#d32f2f;font-size:11px;font-weight:800;padding:2px 8px;border-radius:4px;">${d.city}, ${d.state}</span>
      </div>
      <p style="font-size:13px;color:#475569;margin-bottom:8px;">📍 ${d.address}</p>
      <a href="tel:${d.phone.replace(/[^0-9]/g, '')}" style="color:#d32f2f;font-weight:700;font-size:13px;display:inline-flex;align-items:center;gap:4px;">📞 Call Store: ${d.phone}</a>
    </div>
  `).join("");
}

function showToast(message) {
  if (!toastContainer) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
    <span>${message}</span>
  `;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Hero Slider with GSAP Transition
let currentSlide = 0;
const totalSlides = 3;
let slideInterval;

function setSlide(index) {
  const slider = document.getElementById("heroSlider");
  const dots = document.querySelectorAll(".hero-slider-section .dot");
  if (!slider) return;

  currentSlide = (index + totalSlides) % totalSlides;
  slider.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });

  // GSAP slide text pop
  if (window.gsap) {
    const activeSlide = slider.children[currentSlide];
    if (activeSlide) {
      const title = activeSlide.querySelector(".slide-title-compact");
      const tag = activeSlide.querySelector(".slide-tag");
      if (title) gsap.fromTo(title, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
      if (tag) gsap.fromTo(tag, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.5)" });
    }
  }
}

function nextSlide() { setSlide(currentSlide + 1); }
function prevSlide() { setSlide(currentSlide - 1); }

function startSlider() {
  slideInterval = setInterval(nextSlide, 5500);
}
function pauseSlider() {
  clearInterval(slideInterval);
}

// Predictive Live Search
function setupSearch() {
  const searchInput = document.getElementById("siteSearchInput");
  const suggestionsBox = document.getElementById("searchSuggestions");
  if (!searchInput || !suggestionsBox) return;

  searchInput.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase().trim();
    if (val.length < 2) {
      suggestionsBox.style.display = "none";
      return;
    }

    const matches = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(val) || 
      p.category.toLowerCase().includes(val) || 
      p.series.toLowerCase().includes(val) ||
      (p.quickSpecs || []).some(s => s.toLowerCase().includes(val))
    ).slice(0, 5);

    if (matches.length === 0) {
      suggestionsBox.innerHTML = `<div style="padding:14px;font-size:13px;color:#64748b;">No products found for "${val}"</div>`;
    } else {
      suggestionsBox.innerHTML = matches.map(m => `
        <div onclick="openQuickView(${m.id}); document.getElementById('searchSuggestions').style.display='none';" 
             style="display:flex;align-items:center;gap:12px;padding:12px 16px;cursor:pointer;border-bottom:1px solid #f1f5f9;transition:background 0.2s ease;"
             onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='white'">
          <img src="${m.image}" alt="${m.name}" style="width:40px;height:40px;object-fit:contain;background:#f1f5f9;border-radius:6px;padding:4px;border:1px solid #e2e8f0;">
          <div style="flex:1;">
            <div style="font-size:13.5px;font-weight:700;color:#0f172a;font-family:var(--font-display);">${m.name}</div>
            <div style="font-size:12px;color:#64748b;">${m.series}</div>
          </div>
          <div style="font-size:13.5px;color:#d32f2f;font-weight:800;font-family:var(--font-display);">${formatINR(m.price)}</div>
        </div>
      `).join("");
    }
    suggestionsBox.style.display = "block";
  });

  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
      suggestionsBox.style.display = "none";
    }
  });
}

function proceedToCheckout() {
  if (cart.length === 0) {
    alert("Your Yorker cart is empty!");
    return;
  }
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  alert(`Thank you for choosing Yorker Tools Centre!\n\nOrder Summary:\nTotal Items: ${cart.length}\nOrder Amount: ${formatINR(subtotal)}\nFree Pan-India Delivery Unlocked!\n\nOrder dispatched from Yorker Tools Centre Delhi (5093, Chawri Bazar, Lal Kuan, Delhi 110006).\nPhone: +91 99991 18454\nEmail: Sales@yorkertoolscentre.com`);
  cart = [];
  saveCart();
  closeCart();
}

function toggleMobileMenu() {
  const nav = document.getElementById("siteNav");
  const overlay = document.getElementById("mobileNavOverlay");
  if (nav) {
    const isOpen = nav.classList.toggle("open");
    if (overlay) overlay.classList.toggle("open", isOpen);
    document.body.classList.toggle("menu-locked", isOpen);
  }
}

function closeMobileMenu() {
  const nav = document.getElementById("siteNav");
  const overlay = document.getElementById("mobileNavOverlay");
  if (nav) nav.classList.remove("open");
  if (overlay) overlay.classList.remove("open");
  document.body.classList.remove("menu-locked");
}

function setActiveBottomNav(btn) {
  document.querySelectorAll(".bottom-nav-item").forEach(item => item.classList.remove("active"));
  if (btn) btn.classList.add("active");
}

function toggleSubmenu(e, btn) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  const parentItem = btn.closest(".nav-item");
  if (!parentItem) return;
  const isExpanded = parentItem.classList.toggle("submenu-open");
  btn.setAttribute("aria-expanded", isExpanded ? "true" : "false");
}

// Touch swipe support for Hero Slider on mobile devices
function setupSliderTouch() {
  const sliderSection = document.querySelector(".hero-slider-section");
  if (!sliderSection) return;

  let startX = 0;
  let startY = 0;
  let isSwiping = false;

  sliderSection.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isSwiping = true;
      pauseSlider();
    }
  }, { passive: true });

  sliderSection.addEventListener("touchend", (e) => {
    if (!isSwiping || e.changedTouches.length === 0) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = startX - endX;
    const diffY = startY - endY;

    // Detect horizontal swipe if deltaX > deltaY
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      if (diffX > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    isSwiping = false;
    startSlider();
  }, { passive: true });
}

// GSAP Animations & Typography Orchestration
function initGSAPAnimations() {
  if (typeof gsap === "undefined") {
    // Fallback if GSAP is blocked or offline
    const countStats = [
      { id: "statCustomers", text: "50,000+" },
      { id: "statExperience", text: "15+ Years" },
      { id: "statProducts", text: "500+" }
    ];
    countStats.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) el.textContent = s.text;
    });
    return;
  }

  try {
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      // Section Titles & Subtitles Reveal
      gsap.utils.toArray(".section-title, .intro-desc").forEach(elem => {
        gsap.fromTo(elem, 
          { opacity: 0, y: 25 },
          {
            scrollTrigger: {
              trigger: elem,
              start: "top 90%",
              toggleActions: "play none none none"
            },
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out"
          }
        );
      });

      // Category Cards Scroll Stagger
      gsap.fromTo(".category-card", 
        { opacity: 0, y: 25 },
        {
          scrollTrigger: {
            trigger: ".categories-grid",
            start: "top 88%",
            toggleActions: "play none none none"
          },
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out"
        }
      );

      // Animated Numbers Counter for Stats
      const countStats = [
        { id: "statCustomers", target: 50000, suffix: "+" },
        { id: "statExperience", target: 15, suffix: "+ Years" },
        { id: "statProducts", target: 500, suffix: "+" }
      ];

      countStats.forEach(item => {
        const el = document.getElementById(item.id);
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            toggleActions: "play none none none"
          },
          val: item.target,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.floor(obj.val).toLocaleString("en-IN") + item.suffix;
          }
        });
      });
    }
  } catch (e) {
    console.warn("GSAP init error:", e);
  }
}

// Initializer
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  updateWishlistBadges();
  startSlider();
  setupSliderTouch();
  setupSearch();

  // Sort dropdown
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      renderProducts(currentCategory, e.target.value);
    });
  }

  // Filter Buttons
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.category);
    });
  });

  // Slider Pause on Hover
  const sliderSection = document.querySelector(".hero-slider-section");
  if (sliderSection) {
    sliderSection.addEventListener("mouseenter", pauseSlider);
    sliderSection.addEventListener("mouseleave", startSlider);
  }

  // Dealer Search
  const dealerSearchInput = document.getElementById("dealerSearchInput");
  if (dealerSearchInput) {
    dealerSearchInput.addEventListener("input", (e) => {
      renderDealers(e.target.value);
    });
  }

  // Initialize GSAP
  setTimeout(initGSAPAnimations, 100);
});
