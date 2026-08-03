import React, { useState, useEffect, useMemo } from "react";
import {
  ShoppingBag, X, Plus, Minus, ChevronRight, MapPin, Calendar,
  Mail, Phone, Menu, Check, Lock, Trash2, Sparkles, ArrowRight,
  User, MessageSquare, LayoutGrid, Package, ClipboardList, Scissors
} from "lucide-react";

/* ---------------------------------------------------------
   HARSHA DESIGNER STUDIO
   Palette: Ink Plum / Ivory Silk / Marigold Gold / Zari Maroon /
            Charcoal Thread / Sage Thread
   Display: Cormorant Garamond · Body: Jost · Utility: IBM Plex Mono
--------------------------------------------------------- */

const COLORS = {
  ink: "#241820",
  ivory: "#F7F0E3",
  gold: "#C89B3C",
  maroon: "#7C2B3B",
  charcoal: "#362B2E",
  sage: "#7C8A63",
};

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");

/* ---------------- Seed data ---------------- */

const SEED_PRODUCTS = [
  { id: "p1", name: "Zari Bloom Bridal Lehenga", category: "Bridal", price: 68500, silhouette: "lehenga",
    colors: [{ name: "Maroon", hex: "#7C2B3B" }, { name: "Emerald", hex: "#2F5D50" }, { name: "Wine", hex: "#4A1F2B" }],
    desc: "Hand-embroidered zari work over silk, built for the main ceremony." },
  { id: "p2", name: "Marigold Sangeet Lehenga", category: "Festive", price: 42000, silhouette: "lehenga",
    colors: [{ name: "Marigold", hex: "#C89B3C" }, { name: "Coral", hex: "#D9755F" }, { name: "Ivory", hex: "#E9DCC0" }],
    desc: "Mirror-work lehenga made to move — for the dance floor nights." },
  { id: "p3", name: "Ivory Silk Reception Gown", category: "Festive", price: 55000, silhouette: "gown",
    colors: [{ name: "Ivory", hex: "#E9DCC0" }, { name: "Champagne", hex: "#D8C08A" }, { name: "Blush", hex: "#E3B7B0" }],
    desc: "A structured silk gown with a low back, cut for the reception entry." },
  { id: "p4", name: "Midnight Zari Saree", category: "Festive", price: 31000, silhouette: "saree",
    colors: [{ name: "Midnight", hex: "#241820" }, { name: "Gold", hex: "#C89B3C" }, { name: "Sage", hex: "#7C8A63" }],
    desc: "Handloom saree with a gold zari border, pre-draped on request." },
  { id: "p5", name: "Heritage Sherwani", category: "Groom's Wear", price: 47500, silhouette: "sherwani",
    colors: [{ name: "Ivory", hex: "#E9DCC0" }, { name: "Maroon", hex: "#7C2B3B" }, { name: "Charcoal", hex: "#362B2E" }],
    desc: "Structured bandhgala sherwani with hand-finished button work." },
  { id: "p6", name: "Indo-Fusion Cape Set", category: "Indo-Western", price: 26500, silhouette: "indo",
    colors: [{ name: "Sage", hex: "#7C8A63" }, { name: "Blush", hex: "#E3B7B0" }, { name: "Charcoal", hex: "#362B2E" }],
    desc: "Draped cape over a fitted dhoti pant — built for cocktail functions." },
  { id: "p7", name: "Handloom Cotton Kurta Set", category: "Casual", price: 6800, silhouette: "kurta",
    colors: [{ name: "Ivory", hex: "#E9DCC0" }, { name: "Sage", hex: "#7C8A63" }, { name: "Maroon", hex: "#7C2B3B" }],
    desc: "Everyday handloom cotton, block-printed, studio-tailored fit." },
  { id: "p8", name: "Studio Draped Co-ord", category: "Casual", price: 9200, silhouette: "indo",
    colors: [{ name: "Charcoal", hex: "#362B2E" }, { name: "Ivory", hex: "#E9DCC0" }, { name: "Marigold", hex: "#C89B3C" }],
    desc: "A relaxed draped co-ord set, made for studio-to-street days." },
];

const SEED_PORTFOLIO = [
  { id: "f1", title: "The Zari Bloom Edit", category: "Bridal", silhouette: "lehenga",
    blurb: "Hand-embroidered zari florals on a full bridal lehenga, six weeks in the making." },
  { id: "f2", title: "Sangeet Nights", category: "Sangeet & Festive", silhouette: "lehenga",
    blurb: "Mirror-work and a lighter hand, cut so it moves with the choreography." },
  { id: "f3", title: "Ivory Reception", category: "Reception", silhouette: "gown",
    blurb: "A structured silk gown built around one clean, uninterrupted line." },
  { id: "f4", title: "Thread & Gold", category: "Bridal", silhouette: "saree",
    blurb: "A handloom saree with a zari border, draped fresh on the day." },
  { id: "f5", title: "The Groom's Table", category: "Groom's Wear", silhouette: "sherwani",
    blurb: "Bandhgala tailoring with hand-finished buttons, fit across three sittings." },
  { id: "f6", title: "Indo Fusion Story", category: "Indo-Western", silhouette: "indo",
    blurb: "A cape-and-dhoti set built for a cocktail function that broke tradition on purpose." },
  { id: "f7", title: "Handloom Diaries", category: "Casual Edit", silhouette: "kurta",
    blurb: "Block-printed handloom cotton, tailored the way a daily piece should be." },
  { id: "f8", title: "Draped in Sage", category: "Casual Edit", silhouette: "indo",
    blurb: "A relaxed drape in sage cotton, styled for a studio-to-street day." },
];

const SILHOUETTES = {
  lehenga: (c) => (
    <g>
      <path d="M50 20 L38 45 L20 100 L80 100 L62 45 Z" fill={c} opacity="0.85" />
      <rect x="42" y="14" width="16" height="14" rx="3" fill={c} />
      <path d="M20 100 Q50 108 80 100" stroke={c} strokeWidth="2" fill="none" opacity="0.6" />
    </g>
  ),
  gown: (c) => (
    <g>
      <path d="M50 18 L40 40 L28 100 L72 100 L60 40 Z" fill={c} opacity="0.85" />
      <rect x="43" y="12" width="14" height="12" rx="3" fill={c} />
      <path d="M40 40 L60 40" stroke={COLORS.ivory} strokeWidth="1.5" opacity="0.5" />
    </g>
  ),
  saree: (c) => (
    <g>
      <path d="M32 24 L28 100 L46 100 L50 30 L54 100 L72 100 L68 24 Z" fill={c} opacity="0.85" />
      <path d="M50 24 L60 95" stroke={COLORS.ivory} strokeWidth="1.5" opacity="0.4" />
    </g>
  ),
  sherwani: (c) => (
    <g>
      <path d="M35 20 L30 100 L70 100 L65 20 L58 30 L50 24 L42 30 Z" fill={c} opacity="0.85" />
      <rect x="46" y="14" width="8" height="10" fill={c} />
    </g>
  ),
  indo: (c) => (
    <g>
      <path d="M50 16 L26 60 L36 100 L64 100 L74 60 Z" fill={c} opacity="0.8" />
      <path d="M50 16 L50 70" stroke={COLORS.ivory} strokeWidth="1.5" opacity="0.4" />
    </g>
  ),
  kurta: (c) => (
    <g>
      <path d="M38 22 L32 100 L68 100 L62 22 L54 28 L46 28 Z" fill={c} opacity="0.85" />
      <rect x="45" y="14" width="10" height="10" rx="2" fill={c} />
    </g>
  ),
};

