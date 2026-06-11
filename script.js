/* ============================================================
   EstateHub – script.js
   All fake data, rendering, filtering, modals, and UI logic
   ============================================================ */

"use strict";

/* ──────────────────────────────────────────
   1. FAKE PROPERTY DATA (12+ properties)
   ────────────────────────────────────────── */
const properties = [
  {
    id: 1,
    title: "Skyline Luxe Residences",
    type: "Apartment",
    price: 9500000,
    location: "Bandra West, Mumbai",
    city: "Mumbai",
    bhk: "3 BHK",
    area: "1,450 sq ft",
    badge: "hot",
    amenities: ["Swimming Pool", "Gym", "Clubhouse", "Lift", "Security"],
    description: "An exquisitely designed 3 BHK apartment on the 22nd floor offering panoramic sea views. Fitted with Italian marble flooring, modular kitchen, and smart home automation.",
    agent: "Rajesh Sharma",
    agentPhone: "+91 98765 43210",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
  },
  {
    id: 2,
    title: "Serene Palms Villa",
    type: "Villa",
    price: 28000000,
    location: "Koregaon Park, Pune",
    city: "Pune",
    bhk: "4 BHK",
    area: "3,800 sq ft",
    badge: "new",
    amenities: ["Private Pool", "Garden", "Home Theatre", "Gym", "Parking"],
    description: "A stunning 4 BHK villa nestled in the heart of Koregaon Park. Features a private swimming pool, landscaped garden, and state-of-the-art home automation system.",
    agent: "Priya Mehta",
    agentPhone: "+91 98765 11223",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"
  },
  {
    id: 3,
    title: "Heritage Row House",
    type: "Row House",
    price: 14500000,
    location: "Whitefield, Bangalore",
    city: "Bangalore",
    bhk: "3 BHK",
    area: "2,200 sq ft",
    badge: "hot",
    amenities: ["Garden", "Parking", "Terrace", "Gated Community", "Clubhouse"],
    description: "A charming 3 BHK row house in a premium gated community with a private garden, rooftop terrace, and covered parking. Perfect for families seeking community living.",
    agent: "Anil Verma",
    agentPhone: "+91 90000 55678",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
  },
  {
    id: 4,
    title: "Grand Boulevard Bungalow",
    type: "Bungalow",
    price: 45000000,
    location: "DLF Phase 5, Delhi",
    city: "Delhi",
    bhk: "5 BHK",
    area: "6,500 sq ft",
    badge: "new",
    amenities: ["Lawn", "Study Room", "Guest Suite", "Garage", "Solar Power"],
    description: "An iconic 5 BHK bungalow spanning 6,500 sq ft with a lush manicured lawn, spacious living areas, and premium European fixtures. A true statement of luxury.",
    agent: "Kavita Nair",
    agentPhone: "+91 98001 22334",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"
  },
  {
    id: 5,
    title: "TechPark Commercial Space",
    type: "Commercial",
    price: 18000000,
    location: "HITEC City, Hyderabad",
    city: "Hyderabad",
    bhk: "Office Space",
    area: "5,000 sq ft",
    badge: null,
    amenities: ["24/7 AC", "Server Room", "Conference Halls", "Café", "Parking"],
    description: "Premium commercial office space in the heart of Hyderabad's tech corridor. Grade-A building with modern infrastructure, high-speed internet, and premium lobby.",
    agent: "Suresh Rao",
    agentPhone: "+91 93456 78901",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
  },
  {
    id: 6,
    title: "Sunrise Meadows Plot",
    type: "Plot",
    price: 4200000,
    location: "Hinjewadi, Pune",
    city: "Pune",
    bhk: "Open Plot",
    area: "2,400 sq ft",
    badge: "new",
    amenities: ["Corner Plot", "Road Facing", "Electricity", "Water Supply", "Security"],
    description: "A prime residential plot in Hinjewadi's fastest-growing township. RERA approved, clear title, and ready for construction with all utilities in place.",
    agent: "Nilesh Patil",
    agentPhone: "+91 99887 66554",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80"
  },
  {
    id: 7,
    title: "Ocean Breeze Apartment",
    type: "Apartment",
    price: 7800000,
    location: "Andheri West, Mumbai",
    city: "Mumbai",
    bhk: "2 BHK",
    area: "1,050 sq ft",
    badge: null,
    amenities: ["Swimming Pool", "Gym", "Garden", "Parking", "Play Area"],
    description: "A beautifully designed 2 BHK apartment with a balcony view of Versova Beach. Premium amenities, vastu-compliant layout, and within 10 minutes of metro station.",
    agent: "Swati Joshi",
    agentPhone: "+91 98123 45678",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"
  },
  {
    id: 8,
    title: "Emerald Valley Row House",
    type: "Row House",
    price: 17200000,
    location: "Sarjapur Road, Bangalore",
    city: "Bangalore",
    bhk: "4 BHK",
    area: "2,800 sq ft",
    badge: "hot",
    amenities: ["Private Garden", "Terrace", "2 Parking", "Clubhouse", "24/7 Security"],
    description: "Spacious 4 BHK row house in a premium gated community with private garden, rooftop lounge terrace, and dedicated 2-car garage. Surrounded by greenery.",
    agent: "Ramesh Kumar",
    agentPhone: "+91 97654 32109",
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&q=80"
  },
  {
    id: 9,
    title: "Imperial Heights Villa",
    type: "Villa",
    price: 62000000,
    location: "Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    bhk: "5 BHK",
    area: "7,200 sq ft",
    badge: "new",
    amenities: ["Infinity Pool", "Home Gym", "Library", "Wine Cellar", "Smart Home"],
    description: "An ultra-luxury 5 BHK villa in Hyderabad's most prestigious neighbourhood. Features include an infinity pool, private cinema, wine cellar, and full smart home integration.",
    agent: "Arjun Reddy",
    agentPhone: "+91 91234 56789",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80"
  },
  {
    id: 10,
    title: "Metro Walk Apartment",
    type: "Apartment",
    price: 5600000,
    location: "Dwarka Sector 12, Delhi",
    city: "Delhi",
    bhk: "2 BHK",
    area: "980 sq ft",
    badge: null,
    amenities: ["Gym", "Community Hall", "Parking", "24/7 Security", "Lift"],
    description: "Affordable 2 BHK apartment just 5 minutes from Dwarka Sector 21 Metro station. Ideal for young professionals and small families seeking convenience without compromise.",
    agent: "Monika Gupta",
    agentPhone: "+91 87654 32100",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80"
  },
  {
    id: 11,
    title: "Greenfield Row House",
    type: "Row House",
    price: 11800000,
    location: "Wagholi, Pune",
    city: "Pune",
    bhk: "3 BHK",
    area: "1,900 sq ft",
    badge: null,
    amenities: ["Garden", "Covered Parking", "Terrace", "Jogging Track", "Security"],
    description: "Thoughtfully designed 3 BHK row house in a serene gated township. Comes with a private garden patch, sun-drenched terrace, and community amenities including a jogging track.",
    agent: "Sneha Desai",
    agentPhone: "+91 98765 00111",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80"
  },
  {
    id: 12,
    title: "Capital Square Office",
    type: "Commercial",
    price: 32000000,
    location: "Connaught Place, Delhi",
    city: "Delhi",
    bhk: "Office Space",
    area: "8,000 sq ft",
    badge: "hot",
    amenities: ["Floor-to-Ceiling Glass", "Concierge", "Café", "Boardroom", "Valet Parking"],
    description: "Iconic commercial office floor at Delhi's most prestigious address. World-class finishes, unobstructed 360° city views, and immediate access to metro and business district.",
    agent: "Vivek Malhotra",
    agentPhone: "+91 99001 11223",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
  },
  {
    id: 13,
    title: "Riverside Bungalow",
    type: "Bungalow",
    price: 19500000,
    location: "Boat Club Road, Pune",
    city: "Pune",
    bhk: "4 BHK",
    area: "4,100 sq ft",
    badge: "new",
    amenities: ["River View", "Lawn", "Servant Quarters", "Garage", "Solar Panels"],
    description: "An elegant 4 BHK bungalow right by the river with breathtaking views. Features a sprawling lawn, premium finishes, and a self-sustaining solar energy system.",
    agent: "Ashwin Kulkarni",
    agentPhone: "+91 98900 44556",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80"
  },
  {
    id: 14,
    title: "Prestige Garden Villas",
    type: "Villa",
    price: 35000000,
    location: "Sarjapur Road, Bangalore",
    city: "Bangalore",
    bhk: "4 BHK",
    area: "4,500 sq ft",
    badge: "hot",
    amenities: ["Pool", "Garden", "Gym", "Clubhouse", "Tennis Court"],
    description: "Premier gated villa community by Prestige Group. Each villa offers 4500 sq ft of meticulously crafted living space with a private pool and expansive garden.",
    agent: "Deepa Srinivasan",
    agentPhone: "+91 99876 54321",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
  }
];

