/* pages/news.jsx */
window.__BASE = '';
const POSTS = [
  ['Insight', IMG.warehouse, 'May 12, 2026', 'How Asset-Based Capacity Protects Your Supply Chain', 'Why owning the fleet — not just brokering it — changes the math on reliability and risk for enterprise shippers.'],
  ['Company', IMG.fleet, 'Apr 28, 2026', 'Freedom Trans Expands Dedicated Fleet Capacity', 'New late-model tractors and reefer units come online to support growing shipper demand across the Southeast.'],
  ['Cold Chain', IMG.reefer, 'Apr 09, 2026', 'Holding Temperature Integrity Through Peak Season', 'Inside the monitoring and process discipline behind a zero-rejected-load summer.'],
  ['Technology', IMG.highway, 'Mar 22, 2026', 'EDI & API: Connecting Freedom To Your TMS', 'How direct integration removes phone tag and manual status updates from your day.'],
  ['Safety', IMG.driver, 'Mar 05, 2026', 'Building A Safety Culture Drivers Actually Trust', 'Telematics and coaching that protect drivers instead of just policing them.'],
  ['Community', IMG.dryvan, 'Feb 18, 2026', 'Freedom Gives: Moving Relief When It Matters', 'Donating capacity to get critical supplies where they need to go, at no cost.'],
];
function NewsCard({ post, delay }) {
  const [cat, img, date, title, excerpt] = post;
  return (
    <Reveal delay={delay}>
      <a href="#" className="ft-news-card" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', height: '100%', transition: 'box-shadow var(--dur), transform var(--dur)' }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'none'; }}>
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
  );
}
function NewsPage() {
  const [feat, ...rest] = POSTS;
  return (
    <>
      <PageBanner eyebrow="News & Insights" title="From The Dispatch Desk."
        sub="Perspective on capacity, cold-chain, technology, and what it takes to keep freight moving on time."
        img={IMG.warehouse} crumbs={[['Home', LINKS.home], ['News', null]]} />

      <Section bg="white">
        <Reveal>
          <a href="#" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 0, textDecoration: 'none', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', marginBottom: 40 }} className="ft-grid-2">
            <div style={{ position: 'relative', minHeight: 320, overflow: 'hidden' }}>
              <img src={feat[1]} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '40px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'var(--navy)' }}>
              <span style={{ alignSelf: 'flex-start', background: 'var(--red)', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', padding: '6px 12px', borderRadius: 'var(--r-xs)', marginBottom: 16 }}>Featured · {feat[0]}</span>
              <span className="ft-stat-label" style={{ color: 'var(--fg-invert-2)', marginBottom: 10 }}>{feat[2]}</span>
              <h2 className="ft-h2" style={{ color: '#fff', marginBottom: 14 }}>{feat[3]}</h2>
              <p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', marginBottom: 22 }}>{feat[4]}</p>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: 'var(--gold)' }}>Read Article <Icon name="arrow-right" size={16} /></span>
            </div>
          </a>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }} className="ft-grid-3">
          {rest.map((p, i) => <NewsCard key={p[3]} post={p} delay={(i % 3) * 80} />)}
        </div>
      </Section>

      <CTABand title="Move Your Freight With Confidence." />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="news" /><NewsPage /><SiteFooter /><QuoteHost /></>
);