function Silhouette({ type, hex, size = 64 }) {
  const draw = SILHOUETTES[type] || SILHOUETTES.kurta;
  return (
    <svg viewBox="0 0 100 116" width={size} height={size * 1.16} aria-hidden="true">
      {draw(hex)}
    </svg>
  );
}

/* ---------------- Hang-tag card wrapper (signature element) ---------------- */

function TagCard({ children, rotate = -1, style = {}, className = "" }) {
  return (
    <div className={`hds-tag ${className}`} style={{ "--rot": `${rotate}deg`, ...style }}>
      <span className="hds-tag-hole" />
      {children}
    </div>
  );
}

/* ---------------- Storage helpers ---------------- */

async function loadShared(key, fallback) {
  try {
    const res = await window.storage.get(key, true);
    return res ? JSON.parse(res.value) : fallback;
  } catch {
    return fallback;
  }
}
async function saveShared(key, value) {
  try { await window.storage.set(key, JSON.stringify(value), true); } catch {}
}
async function loadPersonal(key, fallback) {
  try {
    const res = await window.storage.get(key, false);
    return res ? JSON.parse(res.value) : fallback;
  } catch {
    return fallback;
  }
}
async function savePersonal(key, value) {
  try { await window.storage.set(key, JSON.stringify(value), false); } catch {}
}
async function listShared(prefix) {
  try {
    const res = await window.storage.list(prefix, true);
    return res?.keys || [];
  } catch {
    return [];
  }
}

/* ==================================================================== */

export default function App() {
  const [ready, setReady] = useState(false);
  const [view, setView] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const [products, setProducts] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeProduct, setActiveProduct] = useState(null);
  const [toast, setToast] = useState("");

  // init
  useEffect(() => {
    (async () => {
      let p = await loadShared("hds:products", null);
      if (!p) { p = SEED_PRODUCTS; await saveShared("hds:products", p); }
      let f = await loadShared("hds:portfolio", null);
      if (!f) { f = SEED_PORTFOLIO; await saveShared("hds:portfolio", f); }
      const c = await loadPersonal("hds:cart", []);
      setProducts(p); setPortfolio(f); setCart(c);
      setReady(true);
    })();
  }, []);

  useEffect(() => { if (ready) savePersonal("hds:cart", cart); }, [cart, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const prod = products.find((p) => p.id === item.productId);
      return sum + (prod ? prod.price * item.qty : 0);
    }, 0);
  }, [cart, products]);

  function addToCart(product, color, qty) {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === product.id && i.color === color);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { id: uid(), productId: product.id, color, qty }];
    });
    setToast(`Added ${product.name} to your bag`);
  }
  function updateQty(id, delta) {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));
  }
  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function go(v) {
    setView(v);
    setMenuOpen(false);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  if (!ready) {
    return (
      <div className="hds-root hds-loading">
        <GlobalStyle />
        <Scissors size={22} />
        <span>Opening the studio…</span>
      </div>
    );
  }

  return (
    <div className="hds-root">
      <GlobalStyle />
      <Nav view={view} go={go} menuOpen={menuOpen} setMenuOpen={setMenuOpen}
           cartCount={cartCount} onCart={() => setCartOpen(true)} />

      <main className="hds-main">
        {view === "home" && <Home go={go} portfolio={portfolio.slice(0, 4)} products={products.slice(0, 3)} openProduct={setActiveProduct} />}
        {view === "portfolio" && <Portfolio items={portfolio} />}
        {view === "shop" && <Shop products={products} openProduct={setActiveProduct} />}
        {view === "book" && <Book onSubmitted={() => setToast("Appointment request sent")} />}
        {view === "contact" && <Contact onSubmitted={() => setToast("Message sent — we'll reply soon")} />}
        {view === "checkout" && (
          <Checkout
            cart={cart} products={products} total={cartTotal}
            onPlaced={(orderId) => { setCart([]); setToast(`Order placed — ref ${orderId}`); go("home"); }}
            onBack={() => go("shop")}
          />
        )}
        {view === "admin" && <Admin products={products} setProducts={setProducts}
             portfolio={portfolio} setPortfolio={setPortfolio} />}
      </main>

      <Footer go={go} />

      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onAdd={(color, qty) => { addToCart(activeProduct, color, qty); setActiveProduct(null); }}
        />
      )}

      <CartDrawer
        open={cartOpen} onClose={() => setCartOpen(false)}
        cart={cart} products={products} total={cartTotal}
        onQty={updateQty} onRemove={removeFromCart}
        onCheckout={() => { setCartOpen(false); go("checkout"); }}
      />

      {toast && <div className="hds-toast"><Check size={15} /> {toast}</div>}
    </div>
  );
}

/* ---------------- Nav ---------------- */

