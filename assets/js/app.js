/**
 * Yorker Tools Centre - Premium Web Application & GSAP Controller
 * Bharat ka viswas, मजबूत टूल्स के साथ
 * (Product catalog loaded from assets/js/products.js)
 */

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

// Render Products with Quick Specs, Badges, Search & Pagination
let currentCategory = "all";
let currentSort = "featured";
let catalogSearchQuery = "";
let visibleLimit = 24;
const PAGE_STEP = 24;

function matchesCategory(p, cat) {
  if (!cat || cat === "all") return true;
  const raw = cat.toLowerCase();
  if (raw === "wishlist") return wishlist.includes(p.id);
  const target = raw === "agriculture" ? "gardening" : raw;
  if (p.category && p.category.toLowerCase() === target) return true;
  if (p.categorySlugs && p.categorySlugs.some(s => s.toLowerCase() === target)) return true;
  if (p.series && p.series.toLowerCase().includes(target)) return true;
  return false;
}

const PAGE_META = {
  "home": { nav: "home", title: "Yorker Tools Centre – Power Tools & Hand Tools Manufacturer in Delhi", label: "Home", desc: "" },
  "all": { nav: "power-tools", title: "All 316 Tools Catalog | Yorker Tools Centre", label: "All Tools", desc: "Browse our complete industrial catalog of power tools, cordless machines, measuring instruments, spirit levels, hand tools, gardening tools, and spares." },
  "power-tools": { nav: "power-tools", title: "Power Tools | Yorker Tools Centre", label: "Power Tools", desc: "Heavy-duty drills, angle grinders, marble cutters, rotary hammers & blowers across Pro, Gold, and Googly Series." },
  "yorker-pro-series": { nav: "power-tools", title: "Yorker Pro Series | Yorker Tools Centre", label: "Yorker Pro Series", desc: "High-torque professional grade industrial power tools engineered for continuous jobsite workloads." },
  "yorker-gold-series": { nav: "power-tools", title: "Yorker Gold Series | Yorker Tools Centre", label: "Yorker Gold Series", desc: "Premium Yorker Gold Series grinders, marble cutters, heat guns, and factory direct machines." },
  "yorker-googly-series": { nav: "power-tools", title: "Yorker Googly Series | Yorker Tools Centre", label: "Yorker Googly Series", desc: "Best-selling Googly Series angle grinders, drills, and rotary hammers built for rugged daily construction use." },
  "cordless": { nav: "cordless", title: "21V Cordless Power Tools | Yorker Tools Centre", label: "Cordless Tools", desc: "Brushless 21V lithium-ion cordless drills, impact wrenches, angle grinders, blowers, and tile vibrators." },
  "diamond-blades": { nav: "power-tools", title: "Diamond Saw Blades | Yorker Tools Centre", label: "Diamond Saw Blades", desc: "Super thin turbo, zero-chipping, glass cutting, cup wheels & concrete diamond blades." },
  "tct-blades": { nav: "power-tools", title: "TCT Saw Blades | Yorker Tools Centre", label: "TCT Saw Blades", desc: "Tungsten carbide-tipped circular saw blades for clean timber, plywood, and aluminium cutting." },
  "abrasives": { nav: "power-tools", title: "Abrasives & Cut Off Wheels | Yorker Tools Centre", label: "Abrasives", desc: "Ultra-fast cut-off wheels, zirconia flap discs, polishing pads, and grinding wheels." },
  "measuring": { nav: "measuring", title: "Measuring Tapes & Laser Distance Meters | Yorker Tools Centre", label: "Measuring Tapes & Meters", desc: "Pocket measuring tapes, fiberglass open-reel tapes, and LDM-50 / LDM-120 digital laser distance meters." },
  "spirit-level": { nav: "spirit-level", title: "Spirit Levels (Pro, PVC & Magnetic) | Yorker Tools Centre", label: "Spirit Levels", desc: "Pro Aluminium Magnetic & Non-Magnetic levels, Yorker PVC levels, and Imported Magnetic Compass levels." },
  "handtools": { nav: "handtools", title: "Hand Tools | Yorker Tools Centre", label: "Hand Tools", desc: "Screwdrivers, pliers, wire strippers, hammers, pipe wrenches, bolt cutters, hacksaw frames, files & wall scrapers." },
  "gardening": { nav: "gardening", title: "Gardening Tools | Yorker Tools Centre", label: "Gardening Tools", desc: "Flower cutters, secateurs, lever spray guns, folding & holster pruning saws, grass cutter blades & garden kits (GT01–GT18)." },
  "accessories": { nav: "accessories", title: "Power Tools Accessories & Bits | Yorker Tools Centre", label: "Accessories & Bits", desc: "SDS drill bits, hinges hole saws, diamond core bits, power bits, nut runners & saw chains." },
  "spares": { nav: "accessories", title: "Spares & Armatures | Yorker Tools Centre", label: "Spares & Armatures", desc: "Genuine Yorker armatures, carbon brushes, switches, and replacement internals." },
  "other-brands": { nav: "accessories", title: "Other Partner Brands | Yorker Tools Centre", label: "Other Brands", desc: "Genuine Gentleman, D-Wall, Snick, and Third Eye partner industrial tools & cutters." },
  "wishlist": { nav: "home", title: "Saved Wishlist | Yorker Tools Centre", label: "Saved Wishlist", desc: "Your shortlisted Yorker tools ready for cart checkout or wholesale quotation." },
  "search": { nav: "home", title: "Search Results | Yorker Tools Centre", label: "Search Results", desc: "Matching tools across the complete Yorker Tools Centre catalog." },
  "about": { nav: "about", title: "About Us | Yorker Tools Centre", label: "About Us", desc: "15+ years of trusted manufacturing and pan-India distribution from Chawri Bazar, New Delhi." },
  "dealers": { nav: "dealers", title: "Authorized Dealers & Outlets | Yorker Tools Centre", label: "Authorized Dealers", desc: "Locate official Yorker outlets and wholesale distribution hubs across India." },
  "contact": { nav: "contact", title: "Contact Us | Yorker Tools Centre", label: "Contact Us", desc: "Get in touch with our Chawri Bazar Delhi headquarters for direct wholesale, bulk orders, and support." },
  "careers": { nav: "careers", title: "Careers at Yorker Tools Centre", label: "Careers", desc: "Explore open roles and apply to join our growing Delhi & pan-India hardware team." }
};

