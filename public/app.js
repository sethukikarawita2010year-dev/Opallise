const A = "assets/";

const ITEMS = {
  "kelli-folder-tee": {
    name: "Kelli Folder Tee",
    brand: "Kelli Folder Studio",
    price: 8900,
    image: A + "kelli-folder-tee.png",
    category: "Tops",
    description:
      "An origami bodice fold in Japanese twill gives this piece its sculptural, pearlescent finish. Cut to a relaxed silhouette with a hidden placket and a softly structured hem.",
    details: ["Japanese technical twill", "Pearlescent finish", "Hidden button placket", "Relaxed fit"],
    sizes: ["S", "M", "L", "XL"],
  },
  "kei-punk-jacket": {
    name: "Kei-Punk Cropped Jacket",
    brand: "Kei-Punk",
    price: 26500,
    image: A + "kei-punk-jacket.png",
    category: "Outerwear",
    description:
      "A cropped, boxy shell in bonded cotton with asymmetric storm flaps and exposed hardware. Built to be worn open, layered, and beaten in.",
    details: ["Bonded cotton shell", "Asymmetric storm flap", "Cropped boxy fit", "Made in Japan"],
    sizes: ["S", "M", "L", "XL"],
  },
  "opaline-trousers": {
    name: "Opaline Silk Trousers",
    brand: "Opaline Atelier",
    price: 19800,
    image: A + "opaline-trousers.png",
    category: "Bottoms",
    description:
      "Fluid silk-blend trousers with a flat front and a languid, wide leg. The weight lets them pool gently over the shoe.",
    details: ["Silk-viscose blend", "Wide languid leg", "Flat front waistband", "Dry clean only"],
    sizes: ["28", "30", "32", "34", "36"],
  },
  "pearl-loafers": {
    name: "Pearl Minimalist Loafers",
    brand: "Opaline Atelier",
    price: 22400,
    image: A + "pearl-loafers.png",
    category: "Footwear",
    description:
      "A pared-back loafer in pearlised calfskin with a low stacked heel and a hand-stitched apron toe.",
    details: ["Pearlised calfskin", "Hand-stitched apron", "Stacked leather heel", "Leather lining"],
    sizes: ["36", "37", "38", "39", "40", "41"],
  },
  "iridescent-bag": {
    name: "Iridescent Chain Bag",
    brand: "Lumina Threads",
    price: 14600,
    image: A + "iridescent-bag.png",
    category: "Accessories",
    description:
      "A compact shoulder bag in iridescent coated canvas on an oxidised chain. The sheen shifts from silver to petrol in the light.",
    details: ["Iridescent coated canvas", "Oxidised chain strap", "Magnetic closure", "One size"],
    sizes: ["One size"],
  },
  "mist-overshirt": {
    name: "Mist Organza Overshirt",
    brand: "Lumina Threads",
    price: 17200,
    image: A + "mist-overshirt.png",
    category: "Outerwear",
    description:
      "A translucent organza overshirt that layers like a veil, with a boxy cut and raw-edged seams.",
    details: ["Silk organza", "Translucent veil layer", "Raw-edged seams", "Boxy cut"],
    sizes: ["S", "M", "L", "XL"],
  },
  "kuro-blazer": {
    name: "Deconstructed Kuro Blazer",
    brand: "Kei-Punk",
    price: 24500,
    image: A + "item-kuro-blazer.png",
    category: "Outerwear",
    description:
      "Heavy Japanese virgin wool with raw silk facings. The lapel is deconstructed and left to fall open, while the shoulder stays clean and sharp.",
    details: ["Japanese virgin wool", "Raw silk facings", "Deconstructed lapel", "Half-lined body"],
    sizes: ["S", "M", "L", "XL"],
  },
  "draped-tunic": {
    name: "Asymmetric Draped Tunic",
    brand: "Kei-Punk",
    price: 18200,
    image: A + "item-draped-tunic.png",
    category: "Tops",
    description:
      "Washed raw hemp with a bias-cut waterfall drape. One side falls long, the other is cropped high for an off-kilter line.",
    details: ["Washed raw hemp", "Bias-cut waterfall drape", "Asymmetric hem", "Hand-finished edges"],
    sizes: ["S", "M", "L", "XL"],
  },
  "pleated-trousers": {
    name: "Pleated Raw-Hem Trousers",
    brand: "Kei-Punk",
    price: 16400,
    image: A + "item-pleated-trousers.png",
    category: "Bottoms",
    description:
      "A double-front pleat in a 13oz selvedge weave, finished with raw split cuffs that fray with wear.",
    details: ["13oz selvedge weave", "Double-front pleat", "Raw split cuffs", "Relaxed straight leg"],
    sizes: ["28", "30", "32", "34", "36"],
  },
  "kimono-parka": {
    name: "Layered Technical Kimono Parka",
    brand: "Kei-Punk",
    price: 32000,
    image: A + "item-kimono-parka.png",
    category: "Outerwear",
    description:
      "A ripstop three-layer membrane cut like a kimono, closed with magnetic Fidlock hardware and layered over a removable liner.",
    details: ["3-layer ripstop membrane", "Magnetic Fidlock closures", "Removable liner", "Taped seams"],
    sizes: ["S", "M", "L", "XL"],
  },
  "platform-boots": {
    name: "Split-Toe Platform Boots",
    brand: "Kei-Punk",
    price: 28000,
    image: A + "item-platform-boots.png",
    category: "Footwear",
    description:
      "Vegetable-tanned calfskin on a 65mm sculpted EVA heel, with a split toe and a heavy lugged sole.",
    details: ["Vegetable-tanned calfskin", "65mm sculpted EVA heel", "Split toe", "Lugged rubber sole"],
    sizes: ["36", "37", "38", "39", "40", "41"],
  },
  "orbital-ring": {
    name: "Silver Orbital Ring",
    brand: "Velvet & Mint",
    price: 4800,
    image: A + "item-orbital-ring.png",
    category: "Accessories",
    description:
      "Recycled 925 sterling silver with an oxidised molten contour. Each ring is cast once and left with its own organic edge.",
    details: ["Recycled 925 sterling silver", "Oxidised molten contour", "Hand-cast", "One of a kind"],
    sizes: ["5", "6", "7", "8", "9"],
  },
  "cardigan": {
    name: "Featherweight Merino Cardigan",
    brand: "Velvet & Mint",
    price: 12400,
    image: A + "item-draped-tunic.png",
    category: "Tops",
    description:
      "Ultra-fine 19.5-micron merino knitted to a featherweight gauge, finished with mother-of-pearl buttons.",
    details: ["19.5-micron merino", "Featherweight gauge", "Mother-of-pearl buttons", "Machine washable"],
    sizes: ["XS", "S", "M", "L"],
  },
  "twill-overshirt": {
    name: "Structured Twill Overshirt",
    brand: "Sora & Reed",
    price: 15800,
    image: A + "kei-punk-jacket.png",
    category: "Outerwear",
    description:
      "Japanese technical twill with a dry, papery hand and a concealed placket. Sharp enough to wear as a jacket.",
    details: ["Japanese technical twill", "Dry papery hand", "Concealed placket", "Two-way pockets"],
    sizes: ["S", "M", "L", "XL"],
  },
  "silk-dress": {
    name: "Bias-Cut Silk Georgette Dress",
    brand: "Kelli Folder Studio",
    price: 21600,
    image: A + "opaline-trousers.png",
    category: "Dresses",
    description:
      "Bias-cut mulberry silk georgette that moves like water, with a cowl back and a whisper-thin hem.",
    details: ["Mulberry silk georgette", "Bias-cut", "Cowl back", "French seams"],
    sizes: ["XS", "S", "M", "L"],
  },
  "linen-shirt": {
    name: "Relaxed Flax Linen Shirt",
    brand: "Sora & Reed",
    price: 6900,
    image: A + "kelli-folder-tee.png",
    category: "Tops",
    description:
      "Belgian flax linen, garment-washed for a lived-in softness and cut with a dropped shoulder and a boxy body.",
    details: ["Belgian flax linen", "Garment-washed", "Dropped shoulder", "Boxy body"],
    sizes: ["S", "M", "L", "XL"],
  },
  "aqua-polo": {
    name: "Aqua Mint Knit Polo",
    brand: "Velvet & Mint",
    price: 9800,
    image: A + "mist-overshirt.png",
    category: "Knitwear",
    description:
      "An aqua-mint alpaca-cotton blend with a fine rib and a relaxed camp collar. Soft, breathable, quietly bright.",
    details: ["Alpaca-cotton blend", "Fine rib knit", "Camp collar", "Relaxed fit"],
    sizes: ["S", "M", "L", "XL"],
  },
  "cashmere-crew": {
    name: "12-Gauge Cashmere Crewneck",
    brand: "Opaline Atelier",
    price: 18900,
    image: A + "item-kuro-blazer.png",
    category: "Knitwear",
    description:
      "12-gauge Mongolian cashmere with a seamless raglan and a low, easy neckline. The kind of knit you keep for a decade.",
    details: ["12-gauge Mongolian cashmere", "Seamless raglan", "Low neckline", "Fully fashioned"],
    sizes: ["S", "M", "L", "XL"],
  },
};

