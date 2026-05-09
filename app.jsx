// app.jsx — Root: state machine, routing, modals, ticker, exit intent

const { useState: aS, useEffect: aE, useMemo: aM, useRef: aR } = React;
const { I, Logo } = window;

function NavBar({ view, go, cartCount, openPalette }) {
  const links = [
    { id:'home',    label:'Home' },
    { id:'browse',  label:'Browse' },
    { id:'about',   label:'Why $1?' },
    { id:'library', label:'Creators' },
  ];
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Logo go={go}/>
        <div className="nav-links">
          {links.map(l => (
            <button key={l.id} className={view === l.id ? 'on' : ''} onClick={() => go(l.id)}>{l.label}</button>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-btn" onClick={openPalette} aria-label="Search (⌘K)">{I.search()}</button>
          <button className="icon-btn" onClick={() => go('library')} aria-label="Account">{I.user()}</button>
          <button className="icon-btn" onClick={() => go('cart')} aria-label={`Cart (${cartCount})`}>
            {I.cart()}
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}

function Footer({ go }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div style={{ font:'800 28px var(--font-display)', letterSpacing:'-0.03em' }}>
            Sheet<span style={{ color:'var(--pink)' }}>pop!</span>
          </div>
          <p>Spreadsheets that just work. From real builders. <code>$1–$5</code>. Pay once. Own forever. The way software used to be.</p>
        </div>
        <div>
          <h5>Browse</h5>
          {window.CATS.slice(1, 7).map(c => <button key={c.id} onClick={() => go('browse', c.id)}>{c.name}</button>)}
        </div>
        <div>
          <h5>Sheetpop</h5>
          <button onClick={() => go('about')}>Why $1?</button>
          <button>Become a creator</button>
          <button>Free Friday</button>
          <button>Pop Pass</button>
          <button>Affiliate program</button>
        </div>
        <div>
          <h5>Help</h5>
          <button>FAQ</button>
          <button onClick={() => go('refunds')}>Refunds</button>
          <button>Contact</button>
          <button onClick={() => go('terms')}>Terms</button>
          <button onClick={() => go('privacy')}>Privacy</button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Sheetpop, Inc. · Made in too many spreadsheets.</span>
        <span>v1.0 · Ship it.</span>
      </div>
    </footer>
  );
}

// Cmd+K palette
function CommandPalette({ open, close, go }) {
  const [q, setQ] = aS('');
  const [active, setActive] = aS(0);
  const inputRef = aR(null);

  aE(() => {
    if (open) { setTimeout(() => inputRef.current?.focus(), 50); setQ(''); setActive(0); }
  }, [open]);

  const results = aM(() => {
    if (!q) return window.TEMPLATES.slice(0, 6);
    const ql = q.toLowerCase();
    return window.TEMPLATES.filter(t =>
      t.name.toLowerCase().includes(ql) ||
      t.problem.toLowerCase().includes(ql) ||
      t.tags.some(tag => tag.includes(ql))
    ).slice(0, 8);
  }, [q]);

  aE(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
      if (e.key === 'Enter' && results[active]) { close(); go('detail', results[active].slug); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, active, close, go]);

  if (!open) return null;
  return (
    <div className="modal-bg" onClick={close} style={{ alignItems:'flex-start', paddingTop:'12vh' }}>
      <div className="palette" onClick={e => e.stopPropagation()}>
        <input ref={inputRef} className="palette-input" placeholder="Search templates, problems, formulas…"
               value={q} onChange={e => { setQ(e.target.value); setActive(0); }}/>
        <div className="palette-list">
          {results.length === 0 ? (
            <div className="palette-empty">Nothing matches. Try "budget" or "gantt".</div>
          ) : (
            results.map((t, i) => (
              <div key={t.slug} className={`palette-item ${i === active ? 'active' : ''}`}
                   onMouseEnter={() => setActive(i)}
                   onClick={() => { close(); go('detail', t.slug); }}>
                <div>
                  <h5>{t.name}</h5>
                  <span>{window.CATS.find(c=>c.id===t.cat)?.name} · ${t.price}</span>
                </div>
                <span className="kbd">↵</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// Exit-intent modal
function ExitModal({ open, close }) {
  if (!open) return null;
  return (
    <div className="modal-bg" onClick={close}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-x" onClick={close} aria-label="Close">{I.x({ size:20 })}</button>
        <span className="friday-eyebrow" style={{ background:'var(--pink)', color:'#fff' }}>Wait — one thing.</span>
        <h2 style={{ marginTop: 14 }}>$1 off your first one.<br/>Just because.</h2>
        <p>Code <code style={{ background:'var(--yellow)', padding:'3px 10px', borderRadius:6, font:'700 15px var(--font-mono)' }}>POPONE</code> at checkout. Brings any template to literally free if it's a $1 one. We're okay with this.</p>
        <div style={{ display:'flex', gap: 10, marginTop: 16, flexWrap:'wrap' }}>
          <button className="btn btn-primary" onClick={close}>Got it, thanks {I.arrow({ size:14 })}</button>
          <button className="btn btn-ghost" onClick={close}>No thanks, I love paying full price</button>
        </div>
      </div>
    </div>
  );
}

// ── Root ─────────────────────────────────────────────────────────────────
function App() {
  const [view, setView] = aS('home');
  const [param, setParam] = aS(null);
  const [cart, setCart] = aS(() => {
    try { return JSON.parse(localStorage.getItem('sheetpop:cart') || '[]'); } catch { return []; }
  });
  const [owned, setOwned] = aS(() => {
    try { return JSON.parse(localStorage.getItem('sheetpop:owned') || '[]'); } catch { return []; }
  });

  aE(() => { try { localStorage.setItem('sheetpop:cart', JSON.stringify(cart)); } catch {} }, [cart]);
  aE(() => { try { localStorage.setItem('sheetpop:owned', JSON.stringify(owned)); } catch {} }, [owned]);
  const [toast, setToast] = aS('');
  const [paletteOpen, setPaletteOpen] = aS(false);
  const [exitOpen, setExitOpen] = aS(false);
  const [exitSeen, setExitSeen] = aS(false);

  const go = (v, p = null) => {
    setView(v); setParam(p);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const addToCart = (slug, instant = false) => {
    setCart(c => c.includes(slug) ? c : [...c, slug]);
    if (instant) { setTimeout(() => go('checkout'), 200); return; }
    const tpl = slug === 'pop-pass' ? { name:'Pop Pass' } : window.TEMPLATES.find(t => t.slug === slug);
    setToast(`Popped — ${tpl?.name || 'template'} added to cart`);
    setTimeout(() => setToast(''), 2200);
  };
  const removeFromCart = (slug) => setCart(c => c.filter(s => s !== slug));
  const clearCart = () => { setOwned(o => Array.from(new Set([...o, ...cart]))); setCart([]); };

  // Cmd+K
  aE(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaletteOpen(true); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Exit-intent
  aE(() => {
    if (exitSeen) return;
    let armed = false;
    const armTimer = setTimeout(() => { armed = true; }, 8000);
    const onLeave = (e) => {
      if (!armed) return;
      if (e.clientY <= 0 && !exitOpen && !exitSeen) {
        setExitOpen(true); setExitSeen(true);
      }
    };
    document.addEventListener('mouseleave', onLeave);
    return () => { clearTimeout(armTimer); document.removeEventListener('mouseleave', onLeave); };
  }, [exitSeen, exitOpen]);

  // Tweaks defaults — exposed for the panel
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "showTicker": true,
    "showFridayBar": true,
    "accent": "green"
  }/*EDITMODE-END*/;
  const [tweaks, setTweaks] = aS(TWEAK_DEFAULTS);

  const renderView = () => {
    switch (view) {
      case 'home':     return <window.HomeView go={go} addToCart={addToCart} openPalette={() => setPaletteOpen(true)}/>;
      case 'browse':   return <window.BrowseView go={go} addToCart={addToCart} initialCat={param || 'all'}/>;
      case 'detail':   return <window.DetailView slug={param} go={go} addToCart={addToCart} cart={cart}/>;
      case 'cart':     return <window.CartView go={go} cart={cart} removeFromCart={removeFromCart} addToCart={addToCart}/>;
      case 'checkout': return <window.CheckoutView go={go} cart={cart}/>;
      case 'success':  return <window.SuccessView go={go} cart={cart} clearCart={clearCart}/>;
      case 'library':  return <window.LibraryView go={go} owned={owned}/>;
      case 'about':    return <window.AboutView go={go}/>;
      case 'terms':    return <window.TermsView/>;
      case 'privacy':  return <window.PrivacyView/>;
      case 'refunds':  return <window.RefundsView/>;
      default:         return <window.HomeView go={go} addToCart={addToCart} openPalette={() => setPaletteOpen(true)}/>;
    }
  };

  return (
    <div className="app">
      {tweaks.showFridayBar && <window.FridayBar go={go}/>}
      <NavBar view={view} go={go} cartCount={cart.length} openPalette={() => setPaletteOpen(true)}/>
      <main className="main">{renderView()}</main>
      <Footer go={go}/>
      {tweaks.showTicker && <window.LiveTicker/>}
      <window.Toast msg={toast}/>
      <CommandPalette open={paletteOpen} close={() => setPaletteOpen(false)} go={go}/>
      <ExitModal open={exitOpen} close={() => setExitOpen(false)}/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
