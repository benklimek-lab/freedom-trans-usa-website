/* blocks.jsx — reusable inner-page content blocks */

/* image + text split */
function SplitImage({ eyebrow, title, body, points, img, reverse, ctaLabel, ctaHref, bg = 'white', emblem }) {
  const B = window.__BASE || '';
  const txt = (
    <div>
      {eyebrow && <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>}
      <Reveal delay={70}><h2 className="ft-h2" style={{ marginTop: eyebrow ? 18 : 0, marginBottom: 16 }}>{title}</h2></Reveal>
      {(Array.isArray(body) ? body : [body]).map((p, i) => (
        <Reveal key={i} delay={120 + i * 60}><p className="ft-body-lg" style={{ marginBottom: 16 }}>{p}</p></Reveal>
      ))}
      {points && (
        <Reveal delay={200}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8, marginBottom: 8 }}>
            {points.map(p => (
              <div key={p} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <Icon name="check-circle" size={20} color="var(--red)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span className="ft-body" style={{ fontSize: 15.5, color: 'var(--navy)' }}>{p}</span>
              </div>
            ))}
          </div>
        </Reveal>
      )}
      {ctaLabel && <Reveal delay={260} style={{ marginTop: 26 }}>
        <Button variant="primary" icon="arrow-right" onClick={ctaHref ? () => { window.location.href = B + ctaHref; } : openQuote}>{ctaLabel}</Button>
      </Reveal>}
    </div>
  );
  const pic = emblem ? (
    <Reveal style={{ position: 'relative', borderRadius: 'var(--r-md)', overflow: 'hidden', background: 'var(--white)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)', minHeight: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(28px,4vw,56px)' }}>
      <img src={img} alt="Freedom Trans USA" style={{ width: '100%', maxWidth: 540, height: 'auto', objectFit: 'contain' }} />
    </Reveal>
  ) : (
    <Reveal style={{ position: 'relative', borderRadius: 'var(--r-sm)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', minHeight: 420 }}>
      <img src={img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
    </Reveal>
  );
  return (
    <Section bg={bg}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }} className="ft-grid-2">
        {reverse ? <>{pic}{txt}</> : <>{txt}{pic}</>}
      </div>
    </Section>
  );
}