const HOME_ITEMS = [
  "kelli-folder-tee",
  "kei-punk-jacket",
  "opaline-trousers",
  "pearl-loafers",
  "iridescent-bag",
  "mist-overshirt",
];

const RECENT_ITEM_IDS = [
  "cardigan",
  "twill-overshirt",
  "silk-dress",
  "linen-shirt",
  "aqua-polo",
  "cashmere-crew",
];

const STORES = [
  {
    id: "kei-punk",
    name: "Kei-Punk",
    monogram: "KP",
    tag: "Punk / Kei",
    location: "Shibuya, Tokyo",
    pieces: 148,
    image: A + "aesthetic-punk.png",
    narrative:
      "Founded on the tension between precision and disorder, Kei-Punk reinterprets Tokyo street codes through hand-finished tailoring and deconstructed silhouettes.",
    items: ["kuro-blazer", "draped-tunic", "pleated-trousers", "kimono-parka", "platform-boots", "orbital-ring"],
  },
  {
    id: "kelli-folder",
    name: "Kelli Folder Studio",
    monogram: "KF",
    tag: "Coquette",
    location: "Le Marais, Paris",
    pieces: 96,
    image: A + "aesthetic-coquette.png",
    narrative:
      "Kelli Folder Studio folds softness into structure — origami pleats, pearl finishes and a romantic palette that never tips into costume.",
    items: ["kelli-folder-tee", "silk-dress", "aqua-polo"],
  },
  {
    id: "opaline",
    name: "Opaline Atelier",
    monogram: "OA",
    tag: "Quiet Luxury",
    location: "Brera, Milan",
    pieces: 132,
    image: A + "aesthetic-luxury.png",
    narrative:
      "Opaline Atelier is built on restraint: exceptional cloth, exact cuts and almost no noise. Pieces designed to outlive the season.",
    items: ["opaline-trousers", "cashmere-crew", "pearl-loafers"],
  },
  {
    id: "velvet-mint",
    name: "Velvet & Mint",
    monogram: "VM",
    tag: "Soft Pastel",
    location: "Copenhagen",
    pieces: 74,
    image: A + "aesthetic-pastel.png",
    narrative:
      "Velvet & Mint works in soft pastels and tactile knits — a gentle, tactile wardrobe with an easy, unhurried point of view.",
    items: ["aqua-polo", "linen-shirt", "draped-tunic"],
  },
  {
    id: "lumina-threads",
    name: "Lumina Threads",
    monogram: "LT",
    tag: "Golden Hour",
    location: "Lisbon",
    pieces: 110,
    image: A + "aesthetic-golden.png",
    narrative:
      "Lumina Threads chases light — iridescent surfaces, warm silk and pieces that seem to glow at the edge of the day.",
    items: ["mist-overshirt", "silk-dress", "iridescent-bag"],
  },
  {
    id: "sora-reed",
    name: "Sora & Reed",
    monogram: "SR",
    tag: "Dark Academia",
    location: "Seoul",
    pieces: 88,
    image: A + "aesthetic-academia.png",
    narrative:
      "Sora & Reed dresses the library after hours: technical twill, oxblood book tones and tailoring borrowed from another century.",
    items: ["kei-punk-jacket", "twill-overshirt", "kuro-blazer"],
  },
];

