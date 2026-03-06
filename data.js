// KN PY - Product Data
const WHATSAPP_NUMBER = "595991000000"; // Replace with real WhatsApp number

const products = [
  // ── SNEAKERS ──────────────────────────────────────────────
  {
    id: 1,
    name: "KN Runner X1",
    category: "sneakers",
    price: 250000,
    originalPrice: 320000,
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    description: "Our flagship runner with reflective detailing and ultra-cushioned sole. Built for the streets, designed for style.",
    images: ["sneaker-1"],
    tags: ["new", "hot"],
    featured: true
  },
  {
    id: 2,
    name: "CyberStep Pro",
    category: "sneakers",
    price: 280000,
    originalPrice: null,
    sizes: ["38", "39", "40", "41", "42", "43"],
    description: "Futuristic low-top silhouette with neon accents. Chunky outsole with premium suede upper.",
    images: ["sneaker-2"],
    tags: ["exclusive"],
    featured: true
  },
  {
    id: 3,
    name: "NightCrawler V2",
    category: "sneakers",
    price: 195000,
    originalPrice: 230000,
    sizes: ["39", "40", "41", "42", "43", "44"],
    description: "Dark ergonomic mid-top. Stealth design meets street performance.",
    images: ["sneaker-3"],
    tags: [],
    featured: false
  },
  {
    id: 4,
    name: "Vapor Slide",
    category: "sneakers",
    price: 120000,
    originalPrice: null,
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    description: "Minimalist slides with padded footbed. The essential summer drop.",
    images: ["sneaker-4"],
    tags: [],
    featured: false
  },

  // ── PANTS ──────────────────────────────────────────────────
  {
    id: 5,
    name: "Cargo Noir",
    category: "pants",
    price: 145000,
    originalPrice: 180000,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Multi-pocket utility cargo pants in tactical black. Tapered fit with adjustable cuffs.",
    images: ["pants-1"],
    tags: ["hot"],
    featured: true
  },
  {
    id: 6,
    name: "Tech Jogger",
    category: "pants",
    price: 110000,
    originalPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Slim ripstop jogger with zippered side pockets. Perfect for day-to-night transitions.",
    images: ["pants-2"],
    tags: [],
    featured: false
  },
  {
    id: 7,
    name: "Urban Denim",
    category: "pants",
    price: 165000,
    originalPrice: null,
    sizes: ["28", "30", "32", "34", "36"],
    description: "Distressed slim denim with raw hem. The street classic, elevated.",
    images: ["pants-3"],
    tags: [],
    featured: false
  },

  // ── SHIRTS ─────────────────────────────────────────────────
  {
    id: 8,
    name: "Neon Grid Tee",
    category: "shirts",
    price: 75000,
    originalPrice: null,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Oversized tee with neon green grid graphic. 100% heavyweight cotton.",
    images: ["shirt-1"],
    tags: ["new"],
    featured: true
  },
  {
    id: 9,
    name: "KN PY Logo Tee",
    category: "shirts",
    price: 65000,
    originalPrice: 80000,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Classic brand tee with embroidered logo. Boxy fit, premium pima cotton.",
    images: ["shirt-2"],
    tags: [],
    featured: false
  },
  {
    id: 10,
    name: "Circuit Board L/S",
    category: "shirts",
    price: 90000,
    originalPrice: null,
    sizes: ["S", "M", "L", "XL"],
    description: "Long sleeve graphic shirt with all-over circuit board print. Futuristic streetwear staple.",
    images: ["shirt-3"],
    tags: ["exclusive"],
    featured: false
  },

  // ── HOODIES ────────────────────────────────────────────────
  {
    id: 11,
    name: "Cyber Pullover",
    category: "hoodies",
    price: 175000,
    originalPrice: 210000,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Heavyweight fleece pullover with embroidered KN PY on chest. Street-ready warmth.",
    images: ["hoodie-1"],
    tags: ["hot"],
    featured: true
  },
  {
    id: 12,
    name: "Night Ops Zip",
    category: "hoodies",
    price: 195000,
    originalPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Full-zip hoodie with hidden inner pocket. Matte black with subtle logo emboss.",
    images: ["hoodie-2"],
    tags: ["new"],
    featured: false
  },
  {
    id: 13,
    name: "Gradient Ghost",
    category: "hoodies",
    price: 185000,
    originalPrice: 220000,
    sizes: ["S", "M", "L", "XL"],
    description: "Fade-from-black-to-green gradient hoodie. Limited wash technique, no two alike.",
    images: ["hoodie-3"],
    tags: ["exclusive", "limited"],
    featured: false
  },

  // ── ACCESSORIES ────────────────────────────────────────────
  {
    id: 14,
    name: "Stealth Snapback",
    category: "accessories",
    price: 55000,
    originalPrice: null,
    sizes: ["One Size"],
    description: "6-panel snapback with tonal embroidery and flat brim. Classic streetwear headwear.",
    images: ["acc-1"],
    tags: [],
    featured: false
  },
  {
    id: 15,
    name: "Neon Waist Bag",
    category: "accessories",
    price: 85000,
    originalPrice: 100000,
    sizes: ["One Size"],
    description: "Crossbody fanny pack with neon green zipper pulls. Water-resistant shell.",
    images: ["acc-2"],
    tags: ["hot"],
    featured: true
  },
  {
    id: 16,
    name: "KN PY Beanie",
    category: "accessories",
    price: 40000,
    originalPrice: null,
    sizes: ["One Size"],
    description: "Ribbed knit beanie with woven label. Fits all heads, styles countless looks.",
    images: ["acc-3"],
    tags: [],
    featured: false
  }
];

