import { useEffect, useMemo, useState } from 'react';

const PRODUCTS = [
  {
    id: 'uc-ethiopia',
    name: 'Ethiopia Yirgacheffe',
    roast: 'Light',
    notes: ['Floral', 'Citrus', 'Tea-like'],
    price: 14.9,
    weight: '250g',
    rating: 4.8,
    origin: 'Ethiopia',
    image:
      'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=1400&q=80',
    desc: 'Bright and elegant cup profile with floral aroma, citrus acidity and a clean tea-like finish.',
  },
  {
    id: 'uc-colombia',
    name: 'Colombia Huila',
    roast: 'Medium',
    notes: ['Caramel', 'Red fruits', 'Balanced'],
    price: 13.5,
    weight: '250g',
    rating: 4.7,
    origin: 'Colombia',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80',
    desc: 'Smooth sweetness with caramel notes and a balanced, approachable profile for daily brews.',
  },
  {
    id: 'uc-brazil',
    name: 'Brazil Cerrado',
    roast: 'Medium',
    notes: ['Chocolate', 'Hazelnut', 'Low acidity'],
    price: 12.9,
    weight: '250g',
    rating: 4.6,
    origin: 'Brazil',
    image:
      'https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=1400&q=80',
    desc: 'Comfort cup with chocolate and nutty notes, low acidity and a creamy body.',
  },
  {
    id: 'uc-house-espresso',
    name: 'House Espresso Blend',
    roast: 'Dark',
    notes: ['Cocoa', 'Molasses', 'Bold'],
    price: 13.9,
    weight: '250g',
    rating: 4.9,
    origin: 'Blend',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=80',
    desc: 'Classic espresso blend designed for silky crema, bold cocoa body and a sweet aftertaste.',
  },
  {
    id: 'uc-decaf',
    name: 'Decaf Swiss Water',
    roast: 'Medium',
    notes: ['Sweet', 'Smooth', 'No compromise'],
    price: 14.2,
    weight: '250g',
    rating: 4.5,
    origin: 'Latin America',
    image:
      'https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=1400&q=80',
    desc: 'Decaf that still tastes like specialty coffee: smooth sweetness and clean finish.',
  },
  {
    id: 'uc-kenya',
    name: 'Kenya AA',
    roast: 'Light',
    notes: ['Blackcurrant', 'Juicy', 'Sparkling'],
    price: 15.5,
    weight: '250g',
    rating: 4.7,
    origin: 'Kenya',
    image:
      'https://images.unsplash.com/photo-1445077100181-a33e9ac94db0?auto=format&fit=crop&w=1400&q=80',
    desc: 'Juicy, vibrant cup with blackcurrant sweetness, sparkling acidity and long finish.',
  },
];

const STORAGE_KEY = 'uc_cart_v1';

