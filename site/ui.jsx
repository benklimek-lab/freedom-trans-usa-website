/* ui.jsx — Freedom Trans USA shared atoms + scroll reveal
   Exported to window for the other Babel scripts. */
const { useState, useEffect, useRef, useCallback } = React;

/* ---- Curated imagery (PLACEHOLDERS — replace with real fleet photos) ---- */
const IMG = {
  logoWhite: 'assets/freedom-logo-2026-white.png',
  logoColor: 'assets/freedom-logo-2026-color.png',
  wing:     'assets/freedom-wing-2026-color.png',
  mcleod:   'https://www.freedomtransusa.com/uploads/2020/10/mcleod-logo-white.png',
  smartway: 'https://www.freedomtransusa.com/uploads/2020/10/smartway.png',
  tia:      'https://www.freedomtransusa.com/uploads/2020/10/tia.png',
  hero:     'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=80',
  hero2:    'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=80',
  highway:  'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=80',
  fleet:    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80',
  warehouse:'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=80',
  driver:   'https://images.unsplash.com/photo-1559070169-a3077159ee16?auto=format&fit=crop&w=1200&q=80',
  cta:      'https://images.unsplash.com/photo-1565953522043-baea26b83b7e?auto=format&fit=crop&w=2000&q=80',
  reefer:   'https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=1400&q=80',
  dryvan:   'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=80',
  flatbed:  'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=80',
  dedicated:'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=1400&q=80',
  brokerage:'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=80',
  expedited:'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1400&q=80',
  ind_food: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
  ind_mfg:  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
  ind_retail:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
  ind_const:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  ind_equip:'https://images.unsplash.com/photo-1682033239272-6b60b828a9a2?auto=format&fit=crop&w=900&q=80',
  ind_auto: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80',
};

/* Lucide icon helper */
function Icon({ name, size = 24, color, strokeWidth = 1.75, style }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = '';
      const el = document.createElement('i');
      el.setAttribute('data-lucide', name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        attrs: { width: size, height: size, 'stroke-width': strokeWidth },
        nodes: [el],
      });
    }
  }, [name, size, strokeWidth]);
  return <span ref={ref} style={{ display: 'inline-flex', color, lineHeight: 0, ...style }} />;
}

/* Scroll reveal — fade + rise when entering viewport.
   Honors a global window.__ftReveal flag (set by Tweaks). */
function Reveal({ children, delay = 0, y = 18, as = 'div', style, className }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (window.__ftReveal === false) { setShown(true); return; }
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { setShown(true); io.unobserve(node); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    io.observe(node);
    return () => io.disconnect();
  }, []);
  const Tag = as;
  return (
    <Tag ref={ref} className={className} style={{
      opacity: shown ? 1 : 0,
      transform: shown ? 'none' : `translateY(${y}px)`,
      transition: `opacity 640ms var(--ease) ${delay}ms, transform 640ms var(--ease) ${delay}ms`,
      ...style,
    }}>{children}</Tag>
  );
}

function Eyebrow({ children, invert, style }) {
  return (
    <span className="ft-eyebrow" style={{ ...(invert ? { color: 'var(--gold)' } : null), ...style }}>
      {children}
    </span>
  );
}