const outfits = [
  {
    id: 1,
    name: "Street Ghost",
    description: "Full stealth look. Black on black with neon accents. The ultimate night-out fit.",
    products: [11, 5, 1], // hoodie, cargo, sneaker
    totalPrice: 570000,
    image: "outfit-1"
  },
  {
    id: 2,
    name: "Cyber Summer",
    description: "Lightweight street-ready combo. Graphic tee, slim jogger, fresh runners.",
    products: [8, 6, 3],
    totalPrice: 380000,
    image: "outfit-2"
  },
  {
    id: 3,
    name: "Urban Legend",
    description: "The everyday KN PY look. Logo tee, raw denim, slides — less is more.",
    products: [9, 7, 4],
    totalPrice: 350000,
    image: "outfit-3"
  }
];

const deliveries = [
  { id: 1, city: "Asunción", item: "CyberStep Pro", initials: "JR", time: "2 días" },
  { id: 2, city: "Luque", item: "Cargo Noir + Hoodie", initials: "MG", time: "1 día" },
  { id: 3, city: "San Lorenzo", item: "KN Runner X1", initials: "AP", time: "3 días" },
  { id: 4, city: "Lambaré", item: "Neon Grid Tee", initials: "KS", time: "2 días" },
  { id: 5, city: "Fernando de la Mora", item: "Outfit Street Ghost", initials: "DL", time: "2 días" },
  { id: 6, city: "Capiatá", item: "Night Ops Zip", initials: "EM", time: "1 día" },
  { id: 7, city: "Encarnación", item: "NightCrawler V2", initials: "RT", time: "4 días" },
  { id: 8, city: "Ciudad del Este", item: "Neon Waist Bag", initials: "FP", time: "3 días" },
];

function formatPrice(price) {
  return "Gs. " + price.toLocaleString("es-PY");
}

function getWhatsAppUrl(productName, price) {
  const text = encodeURIComponent(`Hola KN PY! 👋 Quiero comprar:\n\n🛍️ *${productName}*\n💰 Precio: ${formatPrice(price)}\n\n¿Tienen disponible?`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function getProductById(id) {
  return products.find(p => p.id === id);
}

function getProductsByCategory(category) {
  return category === "all" ? products : products.filter(p => p.category === category);
}
