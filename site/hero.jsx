/* hero.jsx — cinematic hero (3 variations) + Fortune-500 trust bar */

/* subtle, tasteful parallax — gentle translate on the hero photo */
function useParallax(factor = 0.16) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.__ftReveal === false) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (ref.current) ref.current.style.transform = `translate3d(0, ${window.scrollY * factor}px, 0) scale(1.08)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [factor]);
  return ref;
}

const heroTrust = [
  ['badge-check', 'Asset-Based Fleet'],
  ['shield-check', 'SmartWay Certified'],
  ['clock', '24/7 Dispatch'],
];

function HeroChips() {
  return (
    <div style={{ display: 'flex', gap: 26, flexWrap: 'wrap' }}>
      {heroTrust.map(([ic, t]) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <Icon name={ic} size={18} color="var(--gold)" />
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 14.5, color: 'rgba(255,255,255,.84)' }}>{t}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Variation A: Cinematic (default) ---------- */
function HeroCinematic({ onQuote }) {
  const img = useParallax(0.16);
  return (
    <div style={{ position: 'relative', marginTop: 0, background: 'var(--navy-900)', overflow: 'hidden' }} className="ft-hero">
      <div style={{ position: 'absolute', inset: '-12% 0', overflow: 'hidden' }}>
        <img ref={img} src={IMG.hero} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', willChange: 'transform' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'var(--overlay-hero)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'var(--overlay-bottom)' }} />
      </div>
      <div style={{ position: 'relative', maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 var(--gutter)' }}>
        <div style={{ paddingTop: 132, paddingBottom: 130, maxWidth: 760 }} className="ft-hero-pad">
          <Reveal><Eyebrow invert>Asset-Based Transportation · Nationwide</Eyebrow></Reveal>
          <Reveal delay={80}>
            <h1 className="ft-display" style={{ color: '#fff', marginTop: 22, marginBottom: 22 }}>
              Delivering Certainty.<br />Every Mile.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', maxWidth: 600, marginBottom: 38 }}>
              Asset-based transportation solutions providing nationwide reliability,
              visibility, and service for shippers who cannot afford delays.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 30 }}>
              <Button variant="primary" big icon="arrow-right" onClick={onQuote}>Request A Quote</Button>
              <Button variant="ghost" big icon="search">Track Shipment</Button>
            </div>
          </Reveal>
          <Reveal delay={320}><HeroChips /></Reveal>
        </div>
      </div>
    </div>
  );
}

/* ---------- Variation B: Split (navy panel + photo + floating card) ---------- */
function HeroSplit({ onQuote }) {
  return (
    <div style={{ position: 'relative', marginTop: 0, background: 'var(--navy)', overflow: 'hidden' }} className="ft-hero">
      <div className="ft-hero-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 760 }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '132px var(--gutter) 116px', maxWidth: 720, marginLeft: 'auto', width: '100%' }} className="ft-hero-split-text">
          <div style={{ maxWidth: 560 }}>
            <Reveal><Eyebrow invert>Asset-Based Transportation · Nationwide</Eyebrow></Reveal>
            <Reveal delay={80}>
              <h1 className="ft-display" style={{ color: '#fff', marginTop: 22, marginBottom: 22, fontSize: 'clamp(44px,4.4vw,64px)' }}>
                Delivering Certainty. Every Mile.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', marginBottom: 36 }}>
                Nationwide reliability, real-time visibility, and a single point of
                accountability for shippers who cannot afford delays.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 30 }}>
                <Button variant="primary" big icon="arrow-right" onClick={onQuote}>Request A Quote</Button>
                <Button variant="ghost" big icon="search">Track Shipment</Button>
              </div>
            </Reveal>
            <Reveal delay={320}><HeroChips /></Reveal>
          </div>
        </div>
        <div style={{ position: 'relative', overflow: 'hidden' }} className="ft-hero-split-img">
          <img src={IMG.hero} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, var(--navy) 0%, rgba(11,31,58,.2) 30%, rgba(8,23,41,.15) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'var(--overlay-bottom)' }} />
        </div>
      </div>
    </div>
  );
}

/* ---------- Variation C: Centered + quick-quote bar ---------- */
function HeroCentered({ onQuote }) {
  const img = useParallax(0.12);
  return (
    <div style={{ position: 'relative', marginTop: 0, background: 'var(--navy-900)', overflow: 'hidden' }} className="ft-hero">
      <div style={{ position: 'absolute', inset: '-12% 0', overflow: 'hidden' }}>
        <img ref={img} src={IMG.hero} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', willChange: 'transform' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,23,41,.78) 0%, rgba(8,23,41,.62) 45%, rgba(8,23,41,.9) 100%)' }} />
      </div>
      <div style={{ position: 'relative', maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 var(--gutter)' }}>
        <div style={{ paddingTop: 132, paddingBottom: 120, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }} className="ft-hero-pad">
          <Reveal><Eyebrow invert style={{ justifyContent: 'center' }}>Asset-Based Transportation · Nationwide</Eyebrow></Reveal>
          <Reveal delay={80}>
            <h1 className="ft-display" style={{ color: '#fff', marginTop: 22, marginBottom: 22, maxWidth: 920 }}>
              Delivering Certainty. Every Mile.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', maxWidth: 620, marginBottom: 36 }}>
              Asset-based transportation solutions providing nationwide reliability,
              visibility, and service for shippers who cannot afford delays.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 40, justifyContent: 'center' }}>
              <Button variant="primary" big icon="arrow-right" onClick={onQuote}>Request A Quote</Button>
              <Button variant="ghost" big icon="search">Track Shipment</Button>
            </div>
          </Reveal>
          <Reveal delay={320} style={{ width: '100%', maxWidth: 720 }}>
            <QuickQuoteBar onQuote={onQuote} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function QuickQuoteBar({ onQuote }) {
  const cell = {
    flex: 1, minWidth: 150, textAlign: 'left', background: 'transparent', border: 'none',
    padding: '6px 8px', cursor: 'pointer',
  };
  const lbl = { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--steel)', display: 'block', marginBottom: 4 };
  const val = { fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--navy)' };
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
      background: 'rgba(255,255,255,.96)', borderRadius: 'var(--r-md)',
      padding: 12, boxShadow: 'var(--shadow-navy)',
    }} className="ft-quickquote">
      <button style={cell} onClick={onQuote}><span style={lbl}>Origin</span><span style={val}>Pickup city, state</span></button>
      <div style={{ width: 1, height: 38, background: 'var(--line)' }} className="ft-util-hide" />
      <button style={cell} onClick={onQuote}><span style={lbl}>Destination</span><span style={val}>Delivery city, state</span></button>
      <div style={{ width: 1, height: 38, background: 'var(--line)' }} className="ft-util-hide" />
      <button style={cell} onClick={onQuote}><span style={lbl}>Freight</span><span style={val}>Select type</span></button>
      <Button variant="primary" big icon="arrow-right" onClick={onQuote}>Get Rate</Button>
    </div>
  );
}

function HeroChipsLight() {
  return (
    <div style={{ display: 'flex', gap: 26, flexWrap: 'wrap' }}>
      {heroTrust.map(([ic, t]) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <Icon name={ic} size={18} color="var(--red)" />
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 14.5, color: 'var(--slate)' }}>{t}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Variation: Emblem (winged-truck logo + tagline) ---------- */
function HeroEmblem({ onQuote }) {
  return (
    <div style={{ position: 'relative', background: 'linear-gradient(180deg, #FFFFFF 0%, #EAF0F8 100%)', overflow: 'hidden' }} className="ft-hero">
      {/* faint stripe motif, top-right */}
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, width: '46%', height: '100%', background: 'repeating-linear-gradient(135deg, rgba(11,31,58,0.035) 0 2px, transparent 2px 22px)', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 var(--gutter)' }}>
        <div className="ft-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', paddingTop: 'clamp(48px,6vw,84px)', paddingBottom: 'clamp(48px,6vw,84px)', minHeight: 'clamp(460px,58vh,600px)' }}>
          <Reveal delay={80} style={{ display: 'flex', justifyContent: 'center' }}>
            <img src={IMG.wing} alt="Freedom Trans USA" style={{ width: '100%', maxWidth: 620, height: 'auto' }} />
          </Reveal>
          <div>
            <Reveal><Eyebrow>Proudly American · Asset-Based Transportation</Eyebrow></Reveal>
            <Reveal delay={80}>
              <h1 className="ft-display" style={{ marginTop: 20, marginBottom: 20 }}>All Roads Lead To Freedom.</h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="ft-body-lg" style={{ maxWidth: 520, marginBottom: 34 }}>
                Asset-based transportation providing nationwide reliability, visibility,
                and service for shippers who cannot afford delays.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 30 }}>
                <Button variant="primary" big icon="arrow-right" onClick={onQuote}>Request A Quote</Button>
                <Button variant="secondary" big icon="search">Track Shipment</Button>
              </div>
            </Reveal>
            <Reveal delay={320}><HeroChipsLight /></Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero({ variant = 'emblem', onQuote }) {
  if (variant === 'split') return <HeroSplit onQuote={onQuote} />;
  if (variant === 'centered') return <HeroCentered onQuote={onQuote} />;
  if (variant === 'cinematic') return <HeroCinematic onQuote={onQuote} />;
  return <HeroEmblem onQuote={onQuote} />;
}

/* ---------- Fortune-500 trust bar ---------- */
function TrustBar() {
  const stats = [
    ['100+', 'Years Combined Experience'],
    ['250M+', 'Fleet Miles Driven'],
    ['99.4%', 'On-Time Delivery'],
    ['48', 'States Served'],
  ];
  const logos = ['MERIDIAN FOODS', 'NORTHSTAR MFG', 'APEX RETAIL', 'VANGUARD INDUSTRIAL', 'CROWN AUTO'];
  return (
    <div style={{ background: 'var(--navy)', borderTop: '3px solid var(--gold)' }} id="trust">
      <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 var(--gutter)' }}>
        {/* logo strip */}
        <div style={{ padding: '34px 0 30px', borderBottom: '1px solid rgba(255,255,255,.10)', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 22 }}>
            Trusted By Fortune 500 Shippers
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 48px', justifyContent: 'center', alignItems: 'center' }}>
            {logos.map(l => (
              <span key={l} style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, letterSpacing: '.06em', color: 'rgba(255,255,255,.42)' }}>{l}</span>
            ))}
          </div>
        </div>
        {/* stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }} className="ft-grid-4">
          {stats.map(([n, l], i) => (
            <Reveal key={l} delay={i * 70} style={{
              padding: '40px 24px', textAlign: 'center',
              borderLeft: i ? '1px solid rgba(255,255,255,.12)' : 'none',
            }}>
              <div className="ft-stat" style={{ color: '#fff' }}>{n}</div>
              <div className="ft-stat-label" style={{ color: 'var(--fg-invert-2)', marginTop: 10 }}>{l}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { Hero, TrustBar });

/* ---------- Recognitions ribbon ---------- */
function Recognitions() {
  const awards = [
    ['award', 'Top 100 3PL Provider', '2025'],
    ['trophy', 'Best Workplaces', 'Logistics'],
    ['leaf', 'EPA SmartWay', 'Certified Partner'],
    ['snowflake', 'Top Cold-Chain Carrier', 'Temperature-Controlled'],
  ];
  return (
    <div style={{ background: '#fff', borderBottom: '1px solid var(--border)' }}>
      <div style={{
        maxWidth: 'var(--maxw)', margin: '0 auto', padding: '26px var(--gutter)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px 44px', flexWrap: 'wrap',
      }}>
        {awards.map(([ic, t, s], i) => (
          <Reveal key={t} delay={i * 70} style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
            <div style={{ width: 42, height: 42, borderRadius: 'var(--r-sm)', background: 'var(--light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name={ic} size={22} color="var(--gold-600)" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14.5, color: 'var(--navy)', lineHeight: 1.2 }}>{t}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--steel)', marginTop: 2 }}>{s}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
window.Recognitions = Recognitions;