/* ──────────────────────────────────────────
   2. CATEGORIES DATA
   ────────────────────────────────────────── */
const categories = [
  { name: "Apartments",  icon: "fa-building",       type: "Apartment",  count: "18,200+" },
  { name: "Villas",      icon: "fa-house-chimney",   type: "Villa",      count: "4,850+" },
  { name: "Row Houses",  icon: "fa-city",            type: "Row House",  count: "3,100+" },
  { name: "Bungalows",   icon: "fa-house-flag",      type: "Bungalow",   count: "2,400+" },
  { name: "Commercial",  icon: "fa-briefcase",       type: "Commercial", count: "9,700+" },
  { name: "Plots",       icon: "fa-map",             type: "Plot",       count: "11,500+" }
];

/* ──────────────────────────────────────────
   3. TOP LOCATIONS
   ────────────────────────────────────────── */
const topLocations = [
  { name: "Mumbai",    count: "12,400+ Properties", img: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600&q=80" },
  { name: "Pune",      count: "8,900+ Properties",  img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80" },
  { name: "Bangalore", count: "11,200+ Properties", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80" },
  { name: "Delhi NCR", count: "9,600+ Properties",  img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80" },
  { name: "Hyderabad", count: "7,800+ Properties",  img: "https://images.unsplash.com/photo-1542640244-7e672d6cef4e?w=600&q=80" },
  { name: "Chennai",   count: "5,300+ Properties",  img: "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=600&q=80" }
];

/* ──────────────────────────────────────────
   4. WHY CHOOSE US DATA
   ────────────────────────────────────────── */
const whyChooseUs = [
  { icon: "fa-shield-check",    title: "100% Verified Listings",  desc: "Every property undergoes rigorous physical verification by our expert team before being listed." },
  { icon: "fa-handshake",       title: "Zero Brokerage",          desc: "Deal directly with owners and builders. Save lakhs in brokerage with our owner-first platform." },
  { icon: "fa-headset",         title: "Dedicated Support",       desc: "Our real estate experts are available 7 days a week to guide you through every step of your journey." },
  { icon: "fa-chart-line",      title: "Best Price Guarantee",    desc: "Our AI-powered price engine ensures you always get the most accurate and competitive market price." },
  { icon: "fa-file-contract",   title: "Legal Assistance",        desc: "Free legal document review and RERA verification on all listed properties for your peace of mind." },
  { icon: "fa-location-dot",    title: "Hyperlocal Expertise",    desc: "Neighbourhood-level insights on schools, hospitals, commute times, and future development plans." }
];

/* ──────────────────────────────────────────
   5. TESTIMONIALS
   ────────────────────────────────────────── */
const testimonials = [
  {
    name: "Ravi & Sunita Kapoor",
    role: "Bought a 3 BHK in Mumbai",
    text: "EstateHub made our home buying journey incredibly smooth. The verified listings saved us so much time, and the agent assigned to us was fantastic. We found our dream home in just 3 weeks!",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=11"
  },
  {
    name: "Aryan Mehta",
    role: "Invested in Commercial Space, Hyderabad",
    text: "As a first-time commercial investor, I was nervous. The EstateHub team provided thorough legal verification and market analysis. My investment is already showing 18% annual appreciation.",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=15"
  },
  {
    name: "Lakshmi Narayan",
    role: "Purchased Villa in Bangalore",
    text: "The premium listings on EstateHub are genuinely premium. No inflated prices, no hidden charges. The virtual tour feature helped us shortlist properties before visiting. Highly recommend!",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=22"
  },
  {
    name: "Deepika Sharma",
    role: "Row House Buyer, Pune",
    text: "Found my perfect row house with garden through EstateHub. The filter system is excellent and the property details are very accurate. The schedule visit feature worked seamlessly.",
    stars: 4,
    avatar: "https://i.pravatar.cc/100?img=33"
  },
  {
    name: "Vikram Tiwari",
    role: "Plot Investor, Pune",
    text: "Invested in three RERA-approved plots through EstateHub. The legal team reviewed all documents for free. The entire process was transparent, fast, and completely professional.",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=54"
  },
  {
    name: "Anjali & Rohit Singhania",
    role: "Bungalow Purchase, Delhi",
    text: "After months of searching elsewhere, we found our dream bungalow on EstateHub within days. The neighbourhood analytics tool was especially useful for comparing locations.",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=47"
  }
];

/* ──────────────────────────────────────────
   6. TRUSTED BUILDERS
   ────────────────────────────────────────── */
const builders = [
  "DLF Group", "Godrej Properties", "Prestige Group", "Lodha Developers",
  "Sobha Limited", "Brigade Group", "Puravankara", "Mahindra Lifespaces",
  "Shapoorji Pallonji", "Embassy Group", "Tata Housing", "Oberoi Realty",
  "Hiranandani Group", "Kolte-Patil", "Rustomjee"
];

/* ──────────────────────────────────────────
   7. ROW HOUSE GALLERY IMAGES
   ────────────────────────────────────────── */
const rhImages = [
  { src: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=700&q=80", label: "Living Room" },
  { src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700&q=80", label: "Private Garden" },
  { src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=700&q=80", label: "Master Bedroom" }
];

/* ──────────────────────────────────────────
   8. UTILITY FUNCTIONS
   ────────────────────────────────────────── */

/** Format price in Indian rupee style (₹XX Lakh / ₹X.XX Cr) */
function formatPrice(p) {
  if (p >= 10000000) return `₹${(p / 10000000).toFixed(2)} Cr`;
  if (p >= 100000)   return `₹${(p / 100000).toFixed(0)} Lakh`;
  return `₹${p.toLocaleString("en-IN")}`;
}

/** Generate star HTML */
function stars(n) {
  return Array.from({ length: 5 }, (_, i) =>
    `<i class="fa-${i < n ? 'solid' : 'regular'} fa-star"></i>`
  ).join("");
}

/* ──────────────────────────────────────────
   9. RENDER: CATEGORIES
   ────────────────────────────────────────── */
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = categories.map(c => `
    <div class="cat-card" onclick="filterByType('${c.type}')" title="Browse ${c.name}">
      <div class="cat-icon"><i class="fa-solid ${c.icon}"></i></div>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${c.count}</div>
    </div>
  `).join("");
}

/* ──────────────────────────────────────────
   10. RENDER: PROPERTY CARDS
   ────────────────────────────────────────── */
function renderProperties(list) {
  const grid = document.getElementById("propertiesGrid");
  const noRes = document.getElementById("noResults");

  if (list.length === 0) {
    grid.innerHTML = "";
    noRes.classList.remove("d-none");
    return;
  }
  noRes.classList.add("d-none");

  grid.innerHTML = list.map(p => {
    const badgeHtml = p.badge
      ? `<span class="prop-badge ${p.badge}">${p.badge.toUpperCase()}</span>`
      : "";
    const amenitiesHtml = p.amenities.slice(0, 4).map(a =>
      `<span class="amenity-dot"><i class="fa-solid fa-check-circle"></i>${a}</span>`
    ).join("");

    return `
      <div class="col-12 col-sm-6 col-xl-4">
        <div class="prop-card">
          <div class="prop-img-wrap">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
            ${badgeHtml}
            <button class="fav-btn" id="fav-${p.id}" onclick="toggleFavorite(${p.id}, event)" title="Add to favourites">
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>
          <div class="prop-body">
            <div class="prop-type-tag">${p.type}</div>
            <div class="prop-title">${p.title}</div>
            <div class="prop-location"><i class="fa-solid fa-location-dot"></i>${p.location}</div>
            <div class="prop-price">${formatPrice(p.price)}</div>
            <div class="prop-meta">
              <span class="meta-chip"><i class="fa-solid fa-bed"></i>${p.bhk}</span>
              <span class="meta-chip"><i class="fa-solid fa-ruler-combined"></i>${p.area}</span>
            </div>
            <div class="prop-amenities">${amenitiesHtml}</div>
            <button class="btn-view" onclick="openModal(${p.id})">
              View Details <i class="fa-solid fa-arrow-right ms-1"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

/* ──────────────────────────────────────────
   11. FILTER LOGIC
   ────────────────────────────────────────── */
let activeType = "all"; // tracks the active type filter button

function applyFilters() {
  const locSearch   = (document.getElementById("searchLocation")?.value || "").toLowerCase();
  const typeSearch  = (document.getElementById("searchType")?.value || "");
  const budgetHero  = (document.getElementById("searchBudget")?.value || "");
  const locFilter   = (document.getElementById("filterLocation")?.value || "");
  const budgetFilter = (document.getElementById("filterBudget")?.value || "");

  // Combine hero + filter panel selections (hero wins for type/budget if set)
  const effectiveType   = typeSearch || (activeType !== "all" ? activeType : "");
  const effectiveBudget = budgetHero || budgetFilter;
  const effectiveLoc    = locSearch || locFilter;

  const filtered = properties.filter(p => {
    // type filter
    if (effectiveType && p.type !== effectiveType) return false;
    // location filter (city OR location string)
    if (effectiveLoc && !p.location.toLowerCase().includes(effectiveLoc) && !p.city.toLowerCase().includes(effectiveLoc)) return false;
    // budget filter
    if (effectiveBudget) {
      const [min, max] = effectiveBudget.split("-").map(Number);
      if (p.price < min || p.price > max) return false;
    }
    return true;
  });

  renderProperties(filtered);
  // Scroll to properties section smoothly
  document.getElementById("properties").scrollIntoView({ behavior: "smooth" });
}

function resetFilters() {
  document.getElementById("filterLocation").value  = "";
  document.getElementById("filterBudget").value    = "";
  document.getElementById("searchLocation").value  = "";
  document.getElementById("searchType").value      = "";
  document.getElementById("searchBudget").value    = "";
  activeType = "all";
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  document.querySelector('.filter-btn[data-filter="all"]').classList.add("active");
  renderProperties(properties);
}

function filterByType(type) {
  activeType = type;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  const btn = document.querySelector(`.filter-btn[data-filter="${type}"]`);
  if (btn) btn.classList.add("active");
  applyFilters();
}

// Filter button click events (delegated)
document.getElementById("filterBar").addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeType = btn.dataset.filter;
  applyFilters();
});

/* ──────────────────────────────────────────
   12. FAVOURITE TOGGLE
   ────────────────────────────────────────── */
const favSet = new Set();

function toggleFavorite(id, e) {
  e.stopPropagation();
  const btn = document.getElementById(`fav-${id}`);
  const icon = btn.querySelector("i");
  if (favSet.has(id)) {
    favSet.delete(id);
    btn.classList.remove("active");
    icon.className = "fa-regular fa-heart";
    showToast("Removed from favourites", "info");
  } else {
    favSet.add(id);
    btn.classList.add("active");
    icon.className = "fa-solid fa-heart";
    showToast("Added to favourites ❤️", "success");
  }
}

/* ──────────────────────────────────────────
   13. PROPERTY DETAIL MODAL
   ────────────────────────────────────────── */
function openModal(id) {
  const p = properties.find(x => x.id === id);
  if (!p) return;

  const amenitiesHtml = p.amenities.map(a =>
    `<span class="modal-amenity-chip"><i class="fa-solid fa-circle-check"></i>${a}</span>`
  ).join("");

  document.getElementById("modalBody").innerHTML = `
    <img src="${p.image}" alt="${p.title}" class="modal-hero-img" />
    <div class="row g-4">
      <div class="col-lg-8">
        <p class="prop-type-tag mb-1">${p.type}</p>
        <h2 class="modal-price">${formatPrice(p.price)}</h2>
        <div class="modal-location mb-2">
          <i class="fa-solid fa-location-dot me-1" style="color:var(--gold)"></i>
          ${p.location}
        </div>
        <div class="prop-meta mb-3">
          <span class="meta-chip"><i class="fa-solid fa-bed"></i>${p.bhk}</span>
          <span class="meta-chip"><i class="fa-solid fa-ruler-combined"></i>${p.area}</span>
          <span class="meta-chip"><i class="fa-solid fa-tag"></i>${p.type}</span>
        </div>
        <h6 class="fw-bold mb-2" style="color:var(--text-main)">About This Property</h6>
        <p class="modal-desc">${p.description}</p>
        <h6 class="fw-bold mb-2 mt-4" style="color:var(--text-main)">Amenities</h6>
        <div class="modal-amenities-grid">${amenitiesHtml}</div>
      </div>
      <div class="col-lg-4">
        <div class="agent-card p-4" style="background:var(--bg-section);border-radius:var(--radius-md);border:1.5px solid var(--card-border)">
          <h6 class="fw-bold mb-3" style="color:var(--text-main)">Contact Agent</h6>
          <div class="d-flex align-items-center gap-3 mb-4">
            <img src="https://i.pravatar.cc/60?img=${p.id + 10}" class="rounded-circle" width="54" height="54" alt="Agent" style="border:2px solid var(--gold)" />
            <div>
              <div class="fw-700" style="font-weight:700;color:var(--text-main)">${p.agent}</div>
              <div style="font-size:0.8rem;color:var(--muted)">Verified Agent</div>
              <div style="color:var(--gold);font-size:0.8rem">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-regular fa-star"></i>
              </div>
            </div>
          </div>
          <div class="d-grid gap-2">
            <a href="tel:${p.agentPhone}" class="btn btn-contact-agent">
              <i class="fa-solid fa-phone me-2"></i>Call Agent
            </a>
            <button class="btn btn-schedule" onclick="showToast('Visit scheduled! Agent will confirm shortly.','success')">
              <i class="fa-solid fa-calendar me-2"></i>Schedule Visit
            </button>
            <a href="https://wa.me/911234567890" target="_blank" class="btn d-flex align-items-center justify-content-center gap-2 mt-1" style="background:#25D366;color:#fff;border-radius:50px;padding:10px;font-size:0.9rem;font-weight:600;border:none;text-decoration:none">
              <i class="fa-brands fa-whatsapp"></i>WhatsApp Agent
            </a>
          </div>
          <hr style="border-color:var(--card-border);margin:20px 0" />
          <div style="font-size:0.82rem;color:var(--muted)">
            <i class="fa-solid fa-shield-halved me-1" style="color:var(--gold)"></i>
            RERA Registered &amp; Verified
          </div>
          <div style="font-size:0.82rem;color:var(--muted);margin-top:6px">
            <i class="fa-solid fa-file-contract me-1" style="color:var(--gold)"></i>
            Clear Title – Legal Review Available
          </div>
        </div>
      </div>
    </div>
  `;

  new bootstrap.Modal(document.getElementById("propertyModal")).show();
}

/* ──────────────────────────────────────────
   14. RENDER: ROW HOUSE GALLERY
   ────────────────────────────────────────── */
function renderRHGallery() {
  const rowHouses = properties.filter(p => p.type === "Row House");
  const gallery   = document.getElementById("rhGallery");
  const imgs      = [rowHouses[0], rowHouses[1], rowHouses[2]].filter(Boolean);
  gallery.innerHTML = imgs.map((p, i) => `
    <div class="rh-gallery-item">
      <img src="${p.image}" alt="${p.title}" loading="lazy" />
      <span class="overlay-label">${p.title}</span>
    </div>
  `).join("");
}

/* ──────────────────────────────────────────
   15. RENDER: TOP LOCATIONS
   ────────────────────────────────────────── */
function renderLocations() {
  const grid = document.getElementById("locationsGrid");
  grid.innerHTML = topLocations.map(loc => `
    <div class="col-6 col-md-4 col-lg-2">
      <div class="location-card" onclick="filterByCity('${loc.name}')">
        <img src="${loc.img}" class="loc-img" alt="${loc.name}" loading="lazy" />
        <div class="loc-body">
          <div>
            <div class="loc-name">${loc.name}</div>
            <div class="loc-count">${loc.count}</div>
          </div>
          <i class="fa-solid fa-arrow-right loc-arrow"></i>
        </div>
      </div>
    </div>
  `).join("");
}

function filterByCity(city) {
  document.getElementById("filterLocation").value = city;
  applyFilters();
}

/* ──────────────────────────────────────────
   16. RENDER: WHY CHOOSE US
   ────────────────────────────────────────── */
function renderWhyChooseUs() {
  const grid = document.getElementById("whyGrid");
  grid.innerHTML = whyChooseUs.map(w => `
    <div class="col-12 col-sm-6 col-lg-4">
      <div class="why-card">
        <div class="why-icon"><i class="fa-solid ${w.icon}"></i></div>
        <div class="why-title">${w.title}</div>
        <div class="why-desc">${w.desc}</div>
      </div>
    </div>
  `).join("");
}

/* ──────────────────────────────────────────
   17. RENDER: TRUSTED BUILDERS TICKER
   ────────────────────────────────────────── */
function renderBuilders() {
  const track = document.getElementById("buildersTrack");
  // Duplicate list for seamless loop
  const doubled = [...builders, ...builders];
  track.innerHTML = doubled.map(b =>
    `<div class="builder-logo"><i class="fa-solid fa-building me-2" style="color:var(--gold)"></i>${b}</div>`
  ).join("");
}

/* ──────────────────────────────────────────
   18. RENDER: TESTIMONIALS
   ────────────────────────────────────────── */
function renderTestimonials() {
  const grid = document.getElementById("testimonialsGrid");
  grid.innerHTML = testimonials.map(t => `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="testimonial-card">
        <div class="testi-stars">${stars(t.stars)}</div>
        <p class="testi-text">${t.text}</p>
        <div class="testi-author">
          <img src="${t.avatar}" class="testi-avatar" alt="${t.name}" loading="lazy" />
          <div>
            <div class="testi-name">${t.name}</div>
            <div class="testi-role">${t.role}</div>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

/* ──────────────────────────────────────────
   19. STATS COUNTER ANIMATION
   ────────────────────────────────────────── */
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");
  counters.forEach(el => {
    const target  = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const step     = Math.ceil(target / (duration / 16));
    let current    = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString("en-IN") + (target > 1000 ? "+" : "");
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// Use IntersectionObserver to trigger counter animation when stats section is visible
function observeStats() {
  const section = document.querySelector(".stats-section");
  if (!section) return;
  let triggered = false;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !triggered) {
      triggered = true;
      animateCounters();
    }
  }, { threshold: 0.3 });
  obs.observe(section);
}

/* ──────────────────────────────────────────
   20. NAVBAR SCROLL EFFECT
   ────────────────────────────────────────── */
function initNavbar() {
  const nav = document.getElementById("mainNav");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      nav.style.boxShadow = "0 4px 24px rgba(0,0,0,0.15)";
    } else {
      nav.style.boxShadow = "";
    }
  }, { passive: true });
}

/* ──────────────────────────────────────────
   21. DARK / LIGHT MODE TOGGLE
   ────────────────────────────────────────── */
function initThemeToggle() {
  const btn  = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const html = document.documentElement;

  // Persist preference
  const saved = localStorage.getItem("eh-theme") || "light";
  html.setAttribute("data-theme", saved);
  icon.className = saved === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";

  btn.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next    = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("eh-theme", next);
    icon.className = next === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  });
}

/* ──────────────────────────────────────────
   22. TOAST NOTIFICATION
   ────────────────────────────────────────── */
function showToast(message, type = "info") {
  const toastEl  = document.getElementById("liveToast");
  const toastMsg = document.getElementById("toastMsg");
  toastMsg.textContent = message;
  toastEl.className = `toast align-items-center border-0 ${type}`;
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3000 });
  toast.show();
}

/* ──────────────────────────────────────────
   23. SMOOTH ACTIVE NAV LINK ON SCROLL
   ────────────────────────────────────────── */
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.remove("active");
      if (a.getAttribute("href") === `#${current}`) a.classList.add("active");
    });
  }, { passive: true });
}

/* ──────────────────────────────────────────
   24. INIT – Run everything on DOM ready
   ────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProperties(properties);
  renderRHGallery();
  renderLocations();
  renderWhyChooseUs();
  renderBuilders();
  renderTestimonials();
  observeStats();
  initNavbar();
  initThemeToggle();
  initActiveNav();
});