function formatEUR(n) {
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(n);
}

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function App() {
  const [query, setQuery] = useState('');
  const [roast, setRoast] = useState('All');
  const [sort, setSort] = useState('popular');
  const [active, setActive] = useState(null); // product modal
  const [cart, setCart] = useState(() => loadCart());
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  const cartCount = useMemo(() => {
    return Object.values(cart).reduce((acc, v) => acc + v, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return PRODUCTS.reduce((sum, p) => sum + (cart[p.id] || 0) * p.price, 0);
  }, [cart]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list = PRODUCTS.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.notes.join(' ').toLowerCase().includes(q);

      const matchesRoast = roast === 'All' ? true : p.roast === roast;

      return matchesQuery && matchesRoast;
    });

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
    }

    return list;
  }, [query, roast, sort]);

  function addToCart(productId, qty = 1) {
    setCart((prev) => {
      const next = { ...prev, [productId]: (prev[productId] || 0) + qty };
      return next;
    });
  }

  function setQty(productId, qty) {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[productId];
      else next[productId] = qty;
      return next;
    });
  }

  function clearCart() {
    setCart({});
  }

  return (
    <div className="uc">
      <header className="uc-nav">
        <div className="uc-nav-inner">
          <div className="uc-brand">
            <div className="uc-mark" aria-hidden="true" />
            <div className="uc-brand-text">
              <div className="uc-brand-top">Urban Coffee</div>
              <div className="uc-brand-sub">Specialty beans · small batch</div>
            </div>
          </div>

          <nav className="uc-links" aria-label="Primary">
            <a href="#shop">Shop</a>
            <a href="#story">Story</a>
            <a href="#shipping">Shipping</a>
          </nav>

          <button type="button" className="uc-cart-btn" onClick={() => setDrawerOpen(true)}>
            Cart <span className="uc-cart-pill">{cartCount}</span>
          </button>
        </div>
      </header>

      <main className="uc-main">
        <section className="uc-hero" id="top">
          <div className="uc-hero-grid">
            <div className="uc-hero-copy">
              <p className="uc-badge">Demo e-commerce</p>
              <h1 className="uc-h1">
                Premium coffee shop UI with
                <span className="uc-accent"> real store patterns</span>.
              </h1>
              <p className="uc-lead">
                Product catalogue, filters, modal product view, cart with persistence and a clean
                checkout placeholder — ideal as a portfolio demo.
              </p>

              <div className="uc-hero-actions">
                <a className="uc-cta" href="#shop">
                  Browse beans
                </a>
                <a className="uc-cta uc-cta--ghost" href="#story">
                  Read story
                </a>
              </div>

              <div className="uc-metrics">
                <div className="uc-metric">
                  <div className="uc-metric-num">24h</div>
                  <div className="uc-metric-label">dispatch</div>
                </div>
                <div className="uc-metric">
                  <div className="uc-metric-num">5★</div>
                  <div className="uc-metric-label">avg rating</div>
                </div>
                <div className="uc-metric">
                  <div className="uc-metric-num">Secure</div>
                  <div className="uc-metric-label">checkout flow</div>
                </div>
              </div>
            </div>

            <div className="uc-hero-card" aria-label="Preview">
              <div className="uc-hero-shine" aria-hidden="true" />
              <div className="uc-hero-card-inner">
                <div className="uc-hero-mini-title">Today’s roast</div>
                <div className="uc-hero-mini-name">House Espresso Blend</div>
                <div className="uc-hero-mini-notes">Cocoa · Molasses · Bold</div>
                <div className="uc-hero-mini-row">
                  <span className="uc-pill">Dark</span>
                  <span className="uc-pill uc-pill--soft">250g</span>
                  <span className="uc-pill uc-pill--soft">In stock</span>
                </div>
                <div className="uc-hero-mini-cta">
                  <button
                    type="button"
                    className="uc-cta uc-cta--small"
                    onClick={() => setActive(PRODUCTS[3])}
                  >
                    Quick view
                  </button>
                  <button
                    type="button"
                    className="uc-cta uc-cta--ghost uc-cta--small"
                    onClick={() => addToCart(PRODUCTS[3].id, 1)}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="uc-section" id="shop">
          <div className="uc-section-head">
            <h2 className="uc-h2">Shop</h2>
            <p className="uc-sub">Catalogue + filters + modal product view + cart persistence.</p>
          </div>

          <div className="uc-controls">
            <div className="uc-search">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search: origin, notes, name…"
                aria-label="Search products"
              />
            </div>

            <div className="uc-selects">
              <label className="uc-select">
                <span>Roast</span>
                <select value={roast} onChange={(e) => setRoast(e.target.value)}>
                  <option>All</option>
                  <option>Light</option>
                  <option>Medium</option>
                  <option>Dark</option>
                </select>
              </label>

              <label className="uc-select">
                <span>Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="popular">Popular</option>
                  <option value="rating">Rating</option>
                  <option value="price-asc">Price ↑</option>
                  <option value="price-desc">Price ↓</option>
                </select>
              </label>
            </div>
          </div>

          <div className="uc-grid">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="uc-card"
                onClick={() => setActive(p)}
                role="button"
                tabIndex={0}
              >
                <div className="uc-img-wrap">
                  <img src={p.image} alt={p.name} loading="lazy" />
                  <div className="uc-img-shine" aria-hidden="true" />
                </div>

                <div className="uc-card-body">
                  <div className="uc-card-top">
                    <h3 className="uc-h3">{p.name}</h3>
                    <span className="uc-price">{formatEUR(p.price)}</span>
                  </div>

                  <div className="uc-meta">
                    <span className="uc-pill">{p.roast}</span>
                    <span className="uc-pill uc-pill--soft">{p.origin}</span>
                    <span className="uc-pill uc-pill--soft">{p.weight}</span>
                  </div>

                  <p className="uc-p">{p.desc}</p>

                  <div className="uc-tags">
                    {p.notes.map((n) => (
                      <span key={n}>{n}</span>
                    ))}
                  </div>

                  <div className="uc-card-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="uc-cta uc-cta--ghost uc-cta--small"
                      onClick={() => setActive(p)}
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      className="uc-cta uc-cta--small"
                      onClick={() => addToCart(p.id, 1)}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="uc-section" id="story">
          <div className="uc-section-head">
            <h2 className="uc-h2">Story</h2>
            <p className="uc-sub">
              This demo focuses on UX patterns: catalogue, quick view, cart drawer, basic checkout
              flow.
            </p>
          </div>

          <div className="uc-story">
            <div className="uc-story-card">
              <h3 className="uc-h3">Minimal, premium UI</h3>
              <p className="uc-p">
                Warm tones, subtle gradients and clean typography — distinct from your SmartHome
                landing.
              </p>
            </div>
            <div className="uc-story-card">
              <h3 className="uc-h3">Realistic shop interactions</h3>
              <p className="uc-p">
                Quick view modal, add-to-cart, quantity updates, persistent cart — good portfolio
                proof.
              </p>
            </div>
            <div className="uc-story-card">
              <h3 className="uc-h3">Expandable architecture</h3>
              <p className="uc-p">
                Easy to extend with Stripe, product pages, routing, CMS, admin or API integration.
              </p>
            </div>
          </div>
        </section>

        <section className="uc-section" id="shipping">
          <div className="uc-section-head">
            <h2 className="uc-h2">Shipping & Returns</h2>
            <p className="uc-sub">
              Short information blocks are typical for e-commerce conversion pages.
            </p>
          </div>

          <div className="uc-note">
            <div className="uc-note-item">
              <div className="uc-note-title">Dispatch</div>
              <div className="uc-note-text">Orders ship within 24 hours (demo text).</div>
            </div>
            <div className="uc-note-item">
              <div className="uc-note-title">Returns</div>
              <div className="uc-note-text">14-day return policy placeholder.</div>
            </div>
            <div className="uc-note-item">
              <div className="uc-note-title">Support</div>
              <div className="uc-note-text">Email support and FAQs (demo).</div>
            </div>
          </div>
        </section>

        <footer className="uc-footer">
          <div className="uc-footer-inner">
            <span>Demo project for portfolio · Urban Coffee Shop</span>
            <a href="#top">Back to top</a>
          </div>
        </footer>
      </main>

      {/* Product modal */}
      {active && (
        <div className="uc-modal-overlay" onClick={() => setActive(null)}>
          <div className="uc-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="uc-modal-close"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="uc-modal-media">
              <img src={active.image} alt={active.name} />
              <div className="uc-img-shine" aria-hidden="true" />
            </div>

            <div className="uc-modal-body">
              <div className="uc-modal-top">
                <div>
                  <h3 className="uc-h3">{active.name}</h3>
                  <div className="uc-modal-sub">
                    {active.origin} · {active.roast} roast · {active.weight}
                  </div>
                </div>
                <div className="uc-price uc-price--big">{formatEUR(active.price)}</div>
              </div>

              <p className="uc-p">{active.desc}</p>

              <div className="uc-tags">
                {active.notes.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </div>

              <div className="uc-modal-actions">
                <button
                  type="button"
                  className="uc-cta"
                  onClick={() => {
                    addToCart(active.id, 1);
                    setActive(null);
                    setDrawerOpen(true);
                  }}
                >
                  Add to cart
                </button>
                <button
                  type="button"
                  className="uc-cta uc-cta--ghost"
                  onClick={() => setActive(null)}
                >
                  Continue shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      <div
        className={'uc-drawer-overlay' + (drawerOpen ? ' is-open' : '')}
        onClick={() => setDrawerOpen(false)}
      >
        <aside
          className={'uc-drawer' + (drawerOpen ? ' is-open' : '')}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="uc-drawer-head">
            <div>
              <div className="uc-drawer-title">Your cart</div>
              <div className="uc-drawer-sub">Stored locally (demo)</div>
            </div>
            <button
              type="button"
              className="uc-drawer-close"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <div className="uc-drawer-body">
            {cartCount === 0 ? (
              <div className="uc-empty">
                <div className="uc-empty-title">Cart is empty</div>
                <div className="uc-empty-text">Add products from the catalogue.</div>
              </div>
            ) : (
              <div className="uc-cart-list">
                {PRODUCTS.filter((p) => cart[p.id]).map((p) => (
                  <div className="uc-cart-item" key={p.id}>
                    <img src={p.image} alt={p.name} />
                    <div className="uc-cart-mid">
                      <div className="uc-cart-name">{p.name}</div>
                      <div className="uc-cart-meta">
                        {p.roast} · {p.weight}
                      </div>
                      <div className="uc-cart-controls">
                        <button type="button" onClick={() => setQty(p.id, (cart[p.id] || 0) - 1)}>
                          −
                        </button>
                        <span>{cart[p.id]}</span>
                        <button type="button" onClick={() => setQty(p.id, (cart[p.id] || 0) + 1)}>
                          +
                        </button>
                      </div>
                    </div>
                    <div className="uc-cart-right">
                      <div className="uc-cart-price">{formatEUR((cart[p.id] || 0) * p.price)}</div>
                      <button
                        type="button"
                        className="uc-cart-remove"
                        onClick={() => setQty(p.id, 0)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="uc-drawer-foot">
            <div className="uc-total">
              <span>Total</span>
              <strong>{formatEUR(cartTotal)}</strong>
            </div>

            <div className="uc-drawer-actions">
              <button
                type="button"
                className="uc-cta uc-cta--ghost"
                onClick={clearCart}
                disabled={cartCount === 0}
              >
                Clear
              </button>
              <button
                type="button"
                className="uc-cta"
                disabled={cartCount === 0}
                onClick={() => alert('Checkout placeholder (demo).')}
              >
                Checkout
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