function Nav({ view, go, menuOpen, setMenuOpen, cartCount, onCart }) {
  const links = [
    ["home", "Studio"], ["portfolio", "Portfolio"], ["shop", "Collection"],
    ["book", "Book a Fitting"], ["contact", "Contact"],
  ];
  return (
    <header className="hds-nav">
      <button className="hds-wordmark" onClick={() => go("home")}>
        <span className="hds-wordmark-main">Harsha</span>
        <span className="hds-wordmark-sub">Designer Studio</span>
      </button>
      <nav className={`hds-links ${menuOpen ? "open" : ""}`}>
        {links.map(([id, label]) => (
          <button key={id} className={view === id ? "active" : ""} onClick={() => go(id)}>{label}</button>
        ))}
      </nav>
      <div className="hds-nav-actions">
        <button className="hds-cart-btn" onClick={onCart} aria-label="Open bag">
          <ShoppingBag size={19} />
          {cartCount > 0 && <span className="hds-cart-count">{cartCount}</span>}
        </button>
        <button className="hds-menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
}

/* ---------------- Home ---------------- */

function Home({ go, portfolio, products, openProduct }) {
  return (
    <>
      <section className="hds-hero">
        <div className="hds-hero-copy">
          <span className="hds-eyebrow"><Sparkles size={13} /> Custom couture · Hyderabad</span>
          <h1>Tailored<br />to your<br /><em>story.</em></h1>
          <p>Bridal, festive and everyday wear, cut and finished by hand at our Hyderabad
             studio. Every piece starts with a conversation, not a size chart.</p>
          <div className="hds-hero-actions">
            <button className="hds-btn primary" onClick={() => go("shop")}>
              Explore the collection <ArrowRight size={16} />
            </button>
            <button className="hds-btn ghost" onClick={() => go("book")}>Book a fitting</button>
          </div>
        </div>
        <div className="hds-hero-tags">
          {products.map((p, i) => (
            <TagCard key={p.id} rotate={i % 2 ? 2 : -2} className="hds-hero-tag" style={{ "--delay": `${i * 90}ms` }}>
              <Silhouette type={p.silhouette} hex={COLORS.maroon} size={54} />
              <div className="hds-tag-name">{p.name}</div>
              <div className="hds-tag-price">{inr(p.price)}</div>
            </TagCard>
          ))}
        </div>
      </section>

      <section className="hds-section">
        <div className="hds-section-head">
          <h2>From the lookbook</h2>
          <button className="hds-textlink" onClick={() => go("portfolio")}>View portfolio <ChevronRight size={15} /></button>
        </div>
        <div className="hds-grid hds-grid-4">
          {portfolio.map((item) => (
            <TagCard key={item.id} rotate={(item.id.charCodeAt(1) % 3) - 1}>
              <div className="hds-swatch" style={{ background: "var(--ink)" }}>
                <Silhouette type={item.silhouette} hex={COLORS.gold} size={62} />
              </div>
              <div className="hds-tag-eyebrow">{item.category}</div>
              <div className="hds-tag-name">{item.title}</div>
            </TagCard>
          ))}
        </div>
      </section>

      <section className="hds-section">
        <div className="hds-section-head">
          <h2>New in the studio</h2>
          <button className="hds-textlink" onClick={() => go("shop")}>Shop all <ChevronRight size={15} /></button>
        </div>
        <div className="hds-grid hds-grid-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={() => openProduct(p)} />
          ))}
        </div>
      </section>

      <section className="hds-cta-band">
        <div>
          <h3>Not sure what you're looking for?</h3>
          <p>Come by the studio for a consultation — we'll sketch it out together.</p>
        </div>
        <button className="hds-btn primary" onClick={() => go("book")}>Book a consultation</button>
      </section>
    </>
  );
}

/* ---------------- Portfolio ---------------- */

function Portfolio({ items }) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <section className="hds-section">
      <PageHeading eyebrow="Lookbook" title="Portfolio" desc="A running record of what's left the studio — for reference, not for sale." />
      <FilterBar categories={categories} value={filter} onChange={setFilter} />
      <div className="hds-grid hds-grid-4">
        {shown.map((item) => (
          <TagCard key={item.id} rotate={(item.id.charCodeAt(1) % 3) - 1}>
            <div className="hds-swatch" style={{ background: "var(--ink)" }}>
              <Silhouette type={item.silhouette} hex={COLORS.gold} size={68} />
            </div>
            <div className="hds-tag-eyebrow">{item.category}</div>
            <div className="hds-tag-name">{item.title}</div>
            <p className="hds-tag-blurb">{item.blurb}</p>
          </TagCard>
        ))}
      </div>
      {shown.length === 0 && <EmptyState text="Nothing filed under this category yet." />}
    </section>
  );
}

/* ---------------- Shop ---------------- */

function Shop({ products, openProduct }) {
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <section className="hds-section">
      <PageHeading eyebrow="Shop" title="The Collection" desc="Prices include studio tailoring. Pick a colour, place your order, collect it at the studio." />
      <FilterBar categories={categories} value={filter} onChange={setFilter} />
      <div className="hds-grid hds-grid-3">
        {shown.map((p) => <ProductCard key={p.id} product={p} onOpen={() => openProduct(p)} />)}
      </div>
      {shown.length === 0 && <EmptyState text="No pieces in this category right now." />}
    </section>
  );
}

function ProductCard({ product, onOpen }) {
  return (
    <TagCard rotate={(product.id.charCodeAt(1) % 3) - 1}>
      <button className="hds-tag-clickable" onClick={onOpen}>
        <div className="hds-swatch" style={{ background: "var(--charcoal)" }}>
          <Silhouette type={product.silhouette} hex={COLORS.ivory} size={68} />
        </div>
        <div className="hds-tag-eyebrow">{product.category}</div>
        <div className="hds-tag-name">{product.name}</div>
        <div className="hds-tag-price">{inr(product.price)}</div>
        <div className="hds-swatch-row">
          {product.colors.map((c) => <span key={c.name} className="hds-dot" style={{ background: c.hex }} title={c.name} />)}
        </div>
      </button>
    </TagCard>
  );
}