const AESTHETICS = [
  { id: "punk", name: "Punk / Kei", count: 28, image: A + "aesthetic-punk.png", items: ["kuro-blazer", "draped-tunic", "pleated-trousers", "kimono-parka", "platform-boots", "orbital-ring"] },
  { id: "coquette", name: "Coquette", count: 34, image: A + "aesthetic-coquette.png", items: ["draped-tunic", "silk-dress", "pearl-loafers", "orbital-ring"] },
  { id: "academia", name: "Dark Academia", count: 26, image: A + "aesthetic-academia.png", items: ["kuro-blazer", "twill-overshirt", "linen-shirt", "cashmere-crew"] },
  { id: "study", name: "Lo-Fi Study", count: 19, image: A + "aesthetic-study.png", items: ["linen-shirt", "cardigan", "cashmere-crew"] },
  { id: "golden", name: "Golden Hour", count: 31, image: A + "aesthetic-golden.png", items: ["silk-dress", "opaline-trousers", "iridescent-bag"] },
  { id: "pastel", name: "Soft Pastel", count: 22, image: A + "aesthetic-pastel.png", items: ["aqua-polo", "cardigan", "pearl-loafers"] },
  { id: "cinema", name: "Cyber Noir", count: 20, image: A + "aesthetic-cinema.png", items: ["kuro-blazer", "kimono-parka", "platform-boots"] },
  { id: "twilight", name: "Pinterest Twilight", count: 45, image: A + "aesthetic-twilight.png", items: ["silk-dress", "iridescent-bag", "orbital-ring"] },
  { id: "anime", name: "Anime Lo-Fi", count: 27, image: A + "aesthetic-anime.png", items: ["kimono-parka", "platform-boots", "mist-overshirt"] },
  { id: "luxury", name: "Quiet Luxury", count: 38, image: A + "aesthetic-luxury.png", items: ["opaline-trousers", "cashmere-crew", "pearl-loafers", "kuro-blazer"] },
  { id: "maximalist", name: "Maximalist", count: 17, image: A + "aesthetic-maximalist.png", items: ["orbital-ring", "iridescent-bag", "kimono-parka", "silk-dress"] },
];

