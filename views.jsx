// views.jsx — All 7 views

const { useState: vS, useEffect: vE, useMemo: vM } = React;
const { I, Logo, Stars, Price, MiniGrid, TemplateCard } = window;

// ═══ HOME ════════════════════════════════════════════════════════════════
function HomeView({ go, addToCart, openPalette }) {
  const featured = window.TEMPLATES.filter(t => t.badge === 'bestseller').slice(0, 3);
  const trending = window.TEMPLATES.slice(0, 4);
  const cats = window.CATS.filter(c => c.id !== 'all');

  return (
    <>
      <section className="hero page" style={{ paddingTop: 20, paddingBottom: 40 }}>
        <div className="hero-grid">
          <div>
            <div className="counter-strip" style={{ justifyContent:'flex-start', padding:0 }}>
              <span><strong>24</strong> templates · all $1–$5 · pay once, own forever</span>
            </div>
            <h1>Spreadsheets <br/>that <span className="hl">just work</span><br/>and cost <span className="hl hl-pink">a buck</span>.</h1>
            <p className="hero-sub">
              Excel + Google Sheets templates from real builders, <strong>$1–$5 each</strong>.
              No subscription. No 47 features you'll never touch. Pay once, download, done.
            </p>
            <div className="hero-search">
              <span style={{ color:'var(--ink-mute)' }}>{I.search({ size: 22 })}</span>
              <input placeholder="Try: budget, gantt, invoice, stocks…"
                     onClick={openPalette} readOnly />
              <span className="kbd">⌘K</span>
              <button className="hero-search-btn" onClick={openPalette}>{I.arrow({ size: 18 })}</button>
            </div>
            <div className="hero-chips">
              <span className="label">Trending →</span>
              {['Monthly Budget','Gantt Chart','Stock Watchlist','Habit Tracker','Cash Flow'].map(t => (
                <button key={t} className="chip" onClick={() => go('browse')}>{t}</button>
              ))}
            </div>
          </div>
          <div className="hero-vis">
            <div className="hero-card hero-card-1">
              <h5>Monthly Budget <span className="pill">+$340 saved</span></h5>
              <MiniGrid rows={window.TEMPLATES[0].rows} />
            </div>
            <div className="hero-card hero-card-2">
              <h5>Stock Watchlist <span className="pill" style={{ background:'var(--pink-soft)', color:'var(--pink-deep)' }}>+12.4%</span></h5>
              <MiniGrid rows={window.TEMPLATES.find(t=>t.slug==='stock-watchlist').rows}/>
            </div>
            <div className="hero-card hero-card-3">
              <h5>Gantt Chart <span className="pill" style={{ background:'var(--yellow-soft)', color:'#8B6F00' }}>5 tasks</span></h5>
              <MiniGrid rows={window.TEMPLATES.find(t=>t.slug==='gantt').rows}/>
            </div>
            <div className="pop-sticker">$1!</div>
          </div>
        </div>
      </section>

      {/* Catalog row */}
      <section className="page section" style={{ paddingTop: 20 }}>
        <div className="section-head">
          <div>
            <h2>Browse the catalog</h2>
          </div>
          <button className="link" onClick={() => go('browse')}>See all 24 templates {I.arrow({ size: 14 })}</button>
        </div>
        <div className="trend-row">
          {trending.map((t) => (
            <div key={t.slug} className="trend-card">
              <TemplateCard tpl={t} onOpen={(s) => go('detail', s)} onAdd={addToCart}/>
            </div>
          ))}
        </div>
      </section>

      {/* Free Friday */}
      <section className="page section">
        <div className="friday">
          <div>
            <span className="friday-eyebrow">Free Friday · This week's drop</span>
            <h2>One template,<br/>free, every Friday.</h2>
            <p style={{ marginTop: 14 }}>
              Drop your email. Every Friday at noon ET, we send one full template to your inbox — totally free.
              No "first month free" tricks. No upsell. Just a free spreadsheet.
            </p>
            <form className="friday-form" onSubmit={(e) => { e.preventDefault(); alert("You're on the list. See you Friday."); }}>
              <input type="email" placeholder="hi@yourname.com" required/>
              <button type="submit" className="btn btn-ink">Get Friday's drop {I.arrow({ size: 14 })}</button>
            </form>
            <p style={{ marginTop: 12, fontSize: 13, fontFamily:'var(--font-mono)' }}>
              Be one of the first on the list · unsubscribe in one click
            </p>
          </div>
          <div className="friday-preview">
            <span className="free-tag">FREE · This week</span>
            <h4 style={{ marginTop: 10, marginBottom: 4 }}>Habit Tracker</h4>
            <p style={{ fontSize: 13, marginBottom: 10 }}>30 days of dots. Streaks, stats, satisfaction.</p>
            <MiniGrid rows={window.TEMPLATES.find(t=>t.slug==='habit-tracker').rows}/>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="page section">
        <div className="section-head">
          <h2>Pick your problem</h2>
          <button className="link" onClick={() => go('browse')}>All categories {I.arrow({ size: 14 })}</button>
        </div>
        <div className="cat-grid">
          {cats.map(c => (
            <button key={c.id} className={`cat-tile ${c.accent}`} onClick={() => go('browse', c.id)}>
              <span className="cat-icon">{I[c.id === 'finance' ? 'piggy' : c.id === 'business' ? 'brief' : c.id === 'projects' ? 'kanban' : c.id === 'sales' ? 'chart' : c.id === 'hr' ? 'people' : c.id === 'ops' ? 'box' : c.id === 'realestate' ? 'house' : c.id === 'investing' ? 'bolt' : c.id === 'planning' ? 'sparkle' : c.id === 'lifestyle' ? 'cal' : 'receipt']({ size: 22 })}</span>
              <h4>{c.name}</h4>
              <span><strong>{c.count}</strong> templates · from $1</span>
            </button>
          ))}
        </div>
      </section>

      {/* Pop Pass */}
      <section className="page">
        <div className="pass">
          <div>
            <span className="pass-eyebrow">★ The Pop Pass</span>
            <h2>Want them <em>all</em>?<br/>$29. Forever.</h2>
            <p>One payment. Every current template, plus every future drop, downloads as long as the universe holds together. No subscription. No catch. <strong style={{ color:'var(--paper)' }}>This is not a typo.</strong></p>
            <div className="pass-cta">
              <button className="btn btn-primary btn-lg" onClick={() => addToCart('pop-pass')}>
                Get the Pop Pass — $29 {I.arrow()}
              </button>
            </div>
          </div>
          <div className="pass-card">
            <div className="sticker">SAVE 80%+</div>
            <h3>Pop Pass · Lifetime</h3>
            <Price now={29} was={144} size="lg"/>
            <ul>
              <li>{I.check({ size: 16 })} All 24 templates today</li>
              <li>{I.check({ size: 16 })} Every future template, free</li>
              <li>{I.check({ size: 16 })} Excel <em>and</em> Google Sheets</li>
              <li>{I.check({ size: 16 })} Updates forever</li>
              <li>{I.check({ size: 16 })} Skip the lines on Free Friday</li>
            </ul>
            <p style={{ fontSize: 12, color:'var(--ink-mute)', marginTop: 10 }}>
              Math check: 24 templates × $2 avg = $48. Pop Pass = $29.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials — shown only when there are reviews */}
      {window.TESTIMONIALS.length > 0 && (
        <section className="page section">
          <div className="section-head">
            <h2>People <span className="hl hl-pink">like</span> these.</h2>
          </div>
          <div className="testi-row">
            {window.TESTIMONIALS.map(t => (
              <div key={t.name} className="testi">
                <Stars rating={5} size={14}/>
                <p style={{ marginTop: 12 }}>"{t.quote}"</p>
                <div className="testi-foot">
                  <div className="testi-av" style={{ background: t.color, color: t.color === '#FFD93D' ? '#0F172A' : '#fff' }}>{t.name[0]}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="page section">
        <div className="creator-cta">
          <div>
            <h3>Made something good in Excel?</h3>
            <p>Sell it here. We take 20%, you keep 80%. No exclusivity, no lock-in. We'll even help you write the listing.</p>
          </div>
          <button className="btn btn-ink">Become a creator {I.arrow({ size: 14 })}</button>
        </div>
      </section>
    </>
  );
}

// ═══ BROWSE ══════════════════════════════════════════════════════════════
function BrowseView({ go, addToCart, initialCat = 'all', initialQuery = '' }) {
  const [cat, setCat] = vS(initialCat);
  const [q, setQ] = vS(initialQuery);
  const [sort, setSort] = vS('popular');
  const [maxPrice, setMaxPrice] = vS(5);
  const [excelOnly, setExcelOnly] = vS(false);

  vE(() => { setCat(initialCat); }, [initialCat]);

  const filtered = vM(() => {
    let list = window.TEMPLATES.slice();
    if (cat !== 'all') list = list.filter(t => t.cat === cat);
    if (q) {
      const ql = q.toLowerCase();
      list = list.filter(t =>
        t.name.toLowerCase().includes(ql) ||
        t.problem.toLowerCase().includes(ql) ||
        t.tags.some(tag => tag.includes(ql))
      );
    }
    list = list.filter(t => t.price <= maxPrice);
    if (sort === 'popular') { /* no sales data yet — keep default order */ }
    else if (sort === 'price-low') list.sort((a,b) => a.price - b.price);
    else if (sort === 'price-high') list.sort((a,b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a,b) => (b.rating ?? 0) - (a.rating ?? 0));
    else if (sort === 'new') { /* no badge data yet — keep default order */ }
    return list;
  }, [cat, q, sort, maxPrice, excelOnly]);

  const catObj = window.CATS.find(c => c.id === cat);

  return (
    <div className="page">
      <div className="browse-head">
        <h1>{cat === 'all' ? 'All templates' : catObj?.name}</h1>
        <div className="meta">{filtered.length} templates · {q && `search "${q}" · `}all under $5</div>
      </div>

      <div className="cat-pills">
        {window.CATS.map(c => (
          <button key={c.id} className={`cat-pill ${cat === c.id ? 'on' : ''} ${c.accent || ''}`}
                  onClick={() => setCat(c.id)}>
            {c.name} <span style={{ opacity: 0.6, marginLeft: 4 }}>{c.count}</span>
          </button>
        ))}
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <div style={{ position:'relative' }}>
            <input className="co-input" style={{ paddingLeft: 38, width: 260, padding:'10px 14px 10px 38px', borderRadius: 999, fontSize: 14 }}
                   placeholder="Search in this list…" value={q} onChange={e => setQ(e.target.value)}/>
            <span style={{ position:'absolute', left: 14, top: '50%', transform:'translateY(-50%)', color:'var(--ink-mute)' }}>{I.search({ size: 16 })}</span>
          </div>
          <div className="range-wrap">
            <span>Max:</span>
            <input type="range" min="1" max="5" value={maxPrice} onChange={e => setMaxPrice(+e.target.value)}/>
            <strong style={{ minWidth: 24 }}>${maxPrice}</strong>
          </div>
          <label className="toggle-pill"><input type="checkbox" checked={excelOnly} onChange={e=>setExcelOnly(e.target.checked)}/> Excel + Sheets</label>
        </div>
        <div className="filter-group">
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="popular">Most popular</option>
            <option value="new">Newest</option>
            <option value="rating">Highest rated</option>
            <option value="price-low">Price: low → high</option>
            <option value="price-high">Price: high → low</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <h3>Nothing matches that. Yet.</h3>
          <p>Tell us what you'd build and we'll commission it from a creator. (Seriously. We do this.)</p>
          <button className="btn btn-primary">Request a template {I.arrow({ size: 14 })}</button>
        </div>
      ) : (
        <div className="card-grid">
          {filtered.map(t => (
            <TemplateCard key={t.slug} tpl={t}
                          onOpen={(s) => go('detail', s)}
                          onAdd={addToCart}/>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══ DETAIL ══════════════════════════════════════════════════════════════
function DetailView({ slug, go, addToCart, cart }) {
  const tpl = window.TEMPLATES.find(t => t.slug === slug);
  if (!tpl) return <div className="page"><h1>Not found.</h1></div>;
  const cat = window.CATS.find(c => c.id === tpl.cat);
  const creator = window.CREATORS.find(c => c.id === tpl.by);
  const inCart = cart.includes(tpl.slug);
  const reviewsForThis = window.REVIEWS.filter(r => r.tplSlug === tpl.slug);
  const samples = reviewsForThis.length ? reviewsForThis : window.REVIEWS.slice(0, 3);

  return (
    <div className="page">
      <button className="crumbs" onClick={() => go('browse', tpl.cat)}>
        ← <span>{cat.name}</span> / {tpl.name}
      </button>

      <div className="detail-grid">
        <div>
          <div className="detail-preview-wrap">
            <div className="detail-try-label">{I.sparkle({ size: 12 })} Try it live · click any cell</div>
            <window.SheetPreview rows={tpl.rows} editable={true} sheets={tpl.sheets}/>
          </div>

          <section style={{ marginTop: 40 }}>
            <h2 style={{ fontSize: 28, marginBottom: 16 }}>What's inside</h2>
            <div className="inside-grid">
              {tpl.sheets.map(s => (
                <div key={s} className="inside-item">
                  <code>{s}</code><span>Tab with linked formulas + headers</span>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginTop: 40 }}>
            <h2 style={{ fontSize: 28, marginBottom: 16 }}>How people use it</h2>
            <div className="usecase-row">
              <div className="usecase">
                <div className="usecase-num">01</div>
                <h4>Open it Sunday morning</h4>
                <p>Coffee, 20 minutes, fill in last month's numbers. The formulas do the boring math.</p>
              </div>
              <div className="usecase">
                <div className="usecase-num">02</div>
                <h4>Spot the leak</h4>
                <p>Variance column shows you where you're bleeding without lecturing you about it.</p>
              </div>
              <div className="usecase">
                <div className="usecase-num">03</div>
                <h4>Plan next month</h4>
                <p>Trend tab carries forward. By month three, you've got a real picture of your money.</p>
              </div>
            </div>
          </section>

          {samples.length > 0 && (
            <section style={{ marginTop: 40 }}>
              <h2 style={{ fontSize: 28, marginBottom: 16 }}>Reviews ({(tpl.reviews ?? samples.length).toLocaleString()})</h2>
              <div className="review-list">
                {samples.map((r, i) => (
                  <div key={i} className="review">
                    <div className="review-head">
                      <div className="review-who">
                        <div className="testi-av" style={{ background: ['#00D26A','#FF3D8B','#FFD93D','#7C5CFF'][i % 4], color: i % 4 === 2 ? '#0F172A' : '#fff' }}>{r.name[0]}</div>
                        <div>
                          <div className="review-name">{r.name}</div>
                          <div className="review-role">{r.role}</div>
                        </div>
                      </div>
                      {r.verified && <span className="verified">{I.check({ size: 12 })} verified buyer</span>}
                    </div>
                    <Stars rating={r.stars}/>
                    <p className="review-text">"{r.text}"</p>
                    <div className="review-foot">
                      <span>{r.date}</span>
                      <span>{r.helpful} found this helpful</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="detail-right">
          <div className="detail-meta">
            <span className={`cat-tag ${cat.accent}`}>{cat.name}</span>
            {tpl.badge && <span className={`cat-tag ${tpl.badge === 'bestseller' ? 'pink' : tpl.badge === 'new' ? 'green' : 'yellow'}`}>{tpl.badge.toUpperCase()}</span>}
          </div>
          <h1>{tpl.name}</h1>
          <p className="detail-problem">{tpl.problem}</p>
          {tpl.rating != null && <Stars rating={tpl.rating} count={tpl.reviews} size={16}/>}

          <div className="detail-buy">
            <Price now={tpl.price} was={tpl.was} size="lg"/>
            {tpl.was > tpl.price && <span className="save-flag">SAVE ${tpl.was - tpl.price}</span>}
          </div>

          <div className="detail-actions">
            {inCart ? (
              <button className="btn btn-primary btn-lg full" onClick={() => go('cart')}>
                {I.check({ size: 18 })} In cart — go to cart
              </button>
            ) : (
              <button className="btn btn-primary btn-lg full" onClick={() => addToCart(tpl.slug)}>
                Pop it in cart — ${tpl.price} {I.arrow()}
              </button>
            )}
            <button className="btn btn-ghost full" onClick={() => addToCart(tpl.slug, true)}>
              Buy now & download
            </button>
          </div>

          <ul className="detail-trust">
            <li>{I.check({ size: 16 })} Excel <strong>and</strong> Google Sheets included</li>
            <li>{I.check({ size: 16 })} Instant download — no waiting</li>
            <li>{I.check({ size: 16 })} 30-day "no, really" money-back</li>
            <li>{I.check({ size: 16 })} Lifetime updates, free forever</li>
            {tpl.sales != null && <li>{I.check({ size: 16 })} Used by <strong>{tpl.sales.toLocaleString()}</strong> people</li>}
          </ul>

          <div className="creator-card">
            <div className="creator-av" style={{ background: creator.color, color: creator.color === '#FFD93D' ? '#0F172A' : '#fff' }}>{creator.initials}</div>
            <div>
              <h4>by {creator.name}</h4>
              <p>{creator.bio}</p>
            </div>
          </div>

          <div className="tags" style={{ marginTop: 16 }}>
            {tpl.tags.map(t => <span key={t} className="tag">#{t}</span>)}
          </div>
        </aside>
      </div>
    </div>
  );
}

// ═══ CART ════════════════════════════════════════════════════════════════
function CartView({ go, cart, removeFromCart, addToCart }) {
  const items = cart.map(slug => slug === 'pop-pass'
    ? { slug:'pop-pass', name:'Pop Pass — Lifetime', price: 29, was: 144, problem:'All 24 templates + every future drop, forever.', isPass: true }
    : window.TEMPLATES.find(t => t.slug === slug)
  ).filter(Boolean);
  const subtotal = items.reduce((a, t) => a + t.price, 0);
  const wasTotal = items.reduce((a, t) => a + (t.was || t.price), 0);
  const bundleDiscount = items.length >= 3 ? Math.round(subtotal * 0.15 * 100) / 100 : 0;
  const total = Math.max(0, subtotal - bundleDiscount);
  const toBundle = 3 - items.length;
  const recommendedExtras = window.TEMPLATES.filter(t => !cart.includes(t.slug)).slice(0, 3);

  if (items.length === 0) {
    return (
      <div className="page">
        <div className="empty">
          <h2>Your cart is empty.</h2>
          <p style={{ marginTop: 12, marginBottom: 24 }}>Hard to be empty for long when everything is $1–$5.</p>
          <button className="btn btn-primary btn-lg" onClick={() => go('browse')}>
            Browse 24 templates {I.arrow()}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 style={{ fontSize: 'clamp(36px,4vw,56px)', marginBottom: 6 }}>Your cart</h1>
      <p style={{ color:'var(--ink-soft)', marginBottom: 28 }}>{items.length} {items.length === 1 ? 'template' : 'templates'} · all yours forever once you check out</p>

      <div className="cart-grid">
        <div>
          {toBundle > 0 && !items.some(i => i.isPass) && (
            <div className="bundle-nudge" style={{ marginBottom: 14 }}>
              {I.sparkle({ size: 18 })}
              <span>Add <strong>{toBundle} more</strong> to unlock the <strong>Bundle Bonus — 15% off</strong>. Or just grab the Pop Pass.</span>
            </div>
          )}

          <div className="cart-list">
            {items.map(t => (
              <div key={t.slug} className="cart-row">
                <div className="cart-thumb">
                  {t.isPass ? (
                    <div style={{ height:'100%', background:'var(--ink)', borderRadius:8, display:'grid', placeItems:'center', color:'var(--green)', font:'800 24px var(--font-display)' }}>★</div>
                  ) : (
                    <MiniGrid rows={t.rows}/>
                  )}
                </div>
                <div className="cart-info">
                  <span style={{ font:'600 11px var(--font-mono)', color:'var(--ink-mute)', textTransform:'uppercase' }}>
                    {t.isPass ? 'Lifetime pass' : window.CATS.find(c => c.id === t.cat)?.name}
                  </span>
                  <h3>{t.name}</h3>
                  <p>{t.problem}</p>
                  <button className="cart-rm" onClick={() => removeFromCart(t.slug)}>
                    {I.trash({ size: 12 })} remove
                  </button>
                </div>
                <div style={{ textAlign:'right' }}>
                  <Price now={t.price} was={t.was}/>
                </div>
              </div>
            ))}
          </div>

          {!items.some(i => i.isPass) && recommendedExtras.length > 0 && (
            <div style={{ marginTop: 28 }}>
              <h3 style={{ fontSize: 20, marginBottom: 12 }}>Goes well with these</h3>
              <div className="card-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                {recommendedExtras.map(t => (
                  <TemplateCard key={t.slug} tpl={t} onOpen={(s) => go('detail', s)} onAdd={addToCart}/>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="cart-summary">
          <h3>Order summary</h3>
          <div className="sum-row"><span>Subtotal ({items.length})</span><span>${subtotal.toFixed(2)}</span></div>
          {bundleDiscount > 0 && (
            <div className="sum-row sum-discount"><span>Bundle bonus (15%)</span><span>−${bundleDiscount.toFixed(2)}</span></div>
          )}
          <div className="sum-row" style={{ color:'var(--ink-mute)' }}><span>Tax</span><span>calculated at checkout</span></div>
          <div className="sum-row sum-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          {wasTotal > subtotal && (
            <p style={{ font:'600 12px var(--font-mono)', color:'var(--green-deep)', marginTop: 8 }}>
              You're saving ${(wasTotal - total).toFixed(2)} vs. retail
            </p>
          )}

          <button className="btn btn-primary btn-lg full" style={{ marginTop: 16 }} onClick={() => go('checkout')}>
            Check out — ${total.toFixed(2)} {I.arrow()}
          </button>

          <div className="trust-strip">
            <span>{I.shield({ size: 14 })} secure</span>
            <span>{I.download({ size: 14 })} instant</span>
            <span>{I.check({ size: 14 })} 30-day refund</span>
          </div>

          {!items.some(i => i.isPass) && (
            <div className="pass-upsell">
              <h4 style={{ font: '800 16px var(--font-display)' }}>★ Or just grab the Pop Pass</h4>
              <p>$29 once. All 24 templates + every future drop. You'd hit that in {Math.ceil(29 / (subtotal / items.length))} more buys anyway.</p>
              <button className="btn btn-primary btn-sm full" onClick={() => addToCart('pop-pass')}>
                Swap for Pop Pass — $29
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

// ═══ CHECKOUT ════════════════════════════════════════════════════════════
function CheckoutView({ go, cart }) {
  const items = cart.map(slug => slug === 'pop-pass'
    ? { slug:'pop-pass', name:'Pop Pass — Lifetime', price: 29, was: 144, isPass: true }
    : window.TEMPLATES.find(t => t.slug === slug)
  ).filter(Boolean);
  const subtotal = items.reduce((a, t) => a + t.price, 0);
  const bundle = items.length >= 3 ? Math.round(subtotal * 0.15 * 100) / 100 : 0;
  const tax = +(subtotal * 0.085).toFixed(2);
  const total = +(subtotal - bundle + tax).toFixed(2);
  const [processing, setProc] = vS(false);

  const submit = (e) => {
    e.preventDefault();
    setProc(true);
    setTimeout(() => { setProc(false); go('success'); }, 1400);
  };

  return (
    <div className="page">
      <button className="crumbs" onClick={() => go('cart')}>← Back to cart</button>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={submit}>
          <h1>Almost yours.</h1>
          <p style={{ color:'var(--ink-soft)', marginBottom: 24 }}>This takes about 30 seconds. Then they're yours forever.</p>

          <div className="co-section">
            <label>Pay with</label>
            <div className="co-wallets">
              <button type="button" className="co-wallet">{I.apple()} Apple Pay</button>
              <button type="button" className="co-wallet gpay">G Pay</button>
            </div>
            <div className="co-wallets-divider">or pay with card</div>
          </div>

          <div className="co-section">
            <label>Email <em>· receipt + downloads go here</em></label>
            <input className="co-input" type="email" required placeholder="you@yourname.com"/>
          </div>

          <div className="co-section">
            <label>Card details</label>
            <input className="co-input" placeholder="1234 1234 1234 1234" required/>
            <div className="co-row" style={{ marginTop: 10 }}>
              <input className="co-input" placeholder="MM / YY" required/>
              <input className="co-input" placeholder="CVC" required/>
            </div>
          </div>

          <div className="co-section">
            <label>Name on card</label>
            <input className="co-input" required placeholder="As it appears on the card"/>
          </div>

          <div className="co-section">
            <label>Country / ZIP</label>
            <div className="co-row">
              <select className="co-input"><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Australia</option></select>
              <input className="co-input" required placeholder="ZIP / Postal"/>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg full" disabled={processing}>
            {processing ? 'Processing…' : <>Pay ${total.toFixed(2)} & download {I.arrow()}</>}
          </button>
          <ul className="detail-trust" style={{ marginTop: 18 }}>
            <li>{I.shield({ size: 14 })} Secure checkout · powered by [TODO: payment processor]</li>
            <li>{I.clock({ size: 14 })} Files appear in 5 seconds, also emailed</li>
            <li>{I.check({ size: 14 })} Refund inside 30 days, no awkward email needed</li>
          </ul>
        </form>

        <aside className="checkout-summary">
          <h3 style={{ fontSize: 18, marginBottom: 14 }}>Order ({items.length})</h3>
          {items.map(t => (
            <div key={t.slug} className="co-item">
              <div className="co-thumb">
                {t.isPass ? (
                  <div style={{ height:'100%', background:'var(--ink)', borderRadius:5, display:'grid', placeItems:'center', color:'var(--green)', fontWeight: 800 }}>★</div>
                ) : (
                  <div className="co-thumb-mini">
                    <div></div><div></div><div></div>
                  </div>
                )}
              </div>
              <div>
                <h4>{t.name}</h4>
                <span>{t.isPass ? 'lifetime' : 'Excel + Sheets'}</span>
              </div>
              <Price now={t.price} was={t.was}/>
            </div>
          ))}
          <div style={{ marginTop: 12, paddingTop: 14, borderTop: '2px dashed var(--ink)' }}>
            <div className="sum-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            {bundle > 0 && <div className="sum-row sum-discount"><span>Bundle 15%</span><span>−${bundle.toFixed(2)}</span></div>}
            <div className="sum-row"><span>Tax (8.5%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="sum-row sum-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
          <div className="trust-strip"><span>{I.shield({ size: 14 })} Secure</span><span>{I.bolt({ size: 14 })} Instant</span><span>30-day refund</span></div>
        </aside>
      </div>
    </div>
  );
}

// ═══ SUCCESS / DOWNLOAD ══════════════════════════════════════════════════
function SuccessView({ go, cart, clearCart }) {
  const items = cart.map(slug => slug === 'pop-pass'
    ? { slug:'pop-pass', name:'Pop Pass — Lifetime', isPass: true }
    : window.TEMPLATES.find(t => t.slug === slug)
  ).filter(Boolean);
  vE(() => () => {}, []);

  return (
    <div className="page">
      <div className="success-hero">
        <div className="confetti">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className={`conf c${(i % 3) + 1}`}
                 style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s`, animationDuration: `${2 + Math.random() * 2}s` }}/>
          ))}
        </div>
        <div className="burst">{I.check({ size: 40, sw: 3 })}</div>
        <h1>That's yours now. <br/><span className="hl hl-pink">Forever.</span></h1>
        <p style={{ fontSize: 18, color:'var(--ink-soft)', marginTop: 16, maxWidth: 580, marginLeft:'auto', marginRight:'auto' }}>
          Receipt and download links sent to your email. They're also right here whenever you want them.
        </p>
      </div>

      <div className="dl-list">
        {items.map(t => (
          <div key={t.slug} className="dl-row">
            <div className="dl-thumb">{t.isPass ? <div style={{ height:'100%', background:'var(--ink)', borderRadius:6, display:'grid', placeItems:'center', color:'var(--green)', fontWeight: 800 }}>★ PASS</div> : <MiniGrid rows={t.rows}/>}</div>
            <div className="dl-info">
              <h3>{t.name}</h3>
              <code>{t.slug || 'pop-pass'}.xlsx · also available as Google Sheets</code>
              {t.rating != null && <Stars rating={t.rating} size={12}/>}
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
              <button className="btn btn-primary btn-sm">{I.download({ size: 14 })} Excel</button>
              <button className="btn btn-ghost btn-sm">{I.copy({ size: 14 })} Sheets link</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display:'flex', gap: 12, justifyContent:'center', marginTop: 36, flexWrap:'wrap' }}>
        <button className="btn btn-ink" onClick={() => { clearCart(); go('library'); }}>Go to my library {I.arrow()}</button>
        <button className="btn btn-ghost" onClick={() => { clearCart(); go('browse'); }}>Browse more templates</button>
      </div>

      <div className="creator-cta" style={{ marginTop: 60 }}>
        <div>
          <h3>One small ask 🙏</h3>
          <p>If this saved you 30 minutes, would you tell a friend? It's how we keep templates this cheap.</p>
        </div>
        <div style={{ display:'flex', gap: 8, flexWrap:'wrap' }}>
          <button className="btn btn-primary btn-sm">Share on X</button>
          <button className="btn btn-ghost btn-sm">{I.copy({ size: 14 })} Copy link</button>
        </div>
      </div>
    </div>
  );
}

// ═══ LIBRARY ═════════════════════════════════════════════════════════════
function LibraryView({ go, owned }) {
  const [tab, setTab] = vS('templates');
  const items = owned.length
    ? owned.map(s => window.TEMPLATES.find(t => t.slug === s)).filter(Boolean)
    : window.TEMPLATES.slice(0, 3);
  return (
    <div className="page">
      <div className="lib-head">
        <div className="avatar-lg">YN</div>
        <div>
          <h1>Hey, you.</h1>
          <p style={{ color:'var(--ink-soft)' }}>Member since May 2026 · {items.length} templates owned</p>
        </div>
        <div className="lib-share">
          <button className="btn btn-ghost btn-sm">{I.user({ size: 14 })} Account settings</button>
        </div>
      </div>

      <div className="lib-tabs">
        <button className={tab === 'templates' ? 'on' : ''} onClick={() => setTab('templates')}>My templates ({items.length})</button>
        <button className={tab === 'orders' ? 'on' : ''} onClick={() => setTab('orders')}>Orders</button>
        <button className={tab === 'wishlist' ? 'on' : ''} onClick={() => setTab('wishlist')}>Wishlist</button>
        <button className={tab === 'updates' ? 'on' : ''} onClick={() => setTab('updates')}>Updates</button>
      </div>

      {tab === 'templates' && (
        items.length === 0 ? (
          <div className="empty">
            <h3>No templates yet.</h3>
            <p>Pick your first one. They're a buck.</p>
            <button className="btn btn-primary" onClick={() => go('browse')}>Browse templates {I.arrow()}</button>
          </div>
        ) : (
          <div className="dl-list" style={{ maxWidth:'unset', margin: 0 }}>
            {items.map(t => (
              <div key={t.slug} className="dl-row">
                <div className="dl-thumb"><MiniGrid rows={t.rows}/></div>
                <div className="dl-info">
                  <h3>{t.name}</h3>
                  <code>v2.1 · updated 3 days ago</code>
                  <p style={{ font:'500 13px var(--font-mono)', color:'var(--ink-mute)' }}>Bought Apr 22 · ${t.price}</p>
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  <button className="btn btn-primary btn-sm">{I.download({ size:14 })} Excel</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => go('detail', t.slug)}>View</button>
                </div>
              </div>
            ))}
          </div>
        )
      )}
      {tab === 'orders' && (
        <div className="empty">
          <h3>Your orders will appear here.</h3>
          <p>Receipts, re-download links, refund requests. All in one place.</p>
        </div>
      )}
      {tab === 'wishlist' && (
        <div className="empty">
          <h3>Your wishlist is empty.</h3>
          <p>Heart any template to save it for later.</p>
        </div>
      )}
      {tab === 'updates' && (
        <div className="empty">
          <h3>No updates right now.</h3>
          <p>When a creator ships a new version of a template you own, we'll show it here.</p>
        </div>
      )}
    </div>
  );
}

// ═══ ABOUT ═══════════════════════════════════════════════════════════════
function AboutView({ go }) {
  return (
    <div className="page">
      <section className="about-hero">
        <span className="friday-eyebrow" style={{ background:'var(--green)', color:'var(--ink)' }}>Why Sheetpop exists</span>
        <h1>The world has too many <span className="hl hl-pink">$30/month</span> apps that <span className="hl">should be a spreadsheet</span>.</h1>
        <p>So we made a place to buy great spreadsheets for a buck. That's the whole pitch. We built it because we kept paying $9, $19, $49 a month for tools that did one thing — and we knew an Excel file could do the same thing, better, forever, for the price of a coffee.</p>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <h2 style={{ marginBottom: 28 }}>What we believe</h2>
        <div className="vals-grid">
          <div className="val">
            <span className="val-num green">01</span>
            <h3>Spreadsheets are good, actually.</h3>
            <p style={{ marginTop: 10, color:'var(--ink-soft)' }}>They're flexible, they're permanent, and they don't get acquired and shut down. The "anti-app" backlash is real. We're betting on it.</p>
          </div>
          <div className="val">
            <span className="val-num pink">02</span>
            <h3>Pay once. Own it.</h3>
            <p style={{ marginTop: 10, color:'var(--ink-soft)' }}>The subscription default is exhausting. Sheetpop is a one-time purchase. You buy a thing, you own a thing. That's the deal everywhere else, and it should be the deal here.</p>
          </div>
          <div className="val">
            <span className="val-num yellow">03</span>
            <h3>Real builders, fair split.</h3>
            <p style={{ marginTop: 10, color:'var(--ink-soft)' }}>Every template is made by a person — an FP&A lead, a PM, an indie investor. They keep 80%. We keep 20%. That's it. No exclusivity, no claw-backs.</p>
          </div>
          <div className="val">
            <span className="val-num purple">04</span>
            <h3>Cheap doesn't mean rough.</h3>
            <p style={{ marginTop: 10, color:'var(--ink-soft)' }}>Every template is reviewed by us before it lists. Working formulas, real data, named ranges, clean formatting. If it's not good, it doesn't ship.</p>
          </div>
        </div>
      </section>

      <div className="creator-cta" style={{ marginTop: 60 }}>
        <div>
          <h3>Sell your spreadsheet here.</h3>
          <p>You keep 80%. We handle hosting, payments, refunds, and finding the people who want it.</p>
        </div>
        <button className="btn btn-primary">Apply to be a creator {I.arrow()}</button>
      </div>
    </div>
  );
}

// ═══ LEGAL STUBS ═════════════════════════════════════════════════════════
function LegalView({ title, lastUpdated, children }) {
  return (
    <div className="page" style={{ maxWidth: 760 }}>
      <button className="crumbs" onClick={() => window.scrollTo(0,0)}>Legal</button>
      <h1 style={{ marginTop: 8 }}>{title}</h1>
      <p style={{ color:'var(--ink-soft)', fontFamily:'var(--font-mono)', fontSize: 13, marginBottom: 32 }}>Last updated {lastUpdated}</p>
      <div style={{ lineHeight: 1.7, fontSize: 16 }}>{children}</div>
    </div>
  );
}

function TermsView() {
  return <LegalView title="Terms of Service" lastUpdated="May 2026">
    <p>Full terms coming shortly. In the meantime: you buy a template, you own a license to use it personally or commercially. You can't resell or redistribute the template files themselves. Refund requests within 30 days, no questions asked, by emailing support.</p>
  </LegalView>;
}

function PrivacyView() {
  return <LegalView title="Privacy Policy" lastUpdated="May 2026">
    <p>Full policy coming shortly. In the meantime: we collect your email when you buy a template (to send your downloads) and when you sign up for Free Friday. We don't sell your data. We use a payment processor for transactions — they handle your card details, we never see them.</p>
  </LegalView>;
}

function RefundsView() {
  return <LegalView title="Refund Policy" lastUpdated="May 2026">
    <p>30 days. No questions. If a template doesn't work for you for any reason, email us within 30 days of purchase and we'll refund it. You can keep the file. The point of buying a $1–$5 template should never be a stressful decision.</p>
  </LegalView>;
}

window.TermsView = TermsView;
window.PrivacyView = PrivacyView;
window.RefundsView = RefundsView;

window.HomeView = HomeView;
window.BrowseView = BrowseView;
window.DetailView = DetailView;
window.CartView = CartView;
window.CheckoutView = CheckoutView;
window.SuccessView = SuccessView;
window.LibraryView = LibraryView;
window.AboutView = AboutView;