/* Button: variant = primary | secondary | ghost | ghost-light | link */
function Button({ children, variant = 'primary', icon, onClick, type, big, full, style }) {
  const base = {
    fontFamily: 'var(--font-display)', fontWeight: 600,
    fontSize: big ? 16 : 14.5, letterSpacing: '0.015em',
    padding: big ? '17px 32px' : '13px 24px',
    borderRadius: 'var(--r-sm)', border: '1.5px solid transparent',
    cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
    justifyContent: 'center', gap: 10,
    transition: 'background var(--dur) var(--ease), color var(--dur) var(--ease), border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease), transform 120ms var(--ease)',
    textDecoration: 'none', whiteSpace: 'nowrap', width: full ? '100%' : undefined,
  };
  const variants = {
    primary:    { background: 'var(--red)', color: '#fff', boxShadow: '0 6px 18px rgba(185,28,28,.28)' },
    secondary:  { background: 'transparent', color: 'var(--navy)', borderColor: 'var(--line-strong)' },
    ghost:      { background: 'rgba(255,255,255,.06)', color: '#fff', borderColor: 'rgba(255,255,255,.5)' },
    'ghost-light': { background: '#fff', color: 'var(--navy)' },
    link:       { background: 'transparent', color: 'var(--red)', padding: 0, boxShadow: 'none' },
  };
  const [hover, setHover] = useState(false);
  const hoverStyle = hover ? {
    primary:    { background: 'var(--red-700)', transform: 'translateY(-2px)', boxShadow: '0 10px 26px rgba(185,28,28,.34)' },
    secondary:  { background: 'var(--navy)', color: '#fff', borderColor: 'var(--navy)' },
    ghost:      { background: '#fff', color: 'var(--navy)', borderColor: '#fff' },
    'ghost-light': { background: 'var(--light-200)' },
    link:       { color: 'var(--red-700)' },
  }[variant] : null;
  return (
    <button type={type} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onMouseDown={e => e.currentTarget.style.transform = 'scale(.98)'}
      onMouseUp={e => e.currentTarget.style.transform = ''}
      style={{ ...base, ...variants[variant], ...hoverStyle, ...style }}>
      {children}
      {icon && <Icon name={icon} size={big ? 19 : 17} />}
    </button>
  );
}

function Section({ children, bg = 'white', id, style, inner }) {
  const bgs = {
    white: { background: 'var(--bg)' },
    alt:   { background: 'var(--bg-alt)' },
    navy:  { background: 'var(--bg-invert)', color: 'var(--fg-invert)' },
    navyDeep: { background: 'var(--bg-invert-2)', color: 'var(--fg-invert)' },
  };
  return (
    <section id={id} style={{ padding: 'var(--section-y) 0', position: 'relative', ...bgs[bg], ...style }}>
      <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 var(--gutter)', ...inner }}>
        {children}
      </div>
    </section>
  );
}

/* Section heading block — eyebrow + title + optional lead */
function Head({ eyebrow, title, lead, invert, align = 'left', max = 680 }) {
  return (
    <Reveal style={{ maxWidth: max, marginBottom: 56, marginLeft: align === 'center' ? 'auto' : 0, marginRight: align === 'center' ? 'auto' : 0, textAlign: align }}>
      {eyebrow && <Eyebrow invert={invert} style={align === 'center' ? { justifyContent: 'center' } : null}>{eyebrow}</Eyebrow>}
      <h2 className="ft-h2" style={{ marginTop: 18, color: invert ? '#fff' : undefined }}>{title}</h2>
      {lead && <p className="ft-body-lg" style={{ marginTop: 16, color: invert ? 'var(--fg-invert-2)' : undefined }}>{lead}</p>}
    </Reveal>
  );
}

/* fire from any "Request a Quote" button */
function openQuote() { window.dispatchEvent(new CustomEvent('ft-open-quote')); }

/* central route map so links stay consistent across pages */
const LINKS = {
  home: 'index.html', about: 'about.html', history: 'history.html',
  coreValues: 'core-values.html', community: 'community.html',
  shippers: 'shippers.html', carriers: 'carriers.html', technology: 'technology.html',
  careers: 'careers.html', drivers: 'drivers.html', driverApp: 'driver-application.html',
  news: 'news.html', contact: 'contact.html', quote: 'quote.html',
  ship: {
    'Food & Beverage': 'ship/food-beverage.html', 'Automotive Parts': 'ship/automotive-parts.html',
    'Manufacturing': 'ship/manufacturing.html', 'Pharmaceuticals': 'ship/pharmaceuticals.html',
    'Healthcare': 'ship/healthcare.html', 'Construction Materials': 'ship/construction-materials.html',
    'Retail & Consumer': 'ship/retail-consumer.html', 'Electronics': 'ship/electronics.html',
  },
  mode: {
    'Full Truckload': 'mode/full-truckload.html', 'Less-Than-Truckload': 'mode/ltl.html',
    'Flatbed & Open Deck': 'mode/flatbed.html', 'Refrigerated': 'mode/refrigerated.html',
    'Temperature Control': 'mode/temp-control.html', 'Expedited': 'mode/expedited.html',
    'Power Only': 'mode/power-only.html', 'Port Drayage': 'mode/port-drayage.html',
  },
};

Object.assign(window, { useState, useEffect, useRef, useCallback, IMG, Icon, Reveal, Eyebrow, Button, Section, Head, openQuote, LINKS });