const RECENT_AESTHETICS = [
  { id: "luxury", time: "2h ago" },
  { id: "punk", time: "5h ago" },
  { id: "coquette", time: "1d ago" },
  { id: "luxury", time: "2d ago", label: "Minimalist" },
  { id: "anime", time: "3d ago" },
];

const money = (n) => "Rs. " + n.toLocaleString("en-IN");

/* ---------------- shared chrome ---------------- */

function header(active) {
  const link = (route, label, icon) => {
    const cls = active === route ? "nav-link is-active" : "nav-link";
    return `<a href="#/${route}" class="${cls}" data-link="${route}">${
      icon ? `<img src="${icon}" alt="" class="nav-ico" />` : ""
    }<span>${label}</span></a>`;
  };
  return `
  <header class="site-header">
    <div class="header-inner">
      <a href="#/home" class="brand" data-link="home" aria-label="Opallise home">
        <img src="${A}logo.png" alt="" class="brand-mark" />
        <span class="brand-word">Opallise</span>
      </a>
      <nav class="main-nav" aria-label="Primary">
        ${link("home", "Home", A + "icon-home.svg")}
        ${link("stores", "Stores")}
        ${link("aesthetics", "Aesthetics")}
        ${link("recent", "Recent")}
      </nav>
      <div class="header-tools">
        <button class="icon-btn" aria-label="Search"><img src="${A}icon-search.svg" alt="" /></button>
        <button class="icon-btn" aria-label="Wishlist"><img src="${A}icon-heart.svg" alt="" /></button>
        <img src="${A}profile.png" alt="Your profile" class="avatar" />
      </div>
    </div>
  </header>`;
}