function ProductModal({ product, onClose, onAdd }) {
  const [color, setColor] = useState(product.colors[0].name);
  const [qty, setQty] = useState(1);
  return (
    <div className="hds-modal-backdrop" onClick={onClose}>
      <div className="hds-modal" onClick={(e) => e.stopPropagation()}>
        <button className="hds-modal-close" onClick={onClose}><X size={18} /></button>
        <div className="hds-modal-visual" style={{ background: "var(--charcoal)" }}>
          <Silhouette type={product.silhouette} hex={COLORS.ivory} size={120} />
        </div>
        <div className="hds-modal-body">
          <div className="hds-tag-eyebrow">{product.category}</div>
          <h3>{product.name}</h3>
          <p className="hds-modal-desc">{product.desc}</p>
          <div className="hds-tag-price large">{inr(product.price)}</div>

          <div className="hds-field">
            <label>Colour — {color}</label>
            <div className="hds-swatch-row large">
              {product.colors.map((c) => (
                <button key={c.name} className={`hds-dot ${color === c.name ? "selected" : ""}`}
                        style={{ background: c.hex }} onClick={() => setColor(c.name)} title={c.name} />
              ))}
            </div>
          </div>

          <div className="hds-field">
            <label>Quantity</label>
            <div className="hds-qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={14} /></button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}><Plus size={14} /></button>
            </div>
          </div>

          <button className="hds-btn primary full" onClick={() => onAdd(color, qty)}>
            <ShoppingBag size={16} /> Add to bag
          </button>
          <p className="hds-note">Studio pickup only, in Hyderabad. No online payment yet — we'll confirm details with you directly.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Cart / Checkout ---------------- */

function CartDrawer({ open, onClose, cart, products, total, onQty, onRemove, onCheckout }) {
  return (
    <div className={`hds-drawer-backdrop ${open ? "open" : ""}`} onClick={onClose}>
      <aside className={`hds-drawer ${open ? "open" : ""}`} onClick={(e) => e.stopPropagation()}>
        <div className="hds-drawer-head">
          <h3>Your bag</h3>
          <button onClick={onClose}><X size={18} /></button>
        </div>
        {cart.length === 0 ? (
          <EmptyState text="Your bag is empty. Add something from the collection." />
        ) : (
          <>
            <div className="hds-drawer-items">
              {cart.map((item) => {
                const p = products.find((pp) => pp.id === item.productId);
                if (!p) return null;
                return (
                  <div key={item.id} className="hds-cart-item">
                    <div className="hds-swatch small" style={{ background: "var(--charcoal)" }}>
                      <Silhouette type={p.silhouette} hex={COLORS.ivory} size={34} />
                    </div>
                    <div className="hds-cart-item-info">
                      <div className="hds-cart-item-name">{p.name}</div>
                      <div className="hds-cart-item-meta">{item.color} · {inr(p.price)}</div>
                      <div className="hds-qty small">
                        <button onClick={() => onQty(item.id, -1)}><Minus size={12} /></button>
                        <span>{item.qty}</span>
                        <button onClick={() => onQty(item.id, 1)}><Plus size={12} /></button>
                      </div>
                    </div>
                    <button className="hds-remove" onClick={() => onRemove(item.id)}><Trash2 size={15} /></button>
                  </div>
                );
              })}
            </div>
            <div className="hds-drawer-foot">
              <div className="hds-drawer-total"><span>Subtotal</span><strong>{inr(total)}</strong></div>
              <button className="hds-btn primary full" onClick={onCheckout}>Checkout <ArrowRight size={15} /></button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function Checkout({ cart, products, total, onPlaced, onBack }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", pickupDate: "", notes: "" });
  const [placing, setPlacing] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  if (cart.length === 0) {
    return (
      <section className="hds-section">
        <PageHeading eyebrow="Checkout" title="Your bag is empty" desc="Add a piece from the collection before checking out." />
        <button className="hds-btn primary" onClick={onBack}>Back to collection</button>
      </section>
    );
  }

  async function placeOrder(e) {
    e.preventDefault();
    setPlacing(true);
    const orderId = uid().toUpperCase();
    const order = {
      id: orderId, createdAt: new Date().toISOString(),
      items: cart.map((i) => {
        const p = products.find((pp) => pp.id === i.productId);
        return { name: p?.name, color: i.color, qty: i.qty, price: p?.price };
      }),
      total, fulfillment: "Studio Pickup — 29-1353/3 Santoshimaa Nagar, Neredmet, 500056",
      ...form,
    };
    await saveShared(`hds:order:${orderId}`, order);
    setPlacing(false);
    onPlaced(orderId);
  }

  return (
    <section className="hds-section hds-narrow">
      <PageHeading eyebrow="Checkout" title="Confirm your order" desc="Payment is settled at pickup — this only reserves your order." />
      <div className="hds-checkout-grid">
        <form className="hds-form" onSubmit={placeOrder}>
          <div className="hds-field"><label>Full name</label>
            <input required value={form.name} onChange={set("name")} placeholder="Your name" /></div>
          <div className="hds-field"><label>Phone</label>
            <input required value={form.phone} onChange={set("phone")} placeholder="10-digit mobile number" /></div>
          <div className="hds-field"><label>Email</label>
            <input required type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" /></div>
          <div className="hds-field"><label>Preferred pickup date</label>
            <input required type="date" value={form.pickupDate} onChange={set("pickupDate")} /></div>
          <div className="hds-field"><label>Notes (optional)</label>
            <textarea rows="3" value={form.notes} onChange={set("notes")} placeholder="Sizing notes, alterations, anything we should know" /></div>
          <div className="hds-pickup-note"><MapPin size={15} /> Studio Pickup — 29-1353/3 Santoshimaa Nagar, Neredmet, 500056</div>
          <button className="hds-btn primary full" disabled={placing}>{placing ? "Placing order…" : "Place order"}</button>
        </form>
        <div className="hds-order-summary">
          <h4>Order summary</h4>
          {cart.map((item) => {
            const p = products.find((pp) => pp.id === item.productId);
            if (!p) return null;
            return (
              <div key={item.id} className="hds-summary-row">
                <span>{p.name} × {item.qty} <em>({item.color})</em></span>
                <span>{inr(p.price * item.qty)}</span>
              </div>
            );
          })}
          <div className="hds-summary-row total"><span>Total</span><span>{inr(total)}</span></div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Book appointment ---------------- */

const SERVICES = ["Bridal Consultation", "Fitting Session", "Custom Design Brief", "Alterations"];
const SLOTS = ["11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"];

function Book({ onSubmitted }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: SERVICES[0], date: "", slot: SLOTS[0], notes: "" });
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const id = uid();
    await saveShared(`hds:booking:${id}`, { id, createdAt: new Date().toISOString(), ...form });
    setSaving(false);
    setSent(true);
    onSubmitted();
  }

  if (sent) {
    return (
      <section className="hds-section hds-narrow">
        <div className="hds-confirm"><Check size={28} />
          <h2>Request received</h2>
          <p>We'll call you at {form.phone} to confirm your {form.service.toLowerCase()} on {form.date} at {form.slot}.</p>
          <button className="hds-btn ghost" onClick={() => setSent(false)}>Book another</button>
        </div>
      </section>
    );
  }

  return (
    <section className="hds-section hds-narrow">
      <PageHeading eyebrow="Appointments" title="Book a fitting" desc="1. Choose a service · 2. Pick a date and slot · 3. We confirm by phone." />
      <form className="hds-form" onSubmit={submit}>
        <div className="hds-field"><label>Service</label>
          <select value={form.service} onChange={set("service")}>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select></div>
        <div className="hds-row-2">
          <div className="hds-field"><label>Date</label>
            <input required type="date" value={form.date} onChange={set("date")} /></div>
          <div className="hds-field"><label>Time slot</label>
            <select value={form.slot} onChange={set("slot")}>{SLOTS.map((s) => <option key={s}>{s}</option>)}</select></div>
        </div>
        <div className="hds-field"><label>Full name</label>
          <input required value={form.name} onChange={set("name")} placeholder="Your name" /></div>
        <div className="hds-row-2">
          <div className="hds-field"><label>Phone</label>
            <input required value={form.phone} onChange={set("phone")} placeholder="10-digit mobile number" /></div>
          <div className="hds-field"><label>Email</label>
            <input required type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" /></div>
        </div>
        <div className="hds-field"><label>Notes (optional)</label>
          <textarea rows="3" value={form.notes} onChange={set("notes")} placeholder="Occasion, inspiration, anything to share ahead" /></div>
        <button className="hds-btn primary full" disabled={saving}>
          <Calendar size={16} /> {saving ? "Sending…" : "Request appointment"}
        </button>
      </form>
    </section>
  );
}

/* ---------------- Contact ---------------- */

function Contact({ onSubmitted }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const id = uid();
    await saveShared(`hds:inquiry:${id}`, { id, createdAt: new Date().toISOString(), ...form });
    setSaving(false);
    setSent(true);
    onSubmitted();
  }

  return (
    <section className="hds-section hds-narrow">
      <PageHeading eyebrow="Get in touch" title="Contact the studio" desc="Questions on an order, a custom piece, or anything else." />
      {sent ? (
        <div className="hds-confirm"><Check size={28} /><h2>Message sent</h2><p>We read every message and reply within a day or two.</p></div>
      ) : (
        <form className="hds-form" onSubmit={submit}>
          <div className="hds-field"><label>Name</label>
            <input required value={form.name} onChange={set("name")} placeholder="Your name" /></div>
          <div className="hds-field"><label>Email</label>
            <input required type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" /></div>
          <div className="hds-field"><label>Message</label>
            <textarea required rows="5" value={form.message} onChange={set("message")} placeholder="How can we help?" /></div>
          <button className="hds-btn primary full" disabled={saving}>
            <MessageSquare size={16} /> {saving ? "Sending…" : "Send message"}
          </button>
        </form>
      )}
      <div className="hds-contact-info">
        <div><MapPin size={15} /> 29-1353/3 Santoshimaa Nagar, Neredmet, 500056</div>
        <div><Phone size={15} /> +91 90006 89333</div>
        <div><Mail size={15} /> studio@harshadesigner.com</div>
      </div>
    </section>
  );
}

/* ---------------- Admin ---------------- */

function Admin({ products, setProducts, portfolio, setPortfolio }) {
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [tab, setTab] = useState("products");

  if (!authed) {
    return (
      <section className="hds-section hds-narrow">
        <PageHeading eyebrow="Staff only" title="Studio admin" desc="This is a demo passcode gate for the prototype, not real security — a production build needs a proper backend login." />
        <form className="hds-form" onSubmit={(e) => {
          e.preventDefault();
          if (pass === "harsha2026") { setAuthed(true); setErr(""); } else setErr("That passcode isn't right.");
        }}>
          <div className="hds-field"><label>Passcode</label>
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Enter passcode" /></div>
          {err && <p className="hds-error">{err}</p>}
          <button className="hds-btn primary full"><Lock size={15} /> Enter</button>
          <p className="hds-note">Demo passcode: harsha2026</p>
        </form>
      </section>
    );
  }

  return (
    <section className="hds-section">
      <PageHeading eyebrow="Studio admin" title="Manage the studio" desc="" />
      <div className="hds-admin-tabs">
        {[["products", "Catalog", Package], ["portfolio", "Portfolio", LayoutGrid], ["orders", "Orders", ShoppingBag], ["bookings", "Bookings", Calendar], ["inquiries", "Inquiries", ClipboardList]].map(([id, label, Icon]) => (
          <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}><Icon size={14} /> {label}</button>
        ))}
      </div>
      {tab === "products" && <AdminCatalog products={products} setProducts={setProducts} />}
      {tab === "portfolio" && <AdminPortfolio portfolio={portfolio} setPortfolio={setPortfolio} />}
      {tab === "orders" && <AdminList prefix="hds:order:" empty="No orders placed yet." render={(o) => (
        <>
          <div className="hds-admin-row-head"><strong>#{o.id}</strong><span>{inr(o.total)}</span></div>
          <div className="hds-admin-row-meta">{o.name} · {o.phone} · pickup {o.pickupDate}</div>
          <div className="hds-admin-row-meta">{o.items?.map((i) => `${i.name} (${i.color}) ×${i.qty}`).join(", ")}</div>
        </>
      )} />}
      {tab === "bookings" && <AdminList prefix="hds:booking:" empty="No appointment requests yet." render={(b) => (
        <>
          <div className="hds-admin-row-head"><strong>{b.service}</strong><span>{b.date} · {b.slot}</span></div>
          <div className="hds-admin-row-meta">{b.name} · {b.phone} · {b.email}</div>
          {b.notes && <div className="hds-admin-row-meta">{b.notes}</div>}
        </>
      )} />}
      {tab === "inquiries" && <AdminList prefix="hds:inquiry:" empty="No messages yet." render={(i) => (
        <>
          <div className="hds-admin-row-head"><strong>{i.name}</strong><span>{i.email}</span></div>
          <div className="hds-admin-row-meta">{i.message}</div>
        </>
      )} />}
    </section>
  );
}

function AdminCatalog({ products, setProducts }) {
  const [draft, setDraft] = useState({ name: "", category: "Bridal", price: "", silhouette: "lehenga", colorNames: "Maroon,Emerald" });
  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));

  async function addProduct(e) {
    e.preventDefault();
    if (!draft.name || !draft.price) return;
    const colors = draft.colorNames.split(",").map((s) => s.trim()).filter(Boolean)
      .map((name) => ({ name, hex: [COLORS.maroon, COLORS.gold, COLORS.sage, COLORS.charcoal][Math.floor(Math.random() * 4)] }));
    const next = [...products, { id: uid(), name: draft.name, category: draft.category, price: Number(draft.price), silhouette: draft.silhouette, colors: colors.length ? colors : [{ name: "Default", hex: COLORS.maroon }], desc: "" }];
    setProducts(next);
    await saveShared("hds:products", next);
    setDraft({ name: "", category: "Bridal", price: "", silhouette: "lehenga", colorNames: "Maroon,Emerald" });
  }
  async function removeProduct(id) {
    const next = products.filter((p) => p.id !== id);
    setProducts(next);
    await saveShared("hds:products", next);
  }

  return (
    <div className="hds-admin-panel">
      <form className="hds-form hds-admin-add" onSubmit={addProduct}>
        <div className="hds-row-2">
          <div className="hds-field"><label>Name</label><input value={draft.name} onChange={set("name")} placeholder="Piece name" /></div>
          <div className="hds-field"><label>Price (₹)</label><input type="number" value={draft.price} onChange={set("price")} placeholder="45000" /></div>
        </div>
        <div className="hds-row-2">
          <div className="hds-field"><label>Category</label>
            <select value={draft.category} onChange={set("category")}>
              {["Bridal", "Festive", "Indo-Western", "Groom's Wear", "Casual"].map((c) => <option key={c}>{c}</option>)}
            </select></div>
          <div className="hds-field"><label>Silhouette</label>
            <select value={draft.silhouette} onChange={set("silhouette")}>
              {Object.keys(SILHOUETTES).map((s) => <option key={s} value={s}>{s}</option>)}
            </select></div>
        </div>
        <div className="hds-field"><label>Colours (comma separated)</label>
          <input value={draft.colorNames} onChange={set("colorNames")} placeholder="Maroon, Emerald, Ivory" /></div>
        <button className="hds-btn primary"><Plus size={15} /> Add to catalog</button>
      </form>
      <div className="hds-admin-existing">
        {products.map((p) => (
          <div key={p.id} className="hds-admin-item">
            <span>{p.name} <em>· {p.category} · {inr(p.price)}</em></span>
            <button onClick={() => removeProduct(p.id)}><Trash2 size={14} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminPortfolio({ portfolio, setPortfolio }) {
  const [draft, setDraft] = useState({ title: "", category: "Bridal", silhouette: "lehenga", blurb: "" });
  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));

  async function addItem(e) {
    e.preventDefault();
    if (!draft.title) return;
    const next = [...portfolio, { id: uid(), ...draft }];
    setPortfolio(next);
    await saveShared("hds:portfolio", next);
    setDraft({ title: "", category: "Bridal", silhouette: "lehenga", blurb: "" });
  }
  async function removeItem(id) {
    const next = portfolio.filter((p) => p.id !== id);
    setPortfolio(next);
    await saveShared("hds:portfolio", next);
  }

  return (
    <div className="hds-admin-panel">
      <form className="hds-form hds-admin-add" onSubmit={addItem}>
        <div className="hds-field"><label>Title</label><input value={draft.title} onChange={set("title")} placeholder="Look title" /></div>
        <div className="hds-row-2">
          <div className="hds-field"><label>Category</label>
            <select value={draft.category} onChange={set("category")}>
              {["Bridal", "Sangeet & Festive", "Reception", "Groom's Wear", "Indo-Western", "Casual Edit"].map((c) => <option key={c}>{c}</option>)}
            </select></div>
          <div className="hds-field"><label>Silhouette</label>
            <select value={draft.silhouette} onChange={set("silhouette")}>
              {Object.keys(SILHOUETTES).map((s) => <option key={s} value={s}>{s}</option>)}
            </select></div>
        </div>
        <div className="hds-field"><label>Blurb</label><input value={draft.blurb} onChange={set("blurb")} placeholder="One line about the piece" /></div>
        <button className="hds-btn primary"><Plus size={15} /> Add to portfolio</button>
      </form>
      <div className="hds-admin-existing">
        {portfolio.map((p) => (
          <div key={p.id} className="hds-admin-item">
            <span>{p.title} <em>· {p.category}</em></span>
            <button onClick={() => removeItem(p.id)}><Trash2 size={14} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminList({ prefix, empty, render }) {
  const [items, setItems] = useState(null);
  useEffect(() => {
    (async () => {
      const keys = await listShared(prefix);
      const vals = await Promise.all(keys.map(async (k) => {
        try { const r = await window.storage.get(k, true); return r ? JSON.parse(r.value) : null; } catch { return null; }
      }));
      setItems(vals.filter(Boolean).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")));
    })();
  }, [prefix]);

  if (items === null) return <p className="hds-note">Loading…</p>;
  if (items.length === 0) return <EmptyState text={empty} />;
  return (
    <div className="hds-admin-existing">
      {items.map((item) => <div key={item.id} className="hds-admin-record">{render(item)}</div>)}
    </div>
  );
}

/* ---------------- Shared bits ---------------- */

function PageHeading({ eyebrow, title, desc }) {
  return (
    <div className="hds-page-heading">
      {eyebrow && <span className="hds-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}

function FilterBar({ categories, value, onChange }) {
  return (
    <div className="hds-filterbar">
      {categories.map((c) => (
        <button key={c} className={value === c ? "active" : ""} onClick={() => onChange(c)}>{c}</button>
      ))}
    </div>
  );
}

function EmptyState({ text }) {
  return <div className="hds-empty"><Scissors size={20} /><p>{text}</p></div>;
}

function Footer({ go }) {
  return (
    <footer className="hds-footer">
      <div>
        <div className="hds-wordmark-main">Harsha</div>
        <div className="hds-wordmark-sub">Designer Studio</div>
        <p>29-1353/3 Santoshimaa Nagar, Neredmet, 500056</p>
      </div>
      <div className="hds-footer-links">
        <button onClick={() => go("portfolio")}>Portfolio</button>
        <button onClick={() => go("shop")}>Collection</button>
        <button onClick={() => go("book")}>Book a fitting</button>
        <button onClick={() => go("contact")}>Contact</button>
        <button onClick={() => go("admin")}>Studio admin</button>
      </div>
    </footer>
  );
}

/* ---------------- Global styles ---------------- */

function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,500&family=Jost:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');

      .hds-root {
        --ink: ${COLORS.ink}; --ivory: ${COLORS.ivory}; --gold: ${COLORS.gold};
        --maroon: ${COLORS.maroon}; --charcoal: ${COLORS.charcoal}; --sage: ${COLORS.sage};
        background: var(--ivory); color: var(--charcoal);
        font-family: 'Jost', sans-serif;
        min-height: 100%; width: 100%;
      }
      .hds-root * { box-sizing: border-box; }
      .hds-root h1, .hds-root h2, .hds-root h3, .hds-root h4 { font-family: 'Cormorant Garamond', serif; font-weight: 600; margin: 0; color: var(--ink); }
      .hds-root em { font-style: italic; color: var(--maroon); }
      .hds-root p { line-height: 1.6; color: var(--charcoal); opacity: 0.85; margin: 0; }
      .hds-root button { font-family: 'Jost', sans-serif; cursor: pointer; }
      .hds-root input, .hds-root select, .hds-root textarea { font-family: 'Jost', sans-serif; }

      .hds-loading { display:flex; align-items:center; justify-content:center; gap:10px; min-height:280px; font-family:'Jost',sans-serif; color:var(--charcoal); }

      /* Nav */
      .hds-nav { display:flex; align-items:center; justify-content:space-between; padding:20px 32px; border-bottom:1px solid rgba(54,43,46,0.12); position:sticky; top:0; background:var(--ivory); z-index:40; flex-wrap:wrap; gap:12px; }
      .hds-wordmark { background:none; border:none; text-align:left; padding:0; }
      .hds-wordmark-main { font-family:'Cormorant Garamond', serif; font-size:22px; font-weight:600; color:var(--ink); letter-spacing:0.02em; display:block; line-height:1.1; }
      .hds-wordmark-sub { font-family:'IBM Plex Mono', monospace; font-size:9px; letter-spacing:0.16em; text-transform:uppercase; color:var(--maroon); }
      .hds-links { display:flex; gap:26px; }
      .hds-links button { background:none; border:none; font-size:14px; color:var(--charcoal); padding:6px 0; position:relative; }
      .hds-links button.active, .hds-links button:hover { color:var(--maroon); }
      .hds-links button.active::after { content:''; position:absolute; left:0; right:0; bottom:-2px; height:1.5px; background:var(--gold); }
      .hds-nav-actions { display:flex; align-items:center; gap:14px; }
      .hds-cart-btn { position:relative; background:none; border:none; color:var(--ink); display:flex; }
      .hds-cart-count { position:absolute; top:-8px; right:-9px; background:var(--maroon); color:var(--ivory); font-size:10px; font-family:'IBM Plex Mono',monospace; border-radius:50%; width:17px; height:17px; display:flex; align-items:center; justify-content:center; }
      .hds-menu-btn { display:none; background:none; border:none; color:var(--ink); }
      @media (max-width: 860px) {
        .hds-links { position:fixed; top:73px; left:0; right:0; background:var(--ivory); flex-direction:column; padding:16px 32px; gap:4px; border-bottom:1px solid rgba(54,43,46,0.12); display:none; }
        .hds-links.open { display:flex; }
        .hds-links button { padding:10px 0; text-align:left; width:100%; }
        .hds-menu-btn { display:block; }
      }

      .hds-main { max-width:1180px; margin:0 auto; padding:0 32px; }

      /* Hero */
      .hds-hero { display:grid; grid-template-columns:1.1fr 0.9fr; gap:40px; align-items:center; padding:56px 0 40px; }
      .hds-eyebrow { display:inline-flex; align-items:center; gap:6px; font-family:'IBM Plex Mono',monospace; font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:var(--maroon); margin-bottom:16px; }
      .hds-hero h1 { font-size:clamp(42px, 6vw, 68px); line-height:0.98; letter-spacing:-0.01em; }
      .hds-hero-copy p { margin-top:20px; max-width:420px; font-size:15.5px; }
      .hds-hero-actions { display:flex; gap:14px; margin-top:30px; flex-wrap:wrap; }
      .hds-hero-tags { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
      .hds-hero-tag:nth-child(1) { margin-top:30px; }
      .hds-hero-tag:nth-child(3) { grid-column:1/3; max-width:220px; margin:0 auto; }

      /* Buttons */
      .hds-btn { font-size:13.5px; letter-spacing:0.02em; padding:13px 22px; border-radius:2px; display:inline-flex; align-items:center; gap:8px; border:1px solid transparent; transition:transform .15s ease, opacity .15s ease; }
      .hds-btn.primary { background:var(--ink); color:var(--ivory); }
      .hds-btn.primary:hover { transform:translateY(-1px); }
      .hds-btn.ghost { background:none; border-color:var(--charcoal); color:var(--charcoal); }
      .hds-btn.ghost:hover { border-color:var(--maroon); color:var(--maroon); }
      .hds-btn.full { width:100%; justify-content:center; }
      .hds-btn:disabled { opacity:0.6; cursor:default; }
      .hds-textlink { background:none; border:none; color:var(--maroon); font-size:13.5px; display:inline-flex; align-items:center; gap:4px; }

      /* Sections */
      .hds-section { padding:52px 0; border-top:1px solid rgba(54,43,46,0.1); }
      .hds-section-head { display:flex; justify-content:space-between; align-items:baseline; margin-bottom:28px; flex-wrap:wrap; gap:10px; }
      .hds-section-head h2 { font-size:30px; }
      .hds-page-heading { margin-bottom:28px; max-width:560px; }
      .hds-page-heading h2 { font-size:36px; margin-top:6px; }
      .hds-page-heading p { margin-top:10px; }
      .hds-narrow { max-width:640px; margin:0 auto; }

      .hds-filterbar { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:28px; }
      .hds-filterbar button { font-family:'IBM Plex Mono',monospace; font-size:11px; letter-spacing:0.05em; text-transform:uppercase; padding:8px 14px; border:1px solid rgba(54,43,46,0.25); background:none; border-radius:20px; color:var(--charcoal); }
      .hds-filterbar button.active { background:var(--ink); border-color:var(--ink); color:var(--ivory); }

      .hds-grid { display:grid; gap:22px; }
      .hds-grid-4 { grid-template-columns:repeat(4, 1fr); }
      .hds-grid-3 { grid-template-columns:repeat(3, 1fr); }
      @media (max-width: 980px) { .hds-grid-4 { grid-template-columns:repeat(2,1fr); } .hds-grid-3 { grid-template-columns:repeat(2,1fr); } .hds-hero { grid-template-columns:1fr; } }
      @media (max-width: 560px) { .hds-grid-4, .hds-grid-3 { grid-template-columns:1fr; } .hds-hero-tags { grid-template-columns:1fr 1fr; } }

      /* Signature hang-tag card */
      .hds-tag { position:relative; background:var(--ivory); border:1.5px dashed rgba(54,43,46,0.35); border-radius:3px; padding:18px 16px 16px; transform:rotate(var(--rot)); transition:transform .2s ease; }
      .hds-tag:hover { transform:rotate(0deg) translateY(-2px); }
      .hds-tag-hole { position:absolute; top:10px; left:10px; width:9px; height:9px; border-radius:50%; border:1.5px solid rgba(54,43,46,0.35); background:var(--ivory); }
      .hds-tag-clickable { background:none; border:none; padding:0; text-align:left; width:100%; display:block; }
      .hds-tag-eyebrow { font-family:'IBM Plex Mono',monospace; font-size:10px; letter-spacing:0.08em; text-transform:uppercase; color:var(--sage); margin-top:12px; }
      .hds-tag-name { font-family:'Cormorant Garamond',serif; font-weight:600; font-size:19px; color:var(--ink); margin-top:3px; line-height:1.2; }
      .hds-tag-price { font-family:'IBM Plex Mono',monospace; font-size:13px; color:var(--maroon); margin-top:6px; }
      .hds-tag-price.large { font-size:22px; margin:12px 0 20px; }
      .hds-tag-blurb { font-size:13px; margin-top:8px; }
      .hds-swatch { border-radius:2px; display:flex; align-items:center; justify-content:center; padding:14px 0; }
      .hds-swatch.small { padding:6px; border-radius:2px; }
      .hds-swatch-row { display:flex; gap:6px; margin-top:10px; }
      .hds-swatch-row.large { gap:10px; margin-top:10px; }
      .hds-dot { width:16px; height:16px; border-radius:50%; border:1.5px solid rgba(0,0,0,0.15); display:inline-block; }
      .hds-swatch-row.large .hds-dot { width:26px; height:26px; border:2px solid transparent; }
      .hds-swatch-row.large .hds-dot.selected { border-color:var(--maroon); }

      .hds-cta-band { margin-top:8px; padding:36px; background:var(--ink); border-radius:4px; display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap; }
      .hds-cta-band h3 { color:var(--ivory); font-size:24px; }
      .hds-cta-band p { color:var(--ivory); opacity:0.7; margin-top:6px; }

      /* Forms */
      .hds-form { display:flex; flex-direction:column; gap:16px; max-width:480px; }
      .hds-row-2 { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
      .hds-field label { display:block; font-family:'IBM Plex Mono',monospace; font-size:10.5px; letter-spacing:0.06em; text-transform:uppercase; color:var(--charcoal); margin-bottom:6px; opacity:0.7; }
      .hds-field input, .hds-field select, .hds-field textarea { width:100%; padding:11px 13px; border:1px solid rgba(54,43,46,0.3); border-radius:2px; background:#fff; font-size:14px; color:var(--charcoal); }
      .hds-field input:focus, .hds-field select:focus, .hds-field textarea:focus { outline:2px solid var(--gold); outline-offset:1px; }
      .hds-qty { display:inline-flex; align-items:center; gap:12px; border:1px solid rgba(54,43,46,0.3); border-radius:2px; padding:6px 12px; }
      .hds-qty button { background:none; border:none; color:var(--charcoal); display:flex; }
      .hds-qty.small { padding:2px 8px; gap:8px; margin-top:6px; }
      .hds-note { font-size:12px; opacity:0.6; margin-top:6px; }
      .hds-error { color:var(--maroon); font-size:13px; }
      .hds-pickup-note { display:flex; align-items:center; gap:8px; font-size:13px; color:var(--maroon); background:rgba(124,43,59,0.08); padding:10px 14px; border-radius:2px; }

      /* Modal */
      .hds-modal-backdrop { position:fixed; inset:0; background:rgba(36,24,32,0.55); display:flex; align-items:center; justify-content:center; z-index:100; padding:20px; }
      .hds-modal { background:var(--ivory); max-width:640px; width:100%; max-height:88vh; overflow:auto; border-radius:4px; display:grid; grid-template-columns:1fr 1.2fr; position:relative; }
      .hds-modal-close { position:absolute; top:12px; right:12px; background:var(--ivory); border:1px solid rgba(54,43,46,0.2); border-radius:50%; width:30px; height:30px; display:flex; align-items:center; justify-content:center; z-index:2; }
      .hds-modal-visual { display:flex; align-items:center; justify-content:center; padding:30px; }
      .hds-modal-body { padding:28px 26px; }
      .hds-modal-body h3 { font-size:24px; margin-top:4px; }
      .hds-modal-desc { margin-top:10px; font-size:14px; }
      @media (max-width: 600px) { .hds-modal { grid-template-columns:1fr; } }

      /* Cart drawer */
      .hds-drawer-backdrop { position:fixed; inset:0; background:rgba(36,24,32,0); pointer-events:none; transition:background .25s ease; z-index:90; }
      .hds-drawer-backdrop.open { background:rgba(36,24,32,0.5); pointer-events:auto; }
      .hds-drawer { position:fixed; top:0; right:0; bottom:0; width:380px; max-width:92vw; background:var(--ivory); transform:translateX(100%); transition:transform .3s ease; z-index:91; display:flex; flex-direction:column; padding:24px; }
      .hds-drawer.open { transform:translateX(0); }
      .hds-drawer-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
      .hds-drawer-head button { background:none; border:none; }
      .hds-drawer-items { flex:1; overflow:auto; display:flex; flex-direction:column; gap:14px; }
      .hds-cart-item { display:flex; gap:10px; border-bottom:1px solid rgba(54,43,46,0.1); padding-bottom:14px; }
      .hds-cart-item-info { flex:1; }
      .hds-cart-item-name { font-family:'Cormorant Garamond',serif; font-weight:600; font-size:16px; }
      .hds-cart-item-meta { font-size:12px; opacity:0.7; margin-top:2px; }
      .hds-remove { background:none; border:none; color:var(--maroon); align-self:flex-start; }
      .hds-drawer-foot { border-top:1px solid rgba(54,43,46,0.15); padding-top:16px; margin-top:14px; }
      .hds-drawer-total { display:flex; justify-content:space-between; font-family:'IBM Plex Mono',monospace; font-size:14px; margin-bottom:14px; }

      /* Checkout */
      .hds-checkout-grid { display:grid; grid-template-columns:1.1fr 0.9fr; gap:36px; align-items:start; }
      .hds-order-summary { background:#fff; border:1px solid rgba(54,43,46,0.15); border-radius:3px; padding:20px; position:sticky; top:100px; }
      .hds-order-summary h4 { font-size:17px; margin-bottom:12px; }
      .hds-summary-row { display:flex; justify-content:space-between; font-size:13px; padding:7px 0; border-bottom:1px solid rgba(54,43,46,0.08); }
      .hds-summary-row em { opacity:0.6; font-style:normal; }
      .hds-summary-row.total { font-family:'IBM Plex Mono',monospace; font-weight:600; border-bottom:none; padding-top:10px; font-size:15px; }
      @media (max-width: 780px) { .hds-checkout-grid { grid-template-columns:1fr; } .hds-order-summary { position:static; } }

      .hds-confirm { text-align:center; padding:40px 20px; display:flex; flex-direction:column; align-items:center; gap:10px; }
      .hds-confirm h2 { font-size:28px; margin-top:6px; }
      .hds-confirm p { max-width:380px; }

      .hds-contact-info { margin-top:36px; display:flex; flex-direction:column; gap:10px; font-size:14px; }
      .hds-contact-info div { display:flex; align-items:center; gap:8px; }

      .hds-empty { text-align:center; padding:50px 20px; color:var(--charcoal); opacity:0.6; display:flex; flex-direction:column; align-items:center; gap:8px; }

      /* Admin */
      .hds-admin-tabs { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:28px; }
      .hds-admin-tabs button { display:flex; align-items:center; gap:6px; padding:9px 14px; border:1px solid rgba(54,43,46,0.25); border-radius:20px; background:none; font-size:12.5px; }
      .hds-admin-tabs button.active { background:var(--ink); border-color:var(--ink); color:var(--ivory); }
      .hds-admin-panel { display:grid; grid-template-columns:1fr 1fr; gap:32px; }
      @media (max-width: 780px) { .hds-admin-panel { grid-template-columns:1fr; } }
      .hds-admin-add { max-width:none; }
      .hds-admin-existing { display:flex; flex-direction:column; gap:10px; }
      .hds-admin-item { display:flex; justify-content:space-between; align-items:center; padding:10px 14px; background:#fff; border:1px solid rgba(54,43,46,0.12); border-radius:2px; font-size:13px; }
      .hds-admin-item em { opacity:0.6; font-style:normal; }
      .hds-admin-item button { background:none; border:none; color:var(--maroon); }
      .hds-admin-record { padding:12px 14px; background:#fff; border:1px solid rgba(54,43,46,0.12); border-radius:2px; font-size:13px; margin-bottom:10px; }
      .hds-admin-row-head { display:flex; justify-content:space-between; font-family:'IBM Plex Mono',monospace; font-size:12px; margin-bottom:4px; }
      .hds-admin-row-meta { opacity:0.7; font-size:12.5px; margin-top:2px; }

      /* Footer */
      .hds-footer { max-width:1180px; margin:0 auto; padding:40px 32px 60px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:24px; border-top:1px solid rgba(54,43,46,0.1); }
      .hds-footer p { font-size:12px; margin-top:8px; }
      .hds-footer-links { display:flex; flex-direction:column; gap:8px; }
      .hds-footer-links button { background:none; border:none; text-align:left; font-size:13px; color:var(--charcoal); }
      .hds-footer-links button:hover { color:var(--maroon); }

      /* Toast */
      .hds-toast { position:fixed; bottom:24px; left:50%; transform:translateX(-50%); background:var(--ink); color:var(--ivory); padding:12px 20px; border-radius:20px; font-size:13px; display:flex; align-items:center; gap:8px; z-index:200; box-shadow:0 8px 24px rgba(0,0,0,0.25); }
    `}</style>
  );
}