const SUBFILTER_LABELS = {
  "wishlist": "Saved Wishlist",
  "yorker-pro-series": "Yorker Pro Series",
  "yorker-gold-series": "Yorker Gold Series",
  "yorker-googly-series": "Yorker Googly Series",
  "googly series": "Yorker Googly Series"
};

let currentPageKey = "home";

function getPageMeta(pageKey) {
  const norm = (pageKey || "home").toLowerCase();
  const mapped = norm === "agriculture" ? "gardening" : (norm === "googly series" ? "yorker-googly-series" : norm);
  return { key: mapped, meta: PAGE_META[mapped] || PAGE_META["all"] };
}

function updateActiveNavLink(navKey) {
  document.querySelectorAll("#siteNav .nav-item").forEach(li => {
    const isMatch = (li.dataset.nav || "").toLowerCase() === navKey;
    li.classList.toggle("active", isMatch);
    const link = li.querySelector(".nav-link");
    if (link) {
      if (isMatch) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  });
  document.querySelectorAll(".mobile-bottom-nav .bottom-nav-item").forEach(item => {
    const key = item.dataset.bottomNav;
    if (!key) return;
    item.classList.toggle("active", key === navKey || (navKey === "all" && key === "all") || (navKey === "wishlist" && key === "wishlist"));
  });
}

function setSectionHidden(id, isHidden) {
  const el = document.getElementById(id);
  if (el) el.hidden = isHidden;
}

function navigateTo(pageKey, e = null, options = {}) {
  if (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return true;
    e.preventDefault();
  }

  closeMobileMenu();
  const suggestionsBox = document.getElementById("searchSuggestions");
  if (suggestionsBox) suggestionsBox.style.display = "none";
  if (document.activeElement && document.activeElement.closest(".site-nav")) {
    document.activeElement.blur();
  }

  const { key, meta } = getPageMeta(pageKey);
  currentPageKey = key;

  const isHome = key === "home";
  const isAbout = key === "about";
  const isDealers = key === "dealers";
  const isContact = key === "contact";
  const isCareers = key === "careers";
  const isCatalogPage = !isHome && !isAbout && !isDealers && !isContact && !isCareers;

  // Toggle visibility of page containers so every page renders independently
  setSectionHidden("homeHeroSection", !isHome);
  setSectionHidden("homeFeaturesSection", !(isHome || isAbout));
  setSectionHidden("about", !(isHome || isAbout));
  setSectionHidden("categories", !isHome);
  setSectionHidden("products", !(isHome || isCatalogPage));
  setSectionHidden("homeCtaBanner", isDealers || isContact || isCareers);

  setSectionHidden("pageHeaderBanner", isHome);
  setSectionHidden("dealersPage", !isDealers);
  setSectionHidden("contactPage", !isContact);
  setSectionHidden("careersPage", !isCareers);

  // Page Header Banner content
  if (!isHome) {
    const bc = document.getElementById("pageBreadcrumbCurrent");
    const titleEl = document.getElementById("pageHeaderTitle");
    const descEl = document.getElementById("pageHeaderDesc");
    const searchQ = (options.query || "").trim();
    if (key === "search" && searchQ) {
      if (bc) bc.textContent = `Search: "${searchQ}"`;
      if (titleEl) titleEl.textContent = `Search Results for "${searchQ}"`;
      if (descEl) descEl.textContent = meta.desc;
    } else {
      if (bc) bc.textContent = meta.label;
      if (titleEl) titleEl.textContent = meta.label;
      if (descEl) descEl.textContent = meta.desc;
    }
  }

  document.title = meta.title;
  updateActiveNavLink(isCatalogPage ? (PAGE_META[key]?.nav || "all") : meta.nav);

  if (isHome) {
    catalogSearchQuery = "";
    const inlineInput = document.getElementById("catalogSearchInput");
    if (inlineInput) inlineInput.value = "";
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.category === "all");
    });
    renderProducts("all", currentSort, true);
  } else if (isCatalogPage) {
    if (key === "search") {
      catalogSearchQuery = (options.query || "").trim();
      const inlineInput = document.getElementById("catalogSearchInput");
      if (inlineInput) inlineInput.value = catalogSearchQuery;
      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === "all");
      });
      renderProducts("all", currentSort, true);
    } else {
      if (!options.keepSearch) {
        catalogSearchQuery = "";
        const inlineInput = document.getElementById("catalogSearchInput");
        if (inlineInput) inlineInput.value = "";
      }
      const catArg = key;
      let matchedPill = false;
      document.querySelectorAll(".filter-btn").forEach(btn => {
        const isMatch = btn.dataset.category.toLowerCase() === catArg.toLowerCase();
        btn.classList.toggle("active", isMatch);
        if (isMatch) matchedPill = true;
      });
      if (!matchedPill && catArg.includes("yorker-") && catArg.includes("-series")) {
        const ptBtn = document.querySelector('.filter-btn[data-category="power-tools"]');
        if (ptBtn) ptBtn.classList.add("active");
      }
      renderProducts(catArg, currentSort, true);
    }
  } else if (isDealers) {
    const dpInput = document.getElementById("dealerPageSearchInput");
    if (dpInput) dpInput.value = "";
    renderDealers("");
  } else if (isAbout) {
    const statEls = [
      { id: "statCustomers", text: "50,000+" },
      { id: "statExperience", text: "15+" },
      { id: "statProducts", text: "500+" }
    ];
    statEls.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) el.textContent = s.text;
    });
  }

  // Reveal elements immediately cleanly if GSAP hasn't animated them yet
  document.querySelectorAll(".section-title, .intro-desc, .category-card").forEach(el => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });

  if (!options.skipPushState && window.history && window.history.pushState) {
    let url = window.location.pathname;
    if (key === "search" && options.query) {
      url += `?page=search&q=${encodeURIComponent(options.query)}`;
    } else if (key !== "home") {
      url += `?page=${encodeURIComponent(key)}`;
    }
    if (window.location.pathname + window.location.search !== url) {
      window.history.pushState({ page: key, query: options.query || "" }, "", url);
    }
  }

  if (!options.skipScroll) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  return false;
}