function footer() {
  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <img src="${A}logo.png" alt="" class="brand-mark" />
        <span class="brand-word">Opallise</span>
        <p>A curated marketplace of fashion, aesthetics and independent stores.</p>
      </div>
      <div class="footer-cols">
        <div><h4>Explore</h4><a href="#/home" data-link="home">Home</a><a href="#/stores" data-link="stores">Stores</a><a href="#/aesthetics" data-link="aesthetics">Aesthetics</a><a href="#/recent" data-link="recent">Recent</a></div>
        <div><h4>Company</h4><a href="#/home" data-link="home">About</a><a href="#/home" data-link="home">Journal</a><a href="#/home" data-link="home">Careers</a></div>
        <div><h4>Support</h4><a href="#/home" data-link="home">Shipping</a><a href="#/home" data-link="home">Returns</a><a href="#/home" data-link="home">Contact</a></div>
      </div>
    </div>
    <div class="footer-base">© ${new Date().getFullYear()} Opallise. Crafted with intention.</div>
  </footer>`;
}

/* ---------------- cards ---------------- */

function itemCard(id) {
  const it = ITEMS[id];
  if (!it) return "";
  return `
  <article class="item-card" data-link="item/${id}" tabindex="0" role="link" aria-label="${it.name}">
    <div class="item-media"><img src="${it.image}" alt="${it.name}" loading="lazy" /></div>
    <div class="item-meta">
      <span class="item-brand">${it.brand}</span>
      <h3 class="item-name">${it.name}</h3>
      <span class="item-price">${money(it.price)}</span>
    </div>
  </article>`;
}

function storeCard(s) {
  return `
  <article class="store-card" data-link="selection/${s.id}" tabindex="0" role="link" aria-label="${s.name}">
    <div class="store-media">
      <img src="${s.image}" alt="" loading="lazy" />
      <span class="store-monogram">${s.monogram}</span>
      <span class="store-tag">${s.tag}</span>
    </div>
    <div class="store-meta">
      <h3>${s.name}</h3>
      <span class="muted">${s.location} · ${s.pieces} pieces</span>
    </div>
  </article>`;
}

function aestheticCard(a) {
  return `
  <article class="aesthetic-card" data-link="selection/${a.id}" tabindex="0" role="link" aria-label="${a.name}">
    <div class="aesthetic-media"><img src="${a.image}" alt="" loading="lazy" /></div>
    <div class="aesthetic-meta">
      <h3>${a.name}</h3>
      <span class="pill-count">${a.count} pieces</span>
    </div>
  </article>`;
}

/* ---------------- views ---------------- */

function viewLogin() {
  return `
  <main class="login">
    <section class="login-visual">
      <img src="${A}aesthetic-luxury.png" alt="" />
      <div class="login-visual-copy">
        <span class="kicker">Vol. 04 — Autumn</span>
        <h2>Wear the feeling you keep chasing.</h2>
      </div>
    </section>
    <section class="login-panel">
      <div class="login-inner">
        <a href="#/home" class="brand" data-link="home">
          <img src="${A}logo.png" alt="" class="brand-mark" />
          <span class="brand-word">Opallise</span>
        </a>
        <h1 class="login-title">Log in or sign up</h1>
        <p class="login-sub">One account for every aesthetic, store and piece you love.</p>
        <form class="login-form" data-login>
          <label>Email<input type="email" name="email" placeholder="you@opallise.com" autocomplete="email" required /></label>
          <label>Password<input type="password" name="password" placeholder="••••••••" autocomplete="current-password" required /></label>
          <button type="submit" class="btn-primary">Continue</button>
        </form>
        <div class="login-divider"><span>or</span></div>
        <button class="btn-ghost" data-link="home">Continue as guest</button>
        <p class="login-fine">By continuing you agree to our Terms and Privacy Policy.</p>
      </div>
    </section>
  </main>`;
}

function viewHome() {
  return `
  ${header("home")}
  <main class="page">
    <section class="hero">
      <img src="${A}aesthetic-twilight.png" alt="" />
      <div class="hero-veil"></div>
      <div class="hero-copy">
        <span class="kicker">New Season · Vol. 04</span>
        <h1>Wear the feeling you keep chasing.</h1>
        <p>Fashion, aesthetics and independent stores — curated into one quiet, considered place.</p>
        <div class="hero-actions">
          <a class="btn-primary" href="#/aesthetics" data-link="aesthetics">Explore aesthetics</a>
          <a class="btn-outline" href="#/stores" data-link="stores">Browse stores</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div><span class="kicker">Editor's pick</span><h2>Curated for you</h2></div>
        <a class="text-link" href="#/selection/kei-punk" data-link="selection/kei-punk">View all ${arrow()}</a>
      </div>
      <div class="grid grid-4">${HOME_ITEMS.map(itemCard).join("")}</div>
    </section>

    <section class="section section-tint">
      <div class="section-head">
        <div><span class="kicker">Moods</span><h2>Shop by aesthetic</h2></div>
        <a class="text-link" href="#/aesthetics" data-link="aesthetics">All aesthetics ${arrow()}</a>
      </div>
      <div class="row-scroll">${AESTHETICS.slice(0, 8).map(aestheticCard).join("")}</div>
    </section>

    <section class="section">
      <div class="section-head">
        <div><span class="kicker">Independent</span><h2>Stores we love</h2></div>
        <a class="text-link" href="#/stores" data-link="stores">All stores ${arrow()}</a>
      </div>
      <div class="grid grid-3">${STORES.slice(0, 3).map(storeCard).join("")}</div>
    </section>
  </main>
  ${footer()}`;
}

function viewStores() {
  return `
  ${header("stores")}
  <main class="page">
    <section class="page-head">
      <span class="kicker">Independent</span>
      <h1>Stores</h1>
      <p>Independent labels and ateliers, each with its own aesthetic and point of view.</p>
    </section>
    <section class="section section-flush">
      <div class="grid grid-3">${STORES.map(storeCard).join("")}</div>
    </section>
  </main>
  ${footer()}`;
}

function viewAesthetics() {
  return `
  ${header("aesthetics")}
  <main class="page">
    <section class="page-head">
      <span class="kicker">Moods</span>
      <h1>Aesthetics</h1>
      <p>Pick a feeling. We'll pull the pieces, stores and silhouettes that belong to it.</p>
    </section>
    <section class="section section-flush">
      <div class="grid grid-4">${AESTHETICS.map(aestheticCard).join("")}</div>
    </section>
  </main>
  ${footer()}`;
}

function viewRecent() {
  const aesthetics = RECENT_AESTHETICS.map((r) => {
    const a = AESTHETICS.find((x) => x.id === r.id);
    if (!a) return "";
    return `
    <article class="aesthetic-card" data-link="selection/${a.id}" tabindex="0" role="link">
      <div class="aesthetic-media">
        <img src="${a.image}" alt="" loading="lazy" />
        <span class="time-chip">${r.time}</span>
      </div>
      <div class="aesthetic-meta"><h3>${r.label || a.name}</h3><span class="pill-count">${a.count} pieces</span></div>
    </article>`;
  }).join("");

  return `
  ${header("recent")}
  <main class="page">
    <section class="page-head">
      <span class="kicker">Pick up where you left off</span>
      <h1>Recent</h1>
      <p>The aesthetics you were exploring and the pieces you lingered on.</p>
    </section>
    <section class="section section-flush">
      <h2 class="subhead">Recent aesthetics</h2>
      <div class="grid grid-5">${aesthetics}</div>
    </section>
    <section class="section section-flush">
      <h2 class="subhead">Recent clothing items</h2>
      <div class="grid grid-3">${RECENT_ITEM_IDS.map(itemCard).join("")}</div>
    </section>
  </main>
  ${footer()}`;
}

function selectionData(id) {
  const store = STORES.find((s) => s.id === id);
  if (store) {
    return {
      id,
      name: store.name,
      monogram: store.monogram,
      tag: store.tag,
      location: store.location,
      pieces: store.pieces,
      image: store.image,
      narrative: store.narrative,
      items: store.items,
    };
  }
  const a = AESTHETICS.find((x) => x.id === id);
  if (a) {
    return {
      id,
      name: a.name,
      monogram: a.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase(),
      tag: "Aesthetic",
      location: "Curated mood",
      pieces: a.count,
      image: a.image,
      narrative: `A study in ${a.name.toLowerCase()} — a curated edit of silhouettes, textures and stores that share the same atmosphere.`,
      items: a.items,
    };
  }
  return null;
}

function viewSelection(id) {
  const data = selectionData(id);
  if (!data) return viewNotFound();

  const filters = ["All", ...Array.from(new Set(data.items.map((i) => ITEMS[i].category)))];
  return `
  ${header("")}
  <main class="page">
    <section class="selection-hero">
      <img src="${data.image}" alt="" />
      <div class="selection-veil"></div>
      <div class="selection-copy">
        <a class="back-link" href="#/stores" data-link="stores">${arrowBack()} Back</a>
        <span class="kicker">${data.tag} · ${data.location}</span>
        <h1>${data.name}</h1>
        <p>${data.narrative}</p>
        <span class="selection-count">${data.pieces} curated pieces</span>
      </div>
    </section>

    <section class="section section-flush">
      <div class="filter-bar">
        <div class="filters" data-filters>
          ${filters.map((f, i) => `<button class="filter-pill${i === 0 ? " is-active" : ""}" data-filter="${f}">${f}</button>`).join("")}
        </div>
        <span class="filter-count" data-count>${data.items.length} items</span>
      </div>
      <div class="grid grid-3" data-selection-grid>
        ${data.items.map((i) => `<div class="sel-item" data-cat="${ITEMS[i].category}">${itemCard(i)}</div>`).join("")}
      </div>
    </section>
  </main>
  ${footer()}`;
}

function viewItem(id) {
  const it = ITEMS[id];
  if (!it) return viewNotFound();
  const related = HOME_ITEMS.filter((x) => x !== id).slice(0, 4);
  return `
  ${header("")}
  <main class="page">
    <div class="breadcrumb">
      <a href="#/home" data-link="home">Home</a><span>/</span>
      <a href="#/stores" data-link="stores">Stores</a><span>/</span>
      <span>${it.name}</span>
    </div>

    <section class="item-detail">
      <div class="gallery">
        <div class="gallery-thumbs" data-thumbs>
          ${[it.image, ...HOME_ITEMS.filter((x) => x !== id).slice(0, 2).map((x) => ITEMS[x].image)]
            .map((src, i) => `<button class="thumb${i === 0 ? " is-active" : ""}" data-thumb="${src}"><img src="${src}" alt="" /></button>`)
            .join("")}
        </div>
        <div class="gallery-main"><img src="${it.image}" alt="${it.name}" data-gallery-main /></div>
      </div>

      <div class="item-info">
        <span class="item-brand">${it.brand}</span>
        <h1 class="item-title">${it.name}</h1>
        <div class="item-price-lg">${money(it.price)}</div>
        <p class="item-desc">${it.description}</p>

        <div class="option-block">
          <div class="option-label"><span>Size</span><button class="size-guide">Size guide</button></div>
          <div class="sizes" data-sizes>
            ${it.sizes.map((s, i) => `<button class="size-btn${i === 0 ? " is-active" : ""}" data-size="${s}">${s}</button>`).join("")}
          </div>
        </div>

        <button class="btn-primary btn-block" data-add="${it.name}">Add to bag</button>

        <ul class="detail-list">
          ${it.details.map((d) => `<li>${d}</li>`).join("")}
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="section-head"><div><span class="kicker">You may also like</span><h2>More from the edit</h2></div></div>
      <div class="grid grid-4">${related.map(itemCard).join("")}</div>
    </section>
  </main>
  ${footer()}`;
}

function viewNotFound() {
  return `
  ${header("")}
  <main class="page page-center">
    <span class="kicker">404</span>
    <h1>This page slipped away.</h1>
    <p>The piece or store you were looking for isn't here.</p>
    <a class="btn-primary" href="#/home" data-link="home">Back to home</a>
  </main>
  ${footer()}`;
}

/* ---------------- icons ---------------- */

function arrow() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
}
function arrowBack() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>`;
}

