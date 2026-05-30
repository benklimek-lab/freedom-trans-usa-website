/* extras.jsx — Shippers/Carriers dual-path, Technology, News/Insights */

function ShipperCarrier({ onQuote }) {
  const cards = [
  {
    tag: 'For Shippers', title: 'Ship With Us', icon: 'package',
    body: 'Asset-based capacity, real-time visibility, and a single accountable partner for freight that cannot be late.',
    points: ['Instant quotes & dedicated lanes', 'Live tracking from pickup to POD', 'One point of contact, 24/7'],
    cta: 'Request A Quote', img: IMG.dryvan, primary: true
  },
  {
    tag: 'For Carriers', title: 'Partner With Us', icon: 'truck',
    body: 'Join a vetted network with consistent freight, fast settlements, and a dispatch team that respects your time.',
    points: ['Steady, quality freight', 'Quick-pay & factoring options', 'Simple digital carrier setup'],
    cta: 'Become A Carrier', img: IMG.flatbed, primary: false
  }];

  return (
    <Section bg="alt" id="connect">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }} className="ft-grid-2">
        {cards.map((c, i) =>
        <Reveal key={c.title} delay={i * 100}>
            <div className="ft-dual" style={{
            position: 'relative', overflow: 'hidden', borderRadius: 'var(--r-sm)',
            minHeight: 360, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
            padding: 38, boxShadow: 'var(--shadow-md)', height: '100%'
          }}>
              <img src={c.img} alt="" className="ft-dual-img" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 700ms var(--ease)' }} />
              <div style={{ position: 'absolute', inset: 0, background: c.primary ?
              'linear-gradient(180deg, rgba(8,23,41,.55) 0%, rgba(8,23,41,.92) 100%)' :
              'linear-gradient(180deg, rgba(8,23,41,.45) 0%, rgba(8,23,41,.9) 100%)' }} />
              <div style={{ position: 'relative' }}>
                <div className="ft-eyebrow" style={{ marginBottom: 14, color: "rgb(255, 255, 255)" }}>{c.tag}</div>
                <h3 className="ft-h1" style={{ color: '#fff', fontSize: 'clamp(28px,3vw,38px)', marginBottom: 12 }}>{c.title}</h3>
                <p className="ft-body" style={{ color: 'rgba(255,255,255,.84)', fontSize: 15.5, marginBottom: 20, maxWidth: 440 }}>{c.body}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 26 }}>
                  {c.points.map((p) =>
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Icon name="check-circle" size={18} color="var(--gold)" />
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: 14.5, color: 'rgba(255,255,255,.9)' }}>{p}</span>
                    </div>
                )}
                </div>
                <Button variant={c.primary ? 'primary' : 'ghost'} big icon="arrow-right" onClick={c.primary ? onQuote : undefined}>{c.cta}</Button>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </Section>);

}

function Technology() {
  const feats = [
  ['radar', 'Live Tracking & ETAs', 'GPS and telematics on every load — accurate ETAs and instant status, day or night.'],
  ['server', 'McLeod TMS', 'Enterprise transportation management for clean documentation and audit-ready records.'],
  ['plug', 'EDI / API Integration', 'Connect directly to your systems for automated tendering, status, and invoicing.'],
  ['bell', 'Exception Alerts', 'Automated alerts on delays, temperature, and milestones — problems solved before they grow.']];

  return (
    <Section bg="alt" id="technology">
      <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 56, alignItems: 'center' }} className="ft-grid-2">
        <div>
          <Reveal><Eyebrow>Technology</Eyebrow></Reveal>
          <Reveal delay={70}><h2 className="ft-h2" style={{ marginTop: 18, marginBottom: 16 }}>Visibility, Built In.</h2></Reveal>
          <Reveal delay={140}>
            <p className="ft-body-lg" style={{ marginBottom: 30 }}>
              Enterprise shippers expect to see their freight in real time. Our technology
              stack gives you live visibility, clean data, and direct integration — so
              there are no surprises and no blind spots.
            </p>
          </Reveal>
          <Reveal delay={200}><Button variant="secondary" icon="arrow-right">Explore Our Technology</Button></Reveal>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {feats.map(([ic, t, d], i) =>
          <Reveal key={t} delay={i * 80}>
              <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', padding: '26px 24px', height: '100%', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: 50, height: 50, borderRadius: 'var(--r-sm)', background: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                  <Icon name={ic} size={24} color="var(--gold)" />
                </div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16.5, color: 'var(--navy)', margin: '0 0 8px' }}>{t}</h4>
                <p className="ft-body" style={{ fontSize: 14.5, margin: 0 }}>{d}</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </Section>);

}

function News() {
  const posts = [
  ['Insight', IMG.warehouse, 'May 12, 2026', 'How Asset-Based Capacity Protects Your Supply Chain', 'Why owning the fleet — not just brokering it — changes the math on reliability and risk.'],
  ['Company', IMG.fleet, 'Apr 28, 2026', 'Freedom Trans Expands Dedicated Fleet Capacity', 'New late-model tractors and reefer units come online to support growing shipper demand.'],
  ['Cold Chain', IMG.reefer, 'Apr 09, 2026', 'Holding Temperature Integrity Through Peak Season', 'Inside the monitoring and process discipline behind a zero-rejected-load summer.']];

  return (
    <Section bg="white" id="news">
      <Head eyebrow="News & Insights" title="From The Dispatch Desk."
      lead="Perspective on capacity, cold-chain, technology, and what it takes to keep freight moving on time." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }} className="ft-grid-3">
        {posts.map(([cat, img, date, title, excerpt], i) =>
        <Reveal key={title} delay={i % 3 * 80}>
            <a href="#" className="ft-news-card" style={{
            display: 'flex', flexDirection: 'column', textDecoration: 'none',
            background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)',
            overflow: 'hidden', boxShadow: 'var(--shadow-sm)', height: '100%',
            transition: 'box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease)'
          }}
          onMouseEnter={(e) => {e.currentTarget.style.boxShadow = 'var(--shadow-lg)';e.currentTarget.style.transform = 'translateY(-4px)';}}
          onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'var(--shadow-sm)';e.currentTarget.style.transform = 'none';}}>
              <div style={{ position: 'relative', height: 190, overflow: 'hidden' }}>
                <img src={img} alt="" className="ft-news-img" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 600ms var(--ease)' }} />
                <span style={{ position: 'absolute', top: 14, left: 14, background: 'var(--red)', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', padding: '6px 12px', borderRadius: 'var(--r-xs)' }}>{cat}</span>
              </div>
              <div style={{ padding: '24px 26px 28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span className="ft-stat-label" style={{ marginBottom: 10 }}>{date}</span>
                <h3 className="ft-h3" style={{ marginBottom: 10, lineHeight: 1.3 }}>{title}</h3>
                <p className="ft-body" style={{ fontSize: 14.5, marginBottom: 18, flex: 1 }}>{excerpt}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--red)' }}>Read More <Icon name="arrow-right" size={15} /></span>
              </div>
            </a>
          </Reveal>
        )}
      </div>
    </Section>);

}
Object.assign(window, { ShipperCarrier, Technology, News });