/* feature card grid */
function FeatureCards({ eyebrow, title, lead, items, cols = 3, bg = 'alt', align = 'left' }) {
  return (
    <Section bg={bg}>
      {(eyebrow || title) && <Head eyebrow={eyebrow} title={title} lead={lead} align={align} max={align === 'center' ? 760 : 680} />}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols},1fr)`, gap: 22 }} className={cols >= 3 ? 'ft-grid-3' : 'ft-grid-2'}>
        {items.map(([ic, t, d], i) => (
          <Reveal key={t} delay={(i % cols) * 80}>
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderTop: '3px solid var(--gold)', borderRadius: 'var(--r-sm)', padding: '30px 28px', height: '100%', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ width: 54, height: 54, borderRadius: 'var(--r-sm)', background: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                <Icon name={ic} size={26} color="var(--gold)" />
              </div>
              <h3 className="ft-h3" style={{ marginBottom: 9 }}>{t}</h3>
              <p className="ft-body" style={{ fontSize: 15 }}>{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* navy stat row */
function StatRow({ stats, eyebrow, title }) {
  return (
    <Section bg="navy">
      {(eyebrow || title) && <Head eyebrow={eyebrow} title={title} invert align="center" />}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${stats.length},1fr)` }} className="ft-grid-4">
        {stats.map(([n, l], i) => (
          <Reveal key={l} delay={i * 70} style={{ padding: '20px 24px', textAlign: 'center', borderLeft: i ? '1px solid rgba(255,255,255,.12)' : 'none' }}>
            <div className="ft-stat" style={{ color: 'var(--gold)' }}>{n}</div>
            <div className="ft-stat-label" style={{ color: 'var(--fg-invert-2)', marginTop: 10 }}>{l}</div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* CTA band (image bg) */
function CTABand({ title, sub, img, primaryLabel = 'Request A Quote', primaryHref, secondaryLabel = 'Speak With Our Team', secondaryHref }) {
  const B = window.__BASE || '';
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0 }}>
        <img src={img || IMG.cta} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,23,41,.95), rgba(8,23,41,.74))' }} />
      </div>
      <div style={{ position: 'relative', maxWidth: 'var(--maxw)', margin: '0 auto', padding: 'clamp(64px,8vw,104px) var(--gutter)' }}>
        <div style={{ maxWidth: 640 }}>
          <Reveal><div style={{ width: 44, height: 3, background: 'var(--gold)', marginBottom: 24 }} /></Reveal>
          <Reveal delay={70}><h2 className="ft-h1" style={{ color: '#fff', marginBottom: 16 }}>{title}</h2></Reveal>
          {sub && <Reveal delay={140}><p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', marginBottom: 30 }}>{sub}</p></Reveal>}
          <Reveal delay={200}>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Button variant="primary" big icon="arrow-right" onClick={primaryHref ? () => { window.location.href = B + primaryHref; } : openQuote}>{primaryLabel}</Button>
              {secondaryLabel && <Button variant="ghost" big onClick={() => { window.location.href = B + (secondaryHref || LINKS.contact); }}>{secondaryLabel}</Button>}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* related links grid (leaf cross-links) */
function RelatedGrid({ eyebrow, title, entries, icons, bg = 'alt' }) {
  const B = window.__BASE || '';
  return (
    <Section bg={bg}>
      <Head eyebrow={eyebrow} title={title} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }} className="ft-grid-4">
        {Object.entries(entries).map(([name, href], i) => (
          <Reveal key={name} delay={(i % 4) * 60}>
            <a href={B + href} style={{ display: 'flex', alignItems: 'center', gap: 13, background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', padding: '20px 20px', textDecoration: 'none', boxShadow: 'var(--shadow-sm)', transition: 'box-shadow var(--dur), transform var(--dur)', height: '100%' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'none'; }}>
              <Icon name={icons[name]} size={22} color="var(--navy)" style={{ flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14.5, color: 'var(--navy)' }}>{name}</span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* simple prose section */
function Prose({ eyebrow, title, paras, bg = 'white', max = 760 }) {
  return (
    <Section bg={bg}>
      <div style={{ maxWidth: max }}>
        {eyebrow && <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>}
        {title && <Reveal delay={70}><h2 className="ft-h2" style={{ marginTop: eyebrow ? 18 : 0, marginBottom: 20 }}>{title}</h2></Reveal>}
        {paras.map((p, i) => <Reveal key={i} delay={120 + i * 50}><p className="ft-body-lg" style={{ marginBottom: 18 }}>{p}</p></Reveal>)}
      </div>
    </Section>
  );
}

/* brand banner — showcases the winged-truck mark; usable on any page */
function BrandBanner({ title = 'All Roads Lead To Freedom.', body = 'From our trucks to our team, we move your freight with American grit and enterprise discipline — one accountable partner, every mile.' }) {
  return (
    <div style={{ position: 'relative', background: 'linear-gradient(180deg, #FFFFFF 0%, #EAF0F8 100%)', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, width: '52%', height: '100%', background: 'repeating-linear-gradient(135deg, rgba(11,31,58,0.04) 0 2px, transparent 2px 22px)', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', maxWidth: 'var(--maxw)', margin: '0 auto', padding: 'var(--section-y) var(--gutter)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 56, alignItems: 'center' }} className="ft-grid-2">
          <Reveal style={{ display: 'flex', justifyContent: 'center' }}>
            <img src={IMG.wing} alt="Freedom Trans USA" style={{ width: '100%', maxWidth: 580, height: 'auto' }} />
          </Reveal>
          <div>
            <Reveal><Eyebrow>Proudly American · Asset-Based</Eyebrow></Reveal>
            <Reveal delay={70}><h2 className="ft-h2" style={{ marginTop: 18, marginBottom: 16 }}>{title}</h2></Reveal>
            <Reveal delay={140}><p className="ft-body-lg" style={{ marginBottom: 26 }}>{body}</p></Reveal>
            <Reveal delay={200}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 30, maxWidth: 240 }}>
                <div style={{ height: 5, background: 'var(--navy)' }} />
                <div style={{ height: 5, background: 'var(--navy)' }} />
                <div style={{ height: 5, background: 'var(--red)' }} />
              </div>
            </Reveal>
            <Reveal delay={260}>
              <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center' }}>
                <Button variant="primary" big icon="arrow-right" onClick={openQuote}>Request A Quote</Button>
                <a href="tel:6782070710" style={{ display: 'flex', alignItems: 'center', gap: 9, color: 'var(--navy)', textDecoration: 'none', fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 22 }}>
                  <Icon name="phone" size={18} color="var(--red)" />678-207-0710
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SplitImage, FeatureCards, StatRow, CTABand, RelatedGrid, Prose, BrandBanner });
