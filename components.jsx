// components.jsx — Icons + shared UI primitives

const { useState: usS, useEffect: usE, useRef: usR } = React;

// ── Icons (inline SVG, stroke-based) ─────────────────────────────────────
const Icon = ({ d, size = 18, fill = false, sw = 2, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"
       fill={fill ? 'currentColor' : 'none'}
       stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {children || <path d={d} />}
  </svg>
);
const I = {
  search:  (p) => <Icon size={p?.size ?? 18}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></Icon>,
  cart:    (p) => <Icon size={p?.size ?? 18}><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 11.5a2 2 0 0 0 2 1.5h7.7a2 2 0 0 0 2-1.5L21 8H6"/></Icon>,
  user:    (p) => <Icon size={p?.size ?? 18}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></Icon>,
  arrow:   (p) => <Icon size={p?.size ?? 16}><path d="M5 12h14M13 5l7 7-7 7"/></Icon>,
  arrowL:  (p) => <Icon size={p?.size ?? 16}><path d="M19 12H5M11 5l-7 7 7 7"/></Icon>,
  check:   (p) => <Icon size={p?.size ?? 18} sw={2.5}><path d="M20 6 9 17l-5-5"/></Icon>,
  x:       (p) => <Icon size={p?.size ?? 18}><path d="M18 6 6 18M6 6l12 12"/></Icon>,
  download:(p) => <Icon size={p?.size ?? 18}><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></Icon>,
  star:    (p) => <Icon size={p?.size ?? 14} fill={p?.fill}><path d="m12 2 3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></Icon>,
  bolt:    (p) => <Icon size={p?.size ?? 18} fill><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></Icon>,
  shield:  (p) => <Icon size={p?.size ?? 18}><path d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5z"/><path d="m9 12 2 2 4-4"/></Icon>,
  clock:   (p) => <Icon size={p?.size ?? 18}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>,
  filter:  (p) => <Icon size={p?.size ?? 18}><path d="M3 5h18M6 12h12M10 19h4"/></Icon>,
  heart:   (p) => <Icon size={p?.size ?? 18}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></Icon>,
  plus:    (p) => <Icon size={p?.size ?? 18}><path d="M12 5v14M5 12h14"/></Icon>,
  sparkle: (p) => <Icon size={p?.size ?? 18}><path d="M12 3v18M3 12h18M5 5l14 14M19 5 5 19"/></Icon>,
  piggy:   (p) => <Icon size={p?.size ?? 22}><path d="M19 11h2v3h-2M5 13c0-3.3 3.1-6 7-6 1.4 0 2.7.3 3.8 1L18 6v3a5 5 0 0 1 1 3c0 3.3-3.1 6-7 6-1 0-2-.2-2.8-.5L7 18v-2a5 5 0 0 1-2-3z"/><circle cx="14" cy="11" r="1" fill="currentColor"/></Icon>,
  brief:   (p) => <Icon size={p?.size ?? 22}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></Icon>,
  kanban:  (p) => <Icon size={p?.size ?? 22}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v12"/></Icon>,
  chart:   (p) => <Icon size={p?.size ?? 22}><path d="M3 3v18h18"/><path d="m7 14 3-3 3 3 5-5"/></Icon>,
  people:  (p) => <Icon size={p?.size ?? 22}><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><circle cx="17" cy="6" r="3"/><path d="M22 18a5 5 0 0 0-7-4.5"/></Icon>,
  box:     (p) => <Icon size={p?.size ?? 22}><path d="m21 8-9 4-9-4 9-4z"/><path d="M3 8v10l9 4 9-4V8"/><path d="M12 12v10"/></Icon>,
  house:   (p) => <Icon size={p?.size ?? 22}><path d="m3 12 9-9 9 9v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z"/></Icon>,
  cal:     (p) => <Icon size={p?.size ?? 22}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></Icon>,
  receipt: (p) => <Icon size={p?.size ?? 22}><path d="M5 3v18l3-2 3 2 3-2 3 2 3-2V3"/><path d="M8 8h8M8 12h8M8 16h5"/></Icon>,
  trend:   (p) => <Icon size={p?.size ?? 18}><path d="m3 17 6-6 4 4 8-8M21 7v6h-6"/></Icon>,
  copy:    (p) => <Icon size={p?.size ?? 16}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></Icon>,
  trash:   (p) => <Icon size={p?.size ?? 14}><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14"/></Icon>,
  apple:   (p) => <Icon size={p?.size ?? 16} fill><path d="M17 11.5c0-2.4 2-3.5 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.9-.8-3.1-.8-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.5.8 1.1 1.7 2.4 2.9 2.4 1.2 0 1.6-.7 3-.7 1.4 0 1.8.7 3 .7 1.2 0 2-1.1 2.8-2.2.6-.9 1-1.4 1.5-2.4-3.4-1.4-3.5-5.4-3.5-5.4M14.5 4.5c.7-.8 1.1-1.9 1-3-1 .1-2.1.7-2.7 1.5-.6.7-1.1 1.8-1 2.9 1 .1 2-.5 2.7-1.4"/></Icon>,
};

// ── Logo ─────────────────────────────────────────────────────────────────
function Logo({ go }) {
  return (
    <button className="logo" onClick={() => go('home')} aria-label="Sheetpop home">
      <span className="logo-mark">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <rect x="3" y="3" width="18" height="18" rx="3"/>
          <path d="M3 9h18M9 9v12"/>
        </svg>
      </span>
      <span>Sheet<em>pop!</em></span>
    </button>
  );
}

// ── Stars ────────────────────────────────────────────────────────────────
function Stars({ rating, count, size = 14 }) {
  return (
    <span className="stars">
      {[1,2,3,4,5].map(i => {
        const on = i <= Math.round(rating);
        return <span key={i} className={on ? 'on' : 'off'}>{I.star({ size, fill: on })}</span>;
      })}
      {count != null && <span className="stars-meta">{rating.toFixed(1)} <em>({count.toLocaleString()})</em></span>}
    </span>
  );
}

// ── Price ────────────────────────────────────────────────────────────────
function Price({ now, was, size = 'md' }) {
  return (
    <span className={`price ${size === 'lg' ? 'price-lg' : ''}`}>
      <span className="price-now">${now}</span>
      {was && was > now && <span className="price-was">${was}</span>}
    </span>
  );
}

// ── Mini grid preview (used inside template cards) ───────────────────────
function MiniGrid({ rows }) {
  const r = rows.slice(0, 5);
  const ncols = Math.min(5, Math.max(...r.map(x => x.length)));
  return (
    <div className="minigrid">
      {r.map((row, ri) => (
        <div key={ri} className={`minigrid-row ${ri === 0 ? 'h' : ''}`}>
          <div className="mc rh">{ri === 0 ? '' : ri}</div>
          {Array.from({ length: ncols }).map((_, ci) => {
            const v = row[ci];
            const isNum = typeof v === 'number';
            return (
              <div key={ci} className={`mc ${isNum ? 'num' : 'label'}`}>
                {isNum ? v.toLocaleString() : (v ?? '')}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ── Template card ────────────────────────────────────────────────────────
function TemplateCard({ tpl, onOpen, onAdd, accent }) {
  const cat = window.CATS.find(c => c.id === tpl.cat);
  const accentClass = accent || cat?.accent || 'green';
  return (
    <div className={`tcard ${accentClass}`} onClick={() => onOpen(tpl.slug)}>
      <div className="tcard-preview">
        <MiniGrid rows={tpl.rows} />
        {tpl.badge && (
          <div className={`tcard-sticker ${tpl.badge}`}>
            {tpl.badge === 'bestseller' && '★ Bestseller'}
            {tpl.badge === 'new' && 'NEW'}
            {tpl.badge === 'free' && 'FREE FRI'}
          </div>
        )}
      </div>
      <div className="tcard-body">
        <span className="tcard-cat">{cat?.name}</span>
        <h3>{tpl.name}</h3>
        <p className="problem">{tpl.problem}</p>
        <div className="tcard-foot">
          <Price now={tpl.price} was={tpl.was}/>
          <Stars rating={tpl.rating} count={tpl.reviews}/>
          <button className="tcard-quickadd" onClick={(e) => { e.stopPropagation(); onAdd(tpl.slug); }}
                  aria-label={`Add ${tpl.name} to cart`}>
            {I.plus({ size: 16 })}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Live ticker (toast bottom-left) ──────────────────────────────────────
function LiveTicker() {
  const [idx, setIdx] = usS(0);
  const [show, setShow] = usS(true);
  const [dismissed, setDismissed] = usS(false);
  usE(() => {
    if (dismissed) return;
    const t1 = setTimeout(() => setShow(true), 2000);
    const t2 = setInterval(() => {
      setShow(false);
      setTimeout(() => { setIdx(i => (i + 1) % window.LIVE_PURCHASES.length); setShow(true); }, 400);
    }, 7000);
    return () => { clearTimeout(t1); clearInterval(t2); };
  }, [dismissed]);
  if (dismissed || !show) return null;
  const p = window.LIVE_PURCHASES[idx];
  const initial = p.who[0];
  const colors = ['#00D26A','#FF3D8B','#FFD93D','#7C5CFF'];
  return (
    <div className="live-ticker" key={idx}>
      <div className="live-ticker-av" style={{ background: colors[idx % 4] }}>{initial}</div>
      <div className="live-ticker-text">
        <strong>{p.who}</strong> in {p.where} bought <strong>{p.tpl}</strong>
        <em>{p.ago} · <span className="pulse-dot" style={{ display:'inline-block', width:6, height:6, marginRight:4 }}></span>live</em>
      </div>
      <button className="x" onClick={() => setDismissed(true)} aria-label="Dismiss">{I.x({ size: 14 })}</button>
    </div>
  );
}

// ── Free Friday top bar ──────────────────────────────────────────────────
function FridayBar({ go }) {
  const [open, setOpen] = usS(true);
  if (!open) return null;
  return (
    <div className="fri-bar">
      <span>🎉 <strong>Free Friday</strong> drops tomorrow at noon ET</span>
      <span>·</span>
      <a onClick={() => go('home')}>Get on the list</a>
      <span>·</span>
      <span>This week: <strong>Habit Tracker</strong> · 12,418 already on the list</span>
      <button className="x" onClick={() => setOpen(false)} aria-label="Dismiss">{I.x({ size: 14 })}</button>
    </div>
  );
}

// ── Toast ────────────────────────────────────────────────────────────────
function Toast({ msg }) {
  if (!msg) return null;
  return <div className="toast" key={msg}>{I.check({ size: 16 })} {msg}</div>;
}

window.I = I;
window.Logo = Logo;
window.Stars = Stars;
window.Price = Price;
window.MiniGrid = MiniGrid;
window.TemplateCard = TemplateCard;
window.LiveTicker = LiveTicker;
window.FridayBar = FridayBar;
window.Toast = Toast;