/* ---------------- router ---------------- */

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, "");
  if (!raw) return { name: "login" };
  const [name, id] = raw.split("/");
  return { name, id };
}

function render() {
  const { name, id } = parseRoute();
  const app = document.getElementById("app");
  let html;
  switch (name) {
    case "login": html = viewLogin(); break;
    case "home": html = viewHome(); break;
    case "stores": html = viewStores(); break;
    case "aesthetics": html = viewAesthetics(); break;
    case "recent": html = viewRecent(); break;
    case "selection": html = viewSelection(id); break;
    case "item": html = viewItem(id); break;
    default: html = viewNotFound();
  }
  app.innerHTML = html;
  window.scrollTo({ top: 0 });
}

function navigate(route) {
  location.hash = "#/" + route;
}

/* ---------------- events ---------------- */

let toastTimer;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

document.addEventListener("click", (e) => {
  const linkEl = e.target.closest("[data-link]");
  if (linkEl) {
    e.preventDefault();
    navigate(linkEl.dataset.link);
    return;
  }

  const filter = e.target.closest("[data-filter]");
  if (filter) {
    const bar = filter.closest("[data-filters]");
    bar.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("is-active"));
    filter.classList.add("is-active");
    const val = filter.dataset.filter;
    const grid = document.querySelector("[data-selection-grid]");
    let visible = 0;
    grid.querySelectorAll(".sel-item").forEach((n) => {
      const show = val === "All" || n.dataset.cat === val;
      n.style.display = show ? "" : "none";
      if (show) visible++;
    });
    const countEl = document.querySelector("[data-count]");
    if (countEl) countEl.textContent = visible + " items";
    return;
  }

  const thumb = e.target.closest("[data-thumb]");
  if (thumb) {
    document.querySelectorAll(".thumb").forEach((t) => t.classList.remove("is-active"));
    thumb.classList.add("is-active");
    document.querySelector("[data-gallery-main]").src = thumb.dataset.thumb;
    return;
  }

  const size = e.target.closest("[data-size]");
  if (size) {
    size.closest("[data-sizes]").querySelectorAll(".size-btn").forEach((b) => b.classList.remove("is-active"));
    size.classList.add("is-active");
    return;
  }

  const add = e.target.closest("[data-add]");
  if (add) {
    toast(`"${add.dataset.add}" added to your bag`);
    return;
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest("[role='link'][data-link]");
    if (card) {
      e.preventDefault();
      navigate(card.dataset.link);
    }
  }
});

document.addEventListener("submit", (e) => {
  if (e.target.matches("[data-login]")) {
    e.preventDefault();
    navigate("home");
  }
});

window.addEventListener("hashchange", render);
render();