function filterBy(cat) {
  navigateTo(cat || "all");
}

function openWishlistView() {
  closeMobileMenu();
  if (wishlist.length === 0) {
    showToast("Your wishlist is empty — tap ❤️ on any tool to save it!");
    navigateTo("all");
    return;
  }
  navigateTo("wishlist");
  showToast(`Showing ${wishlist.length} saved item${wishlist.length > 1 ? "s" : ""} in your Wishlist`);
}

function matchesQuery(p, q) {
  if (!q) return true;
  const term = q.toLowerCase();
  if (p.name.toLowerCase().includes(term)) return true;
  if (p.series && p.series.toLowerCase().includes(term)) return true;
  if (p.category && p.category.toLowerCase().includes(term)) return true;
  if ((p.quickSpecs || []).some(s => String(s).toLowerCase().includes(term))) return true;
  if (p.specTable && p.specTable.rows) {
    if (p.specTable.rows.some(r => r.some(cell => String(cell).toLowerCase().includes(term)))) return true;
  }
  return false;
}

function updateFilterTabCounts() {
  document.querySelectorAll("#catalogFilterTabs .filter-btn").forEach(btn => {
    const cat = btn.dataset.category;
    const count = cat === "all" ? PRODUCTS.length : PRODUCTS.filter(p => matchesCategory(p, cat)).length;
    const baseLabel = btn.dataset.label || btn.textContent.trim();
    btn.dataset.label = baseLabel;
    btn.innerHTML = `${baseLabel}<span class="filter-count-pill">${count}</span>`;
  });
}

