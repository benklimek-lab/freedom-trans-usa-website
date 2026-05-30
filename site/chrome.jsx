/* chrome.jsx — shared MegaHeader + SiteFooter + PageBanner + Crumbs
   Used by every page. Reads window.__BASE for relative path depth. */

const SHIP_ICONS = {
  'Food & Beverage': 'utensils', 'Automotive Parts': 'car', 'Manufacturing': 'factory',
  'Pharmaceuticals': 'pill', 'Healthcare': 'heart-pulse', 'Construction Materials': 'hard-hat',
  'Retail & Consumer': 'shopping-bag', 'Electronics': 'cpu',
};
const MODE_ICONS = {
  'Full Truckload': 'package', 'Less-Than-Truckload': 'layers', 'Flatbed & Open Deck': 'truck',
  'Refrigerated': 'snowflake', 'Temperature Control': 'thermometer', 'Expedited': 'zap',
  'Power Only': 'unplug', 'Port Drayage': 'anchor',
};

function MegaHeader({ variant = 'solid', active }) {
  const B = window.__BASE || '';
  const L = p => B + p;
  const [scrolled, setScrolled] = useState(false);
  const [openIdx, setOpenIdx] = useState(-1);
  const [mobile, setMobile] = useState(false);
  const [mAcc, setMAcc] = useState(-1);
  const transparent = variant === 'transparent';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const NAV = [
    { key: 'about', label: 'About Us', href: L(LINKS.about), items: [['Who We Are', L(LINKS.about)], ['History', L(LINKS.history)], ['Core Values', L(LINKS.coreValues)], ['Community', L(LINKS.community)]] },
    { key: 'shippers', label: 'Shippers', href: L(LINKS.shippers), mega: true },
    { key: 'carriers', label: 'Carriers', href: L(LINKS.carriers) },
    { key: 'technology', label: 'Technology', href: L(LINKS.technology) },
    { key: 'careers', label: 'Careers', href: L(LINKS.careers) },
    { key: 'drivers', label: 'Drivers', href: L(LINKS.drivers), items: [['Drive For Us', L(LINKS.drivers)], ['Driver Application', L(LINKS.driverApp)]] },
    { key: 'news', label: 'News', href: L(LINKS.news) },
    { key: 'contact', label: 'Contact', href: L(LINKS.contact) },
  ];

  const utilLink = { fontFamily: 'var(--font-body)', fontSize: 12.5, color: 'rgba(255,255,255,.78)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 7, letterSpacing: '.02em' };
  void transparent;

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 60 }} onMouseLeave={() => setOpenIdx(-1)}>
      {/* utility bar */}
      <div style={{ background: 'var(--navy-900)', borderBottom: '1px solid rgba(255,255,255,.08)', height: 40, overflow: 'hidden' }}>
        <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 var(--gutter)', height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <span style={utilLink}><Icon name="map-pin" size={13} color="var(--gold)" />Gainesville, GA · Texas Terminal</span>
            <span style={utilLink} className="ft-util-hide"><Icon name="clock" size={13} color="var(--gold)" />24/7 Dispatch</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <a href={L(LINKS.carriers)} style={utilLink} className="ft-util-hide"><Icon name="truck" size={13} color="var(--gold)" />Carrier Setup</a>
            <a href={L(LINKS.careers)} style={utilLink} className="ft-util-hide">Careers</a>
            <a href="#" style={utilLink}><Icon name="search" size={13} color="var(--gold)" />Track Freight</a>
          </div>
        </div>
      </div>

      {/* main nav */}
      <div style={{ transition: 'box-shadow var(--dur) var(--ease)', background: '#ffffff', borderBottom: '1px solid var(--line)', boxShadow: scrolled ? '0 2px 16px rgba(11,31,58,.10)' : 'none' }}>
        <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 var(--gutter)', height: 78, display: 'flex', alignItems: 'center', gap: 30 }}>
          <a href={L(LINKS.home)} style={{ display: 'flex', alignItems: 'center' }}>
            <img src={L('assets/freedom-logo-2026-color.png')} alt="Freedom Trans USA" style={{ height: 46 }} />
          </a>
          <nav style={{ display: 'flex', gap: 4, marginLeft: 'auto', alignItems: 'center', height: '100%' }} className="ft-nav-desktop">
            {NAV.map((n, i) => (
              <div key={n.key} className="ft-navitem" style={{ height: '100%', display: 'flex', alignItems: 'center', position: 'static' }}
                onMouseEnter={() => setOpenIdx((n.items || n.mega) ? i : -1)}>
                <a href={n.href} style={{ position: 'relative', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: active === n.key ? 'var(--red)' : 'var(--navy)', textDecoration: 'none', letterSpacing: '.01em', padding: '8px 12px', display: 'inline-flex', alignItems: 'center', gap: 5 }}
                  onMouseEnter={e => { if (active !== n.key) e.currentTarget.style.color = 'var(--red)'; }}
                  onMouseLeave={e => { if (active !== n.key) e.currentTarget.style.color = 'var(--navy)'; }}>
                  {n.label}
                  {(n.items || n.mega) && <Icon name="chevron-down" size={14} color="var(--steel)" />}
                  <span className="ft-navunderline" style={active === n.key ? { width: '100%' } : null} />
                </a>
              </div>
            ))}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }} className="ft-nav-desktop">
            <a href="tel:6782070710" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--navy)', textDecoration: 'none', fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 18, letterSpacing: '.02em', whiteSpace: 'nowrap' }}>
              <Icon name="phone" size={16} color="var(--red)" />678-207-0710
            </a>
            <Button variant="primary" onClick={openQuote}>Get A Quote</Button>
          </div>
          <button onClick={() => setMobile(o => !o)} aria-label="Menu" className="ft-burger" style={{ display: 'none', marginLeft: 'auto', background: 'var(--light-200)', border: '1px solid var(--line)', borderRadius: 'var(--r-sm)', width: 44, height: 44, cursor: 'pointer', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={mobile ? 'x' : 'menu'} size={22} color="var(--navy)" />
          </button>
        </div>

        {/* mega panel */}
        {openIdx >= 0 && (NAV[openIdx].items || NAV[openIdx].mega) && (
          <div className="ft-megapanel ft-nav-desktop">
            <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', padding: '30px var(--gutter) 34px' }}>
              {NAV[openIdx].mega ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
                  <MegaCol title="What We Ship" entries={LINKS.ship} icons={SHIP_ICONS} base={B} />
                  <MegaCol title="How We Ship" entries={LINKS.mode} icons={MODE_ICONS} base={B} />
                </div>
              ) : (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {NAV[openIdx].items.map(([t, href]) => (
                    <a key={t} href={href} className="ft-mega-link" style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: 'var(--navy)', textDecoration: 'none', padding: '12px 18px' }}>{t}</a>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* mobile sheet */}
      <div className="ft-mobile-sheet" style={{ display: 'none', background: 'var(--navy-900)', borderBottom: '1px solid rgba(255,255,255,.10)', maxHeight: mobile ? '80vh' : 0, overflow: 'auto', transition: 'max-height 320ms var(--ease)' }}>
        <div style={{ padding: mobile ? '12px var(--gutter) 28px' : '0 var(--gutter)' }}>
          {NAV.map((n, i) => (
            <div key={n.key} style={{ borderBottom: '1px solid rgba(255,255,255,.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <a href={n.href} style={{ display: 'block', padding: '15px 0', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, color: '#fff', textDecoration: 'none', flex: 1 }}>{n.label}</a>
                {(n.items || n.mega) && (
                  <button onClick={() => setMAcc(mAcc === i ? -1 : i)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 10 }}>
                    <Icon name={mAcc === i ? 'minus' : 'plus'} size={18} color="var(--gold)" />
                  </button>
                )}
              </div>
              {mAcc === i && (n.items || n.mega) && (
                <div style={{ padding: '0 0 14px 6px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {(n.mega ? [...Object.entries(LINKS.ship), ...Object.entries(LINKS.mode)] : n.items.map(it => [it[0], it[1]])).map(([t, href]) => (
                    <a key={t} href={n.mega ? B + href : href} style={{ padding: '9px 0', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg-invert-2)', textDecoration: 'none' }}>{t}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 22 }}>
            <a href="tel:6782070710" style={{ display: 'flex', alignItems: 'center', gap: 9, color: '#fff', textDecoration: 'none', fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 22 }}>
              <Icon name="phone" size={18} color="var(--gold)" />678-207-0710
            </a>
            <Button variant="primary" big full onClick={() => { setMobile(false); openQuote(); }}>Get A Quote</Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function MegaCol({ title, entries, icons, base }) {
  return (
    <div>
      <div className="ft-eyebrow" style={{ marginBottom: 16 }}>{title}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 10px' }}>
        {Object.entries(entries).map(([name, href]) => (
          <a key={name} href={base + href} className="ft-mega-link" style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', textDecoration: 'none' }}>
            <Icon name={icons[name]} size={18} color="var(--steel)" style={{ flexShrink: 0 }} />
            <span className="ft-mega-ic" style={{ display: 'none' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14.5, color: 'var(--navy)' }}>{name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* ---------- Page banner (inner page hero) ---------- */
function PageBanner({ eyebrow, title, sub, img, crumbs }) {
  const B = window.__BASE || '';
  return (
    <div style={{ position: 'relative', background: 'var(--navy-900)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0 }}>
        {img && <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .5 }} />}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,23,41,.95) 0%, rgba(8,23,41,.7) 100%)' }} />
      </div>
      <div className="ft-banner-pad" style={{ position: 'relative', maxWidth: 'var(--maxw)', margin: '0 auto', padding: '78px var(--gutter) 72px' }}>
        {crumbs && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {crumbs.map((c, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {c[1] ? <a href={B + c[1]} style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-invert-2)', textDecoration: 'none' }}>{c[0]}</a>
                       : <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--gold)' }}>{c[0]}</span>}
                {i < crumbs.length - 1 && <Icon name="chevron-right" size={13} color="rgba(255,255,255,.4)" />}
              </span>
            ))}
          </div>
        )}
        <Reveal><Eyebrow invert>{eyebrow}</Eyebrow></Reveal>
        <Reveal delay={70}><h1 className="ft-h1" style={{ color: '#fff', marginTop: 18, maxWidth: 820 }}>{title}</h1></Reveal>
        {sub && <Reveal delay={140}><p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', marginTop: 18, maxWidth: 640 }}>{sub}</p></Reveal>}
      </div>
    </div>
  );
}

Object.assign(window, { MegaHeader, PageBanner });