function loadMoreProducts() {
  visibleLimit += PAGE_STEP;
  renderProducts(currentCategory, currentSort, false);
}

function showAllProducts() {
  visibleLimit = PRODUCTS.length + 50;
  renderProducts(currentCategory, currentSort, false);
}

function renderProducts(categoryFilter = currentCategory, sortBy = currentSort, resetLimit = true) {
  currentCategory = categoryFilter;
  currentSort = sortBy;
  if (resetLimit) {
    visibleLimit = PAGE_STEP;
  }
  if (!productsGrid) return;

  let filtered = PRODUCTS.filter(p => matchesCategory(p, currentCategory) && matchesQuery(p, catalogSearchQuery));

  // Sorting
  if (currentSort === "price-low") {
    filtered.sort((a, b) => (a.price || 999999) - (b.price || 999999));
  } else if (currentSort === "price-high") {
    filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
  } else if (currentSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (currentSort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  const visibleItems = filtered.slice(0, visibleLimit);
  const countEl = document.getElementById("catalogCountText");
  if (countEl) {
    const activeLabel = SUBFILTER_LABELS[(currentCategory || "").toLowerCase()];
    const resetLink = activeLabel
      ? ` in <strong>${activeLabel}</strong> • <a href="javascript:void(0)" onclick="resetCatalogFilters()" style="color:var(--primary);text-decoration:underline;">Show All</a>`
      : "";
    if (filtered.length === 0) {
      countEl.innerHTML = `No products matched your filter. <a href="javascript:void(0)" onclick="resetCatalogFilters()" style="color:var(--primary);text-decoration:underline;">Reset filters</a>`;
    } else {
      countEl.innerHTML = `Showing <span>1–${visibleItems.length}</span> of <span>${filtered.length}</span> Yorker tools${resetLink}`;
    }
  }

  if (visibleItems.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:48px 20px;background:var(--bg-subtle);border-radius:var(--radius-lg);border:1px solid var(--border);">
        <h3 style="font-family:var(--font-display);margin-bottom:8px;">No matching tools found</h3>
        <p style="color:var(--text-muted);font-size:14px;margin-bottom:16px;">Try another keyword or clear your category filter.</p>
        <button class="btn btn-primary" onclick="resetCatalogFilters()">Show All ${PRODUCTS.length} Products</button>
      </div>
    `;
  } else {
    productsGrid.innerHTML = visibleItems.map(p => {
      const isWishlisted = wishlist.includes(p.id);
      const qvQty = document.getElementById("qvQtyInput");
  if (qvQty) qvQty.value = 1;

  const hasPrice = p.price && p.price > 0;
      const discount = hasPrice && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
      const waText = encodeURIComponent(`Hello Yorker Tools Centre, please share wholesale price & availability for: ${p.name}`);

      const priceHtml = hasPrice
        ? `<div class="product-price-row">
             <span class="product-price">${formatINR(p.price)}</span>
             ${p.mrp > p.price ? `<span class="product-mrp">${formatINR(p.mrp)}</span>` : ""}
             ${discount > 0 ? `<span class="discount-pill">${discount}% OFF</span>` : ""}
           </div>`
        : `<div class="product-price-row">
             <span class="wholesale-price-tag">Wholesale Quote</span>
             <span class="wholesale-sub-note">Factory Direct</span>
           </div>`;

      const actionHtml = hasPrice
        ? `<div class="card-action-btns">
             <button class="add-to-cart-btn" onclick="addToCart(${p.id})">
               <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
               Add
             </button>
             <button class="buy-now-card-btn" onclick="buyNow(${p.id})">
               Buy Now
             </button>
           </div>`
        : `<div class="card-action-btns">
             <button class="add-to-cart-btn" onclick="openQuickView(${p.id})">
               View Specs
             </button>
             <a class="enquire-card-btn" href="https://wa.me/919999118454?text=${waText}" target="_blank" rel="noopener">
               Enquire
             </a>
           </div>`;

      return `
        <div class="product-card" data-id="${p.id}">
          <div class="product-badge-group">
            <span class="product-badge">${p.badge}</span>
          </div>
          <button class="wishlist-btn-card ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${p.id}, this)" title="Save to wishlist" aria-label="Wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          </button>
          <div class="product-img-box" onclick="openQuickView(${p.id})" style="cursor:pointer;">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
            <button class="quick-view-btn" onclick="event.stopPropagation(); openQuickView(${p.id})">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:-2px;margin-right:4px;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              Quick View
            </button>
          </div>
          <div class="product-info">
            <div class="product-brand">${p.series}</div>
            <h4 class="product-title" title="${p.name}" onclick="openQuickView(${p.id})" style="cursor:pointer;">${p.name}</h4>
            
            <div class="quick-specs-row">
              ${(p.quickSpecs || []).slice(0, 3).map(s => `<span class="spec-chip">${s}</span>`).join("")}
            </div>

            <div class="product-rating">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              <span class="rating-count">(${p.reviews} verified)</span>
            </div>
            
            ${priceHtml}
            ${actionHtml}
          </div>
        </div>
      `;
    }).join("");
  }

  // Render Pagination Controls
  const paginationEl = document.getElementById("productsPagination");
  if (paginationEl) {
    const remaining = filtered.length - visibleItems.length;
    if (remaining > 0) {
      paginationEl.innerHTML = `
        <button class="load-more-btn" onclick="loadMoreProducts()">Load More Tools (+${Math.min(PAGE_STEP, remaining)} of ${remaining} remaining)</button>
        <button class="show-all-btn" onclick="showAllProducts()">Show All ${filtered.length} Tools</button>
      `;
    } else if (filtered.length > PAGE_STEP) {
      paginationEl.innerHTML = `<span style="font-size:13px;color:var(--text-muted);font-weight:600;">Showing all ${filtered.length} products in this view</span>`;
    } else {
      paginationEl.innerHTML = "";
    }
  }

  // Fast GSAP Entrance Animation for Product Cards (capped stagger)
  const cards = document.querySelectorAll(".product-card");
  if (window.gsap && cards.length > 0) {
    try {
      gsap.fromTo(cards,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.3, stagger: { amount: 0.25 }, ease: "power2.out", clearProps: "transform" }
      );
    } catch (e) {
      cards.forEach(c => c.style.opacity = 1);
    }
  } else {
    cards.forEach(c => c.style.opacity = 1);
  }
}

function resetCatalogFilters() {
  if (currentPageKey !== "home") {
    navigateTo("all");
  } else {
    catalogSearchQuery = "";
    const inlineInput = document.getElementById("catalogSearchInput");
    if (inlineInput) inlineInput.value = "";
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.category === "all");
    });
    renderProducts("all", currentSort, true);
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

  const qvQty = document.getElementById("qvQtyInput");
  if (qvQty) qvQty.value = 1;

  const hasPrice = p.price && p.price > 0;
  document.getElementById("qvImg").src = p.image;
  document.getElementById("qvBrand").textContent = p.series + " • Yorker Tools Centre Delhi";
  document.getElementById("qvTitle").textContent = p.name;
  document.getElementById("qvPrice").textContent = hasPrice ? formatINR(p.price) : "Wholesale Price on Request";
  document.getElementById("qvDesc").textContent = p.description;

  const specsList = document.getElementById("qvSpecs");
  specsList.innerHTML = Object.entries(p.specs || {}).map(([k, v]) => `
    <li><span>${k}</span><strong>${v}</strong></li>
  `).join("");

  const tableContainer = document.getElementById("qvTableContainer");
  if (tableContainer) {
    if (p.specTable && p.specTable.headers && p.specTable.rows && p.specTable.rows.length > 0) {
      tableContainer.innerHTML = `
        <div class="qv-table-wrap">
          <table class="qv-spec-table">
            <thead>
              <tr>${p.specTable.headers.map(h => `<th>${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${p.specTable.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else {
      tableContainer.innerHTML = "";
    }
  }

  const cartActions = document.getElementById("qvCartActions");
  const quoteActions = document.getElementById("qvQuoteActions");
  if (hasPrice) {
    if (cartActions) cartActions.style.display = "flex";
    if (quoteActions) quoteActions.style.display = "none";
    document.getElementById("qvAddToCartBtn").onclick = () => {
      const qty = parseInt(document.getElementById("qvQtyInput").value) || 1;
      addToCart(p.id, qty);
      closeQuickView();
    };
  } else {
    if (cartActions) cartActions.style.display = "none";
    if (quoteActions) quoteActions.style.display = "flex";
    const waBtn = document.getElementById("qvWhatsappBtn");
    const offLink = document.getElementById("qvOfficialLink");
    if (waBtn) {
      const msg = encodeURIComponent(`Hello Yorker Tools Centre, I want wholesale quote & dealer pricing for: ${p.name}`);
      waBtn.href = `https://wa.me/919999118454?text=${msg}`;
    }
    if (offLink) {
      offLink.href = p.permalink || "https://yorkertoolscentre.com/";
      offLink.style.display = p.permalink ? "inline-flex" : "none";
    }
  }

  quickViewModal.classList.add("open");
}
function closeQuickView() {
  if (quickViewModal) quickViewModal.classList.remove("open");
}

function openDealerModal() {
  navigateTo("dealers");
}
function closeDealerModal() {
  if (dealerModal) dealerModal.classList.remove("open");
}
function renderDealers(query = "") {
  const containers = [
    document.getElementById("dealerListContainer"),
    document.getElementById("dealerPageListContainer")
  ].filter(Boolean);
  if (containers.length === 0) return;

  const q = query.toLowerCase().trim();
  const filtered = DEALERS.filter(d => 
    d.city.toLowerCase().includes(q) || 
    d.state.toLowerCase().includes(q) || 
    d.name.toLowerCase().includes(q)
  );

  const html = filtered.length === 0
    ? `<p style="padding:20px;text-align:center;color:#64748b;grid-column:1/-1;">No outlets found for "${query}". Call our Chawri Bazar Delhi Head Office directly at +91 99991 18454.</p>`
    : filtered.map(d => `
      <div class="dealer-card" style="background:#f8fafc;padding:18px;border-radius:12px;border:1px solid #e2e8f0;transition:var(--transition);" onmouseover="this.style.borderColor='#cbd5e1'" onmouseout="this.style.borderColor='#e2e8f0'">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <strong style="color:#0f172a;font-size:15.5px;font-family:var(--font-display);">${d.name}</strong>
          <span style="background:#fff1f2;color:#d32f2f;font-size:11px;font-weight:800;padding:3px 9px;border-radius:4px;white-space:nowrap;">${d.city}, ${d.state}</span>
        </div>
        <p style="font-size:13.5px;color:#475569;margin-bottom:10px;line-height:1.5;">📍 ${d.address}</p>
        <a href="tel:${d.phone.replace(/[^0-9]/g, '')}" style="color:#d32f2f;font-weight:700;font-size:13.5px;display:inline-flex;align-items:center;gap:4px;">📞 Call Store: ${d.phone}</a>
      </div>
    `).join("");

  containers.forEach(c => { c.innerHTML = html; });
}

function openCareerModal() {
  navigateTo("careers");
}

function closeCareerModal() {
  const modal = document.getElementById("careerModal");
  if (!modal) return;
  if (typeof modal.close === "function" && modal.open) {
    modal.close();
  } else {
    modal.removeAttribute("open");
  }
}

function selectCareerRole(btn, roleName, selectId = "careerRole") {
  const scope = btn ? btn.closest(".career-roles-grid") : document;
  (scope || document).querySelectorAll(".career-role-card").forEach(c => c.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const select = document.getElementById(selectId);
  if (select) select.value = roleName;
}

function openInfoModal(title, bodyHtml, badgeText = "Yorker Customer Care") {
  const modal = document.getElementById("infoModal");
  if (!modal) return;
  const titleEl = document.getElementById("infoModalTitle");
  const badgeEl = document.getElementById("infoModalBadge");
  const bodyEl = document.getElementById("infoModalBody");
  if (titleEl) titleEl.textContent = title;
  if (badgeEl) badgeEl.textContent = badgeText;
  if (bodyEl) bodyEl.innerHTML = bodyHtml;
  if (typeof modal.showModal === "function") {
    if (!modal.open) modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

function closeInfoModal() {
  const modal = document.getElementById("infoModal");
  if (!modal) return;
  if (typeof modal.close === "function" && modal.open) {
    modal.close();
  } else {
    modal.removeAttribute("open");
  }
}

function submitCareerApplication(e, mode = "modal") {
  e.preventDefault();
  const isPage = mode === "page";
  const name = document.getElementById(isPage ? "careerPageName" : "careerName")?.value.trim() || "";
  const phone = document.getElementById(isPage ? "careerPagePhone" : "careerPhone")?.value.trim() || "";
  const email = document.getElementById(isPage ? "careerPageEmail" : "careerEmail")?.value.trim() || "";
  const role = document.getElementById(isPage ? "careerPageRole" : "careerRole")?.value || "";
  const msg = document.getElementById(isPage ? "careerPageMessage" : "careerMessage")?.value.trim() || "";

  const waText = encodeURIComponent(
    `Hello Yorker Tools Centre HR Team,\n\nI would like to apply for: ${role}\nName: ${name}\nPhone: ${phone}\nEmail: ${email}${msg ? `\nNotes: ${msg}` : ""}`
  );
  window.open(`https://wa.me/919999118454?text=${waText}`, "_blank", "noopener");
  showToast(`Application prepared for ${role}! Redirecting to WhatsApp HR.`);
  e.target.reset();
  const roleSelectId = isPage ? "careerPageRole" : "careerRole";
  const firstRoleCard = e.target.closest(".page-panel, .yorker-dialog")?.querySelector(".career-role-card");
  if (firstRoleCard) selectCareerRole(firstRoleCard, "Field Sales & Territory Manager", roleSelectId);
  if (!isPage) closeCareerModal();
}

function submitContactEnquiry(e) {
  e.preventDefault();
  const name = document.getElementById("contactName")?.value.trim() || "";
  const phone = document.getElementById("contactPhone")?.value.trim() || "";
  const city = document.getElementById("contactCity")?.value.trim() || "";
  const msg = document.getElementById("contactMessage")?.value.trim() || "";

  const waText = encodeURIComponent(
    `Hello Yorker Tools Centre Sales Desk,\n\nName / Firm: ${name}\nPhone: ${phone}${city ? `\nCity / State: ${city}` : ""}\nRequirement: ${msg}`
  );
  window.open(`https://wa.me/919999118454?text=${waText}`, "_blank", "noopener");
  showToast("Enquiry ready! Redirecting to WhatsApp Sales (+91 99991 18454).");
  e.target.reset();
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
  const inlineSearch = document.getElementById("catalogSearchInput");

  if (inlineSearch) {
    inlineSearch.addEventListener("input", (e) => {
      catalogSearchQuery = e.target.value.trim();
      renderProducts(currentCategory, currentSort, true);
    });
  }

  if (!searchInput || !suggestionsBox) return;

  const searchForm = searchInput.closest("form");
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = searchInput.value.trim();
      suggestionsBox.style.display = "none";
      if (!val) {
        navigateTo("all");
      } else {
        navigateTo("search", null, { query: val });
      }
    });
  }

  searchInput.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase().trim();
    if (val.length < 2) {
      suggestionsBox.style.display = "none";
      return;
    }

    const matches = PRODUCTS.filter(p => matchesQuery(p, val)).slice(0, 8);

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
          <div style="font-size:13px;color:#d32f2f;font-weight:800;font-family:var(--font-display);">${m.price > 0 ? formatINR(m.price) : 'Quote'}</div>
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
    showToast("Your Yorker cart is empty!");
    return;
  }
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const freeShipping = subtotal >= 999;
  const itemsLines = cart.map(item => `• ${item.name} × ${item.qty} = ${formatINR(item.price * item.qty)}`);
  const waMsg = encodeURIComponent(
    `Hello Yorker Tools Centre,\nI would like to place an order:\n\n${itemsLines.join("\n")}\n\nSubtotal: ${formatINR(subtotal)}\nDelivery: ${freeShipping ? "Free Pan-India Delivery" : "Standard Courier"}`
  );
  const summaryHtml = `
    <div style="font-size:14px;line-height:1.65;color:var(--text-main);">
      <ul style="list-style:none;padding:0;margin:0 0 14px;border-top:1px solid var(--border);">
        ${cart.map(item => `
          <li style="display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px dashed var(--border);">
            <span>${item.name} <strong>× ${item.qty}</strong></span>
            <strong>${formatINR(item.price * item.qty)}</strong>
          </li>
        `).join("")}
      </ul>
      <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:800;margin-bottom:8px;">
        <span>Order Subtotal</span>
        <span style="color:var(--primary);">${formatINR(subtotal)}</span>
      </div>
      <p style="font-size:13px;padding:10px 12px;border-radius:8px;background:var(--bg-subtle);margin-bottom:14px;">
        ${freeShipping
          ? "<strong>🎉 Free Pan-India Delivery Unlocked!</strong>"
          : `Standard shipping applies (Add <strong>${formatINR(999 - subtotal)}</strong> more for Free Pan-India Delivery).`}
      </p>
      <p style="font-size:12.5px;color:var(--text-muted);margin-bottom:16px;">
        Dispatched from 5093, Chawri Bazar, Lal Kuan, Delhi 110006 • +91 99991 18454 • Sales@yorkertoolscentre.com
      </p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a href="https://wa.me/919999118454?text=${waMsg}" target="_blank" rel="noopener"
           onclick="confirmCartOrder()"
           class="btn btn-primary" style="flex:1;background:#16a34a;justify-content:center;text-align:center;">
          Confirm Order via WhatsApp
        </a>
        <button type="button" class="btn btn-secondary" onclick="closeInfoModal()" style="color:var(--dark);border-color:var(--border);">
          Continue Shopping
        </button>
      </div>
    </div>
  `;
  closeCart();
  openInfoModal("Order Summary & Dispatch", summaryHtml, "Direct Delhi Dispatch");
}

function confirmCartOrder() {
  cart = [];
  saveCart();
  closeInfoModal();
  showToast("Order details opened in WhatsApp! Our Delhi team will confirm dispatch shortly.");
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
  if (nav) {
    nav.classList.remove("open");
    nav.querySelectorAll(".nav-item.submenu-open").forEach(el => {
      el.classList.remove("submenu-open");
      const btn = el.querySelector(".submenu-toggle-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }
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
      { id: "statExperience", text: "15+" },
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
        { id: "statExperience", target: 15, suffix: "+" },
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
  updateFilterTabCounts();
  renderCart();
  updateWishlistBadges();
  startSlider();
  setupSliderTouch();
  setupSearch();

  // Route from initial query parameter (?page=...)
  const params = new URLSearchParams(window.location.search);
  const initialPage = params.get("page") || "home";
  const initialQuery = params.get("q") || "";
  navigateTo(initialPage, null, { query: initialQuery, skipPushState: true, skipScroll: true });

  window.addEventListener("popstate", () => {
    const p = new URLSearchParams(window.location.search);
    navigateTo(p.get("page") || "home", null, {
      query: p.get("q") || "",
      skipPushState: true,
      skipScroll: false
    });
  });

  // Sort dropdown
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      renderProducts(currentCategory, e.target.value);
    });
  }

  // Filter Buttons -> switch page cleanly & update URL
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.category || "all";
      if (currentPageKey === "home") {
        navigateTo(cat);
      } else {
        navigateTo(cat, null, { skipScroll: true });
      }
    });
  });

  // Slider Pause on Hover
  const sliderSection = document.querySelector(".hero-slider-section");
  if (sliderSection) {
    sliderSection.addEventListener("mouseenter", pauseSlider);
    sliderSection.addEventListener("mouseleave", startSlider);
  }

  // Dealer Search (both modal & dedicated Dealers page)
  ["dealerSearchInput", "dealerPageSearchInput"].forEach(inputId => {
    const el = document.getElementById(inputId);
    if (el) {
      el.addEventListener("input", (e) => {
        renderDealers(e.target.value);
      });
    }
  });

  // Close overlays on Escape & polyfill closedby="any" light dismiss where needed
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileMenu();
      closeCart();
      closeQuickView();
      closeDealerModal();
    }
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outsideDialog = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => { pressedOutside = outsideDialog(e, dialog); });
      dialog.addEventListener("pointerup", (e) => { if (pressedOutside && outsideDialog(e, dialog)) dialog.close(); });
    });
  }

  // Initialize GSAP
  setTimeout(initGSAPAnimations, 100);
});
