/* pages/history.jsx */
window.__BASE = '';
function Timeline({ items }) {
  return (
    <Section bg="white">
      <Head eyebrow="Our History" title="Miles Behind Us. Momentum Ahead." />
      <div style={{ position: 'relative', maxWidth: 820 }}>
        <div style={{ position: 'absolute', left: 19, top: 8, bottom: 8, width: 2, background: 'var(--line)' }} />
        {items.map(([year, title, body], i) => (
          <Reveal key={year} delay={i * 80}>
            <div style={{ position: 'relative', paddingLeft: 64, paddingBottom: i === items.length - 1 ? 0 : 44 }}>
              <div style={{ position: 'absolute', left: 8, top: 2, width: 24, height: 24, borderRadius: '50%', background: 'var(--red)', border: '4px solid var(--white)', boxShadow: '0 0 0 2px var(--red)' }} />
              <div style={{ fontFamily: 'var(--font-stat)', fontWeight: 700, fontSize: 30, color: 'var(--navy)', lineHeight: 1 }}>{year}</div>
              <h3 className="ft-h3" style={{ margin: '8px 0 8px' }}>{title}</h3>
              <p className="ft-body" style={{ fontSize: 15.5, maxWidth: 620 }}>{body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
function HistoryPage() {
  return (
    <>
      <PageBanner eyebrow="About Us · History" title="Built Load By Load."
        sub="From a single lane to a national asset-based carrier — the story of Freedom Trans USA is one of steady, disciplined growth."
        img={IMG.highway} crumbs={[['Home', LINKS.home], ['About Us', LINKS.about], ['History', null]]} />
      <Timeline items={[
        ['2009', 'The First Lane', 'Freedom Trans USA opens its doors in Gainesville, Georgia with a handful of trucks and a simple promise: on time, every time.'],
        ['2014', 'Going Asset-Based', 'We invest in our own fleet and maintenance program — taking control of capacity, condition, and reliability.'],
        ['2018', 'Refrigerated Division', 'A late-model reefer fleet and continuous temperature monitoring open the door to food and cold-chain shippers.'],
        ['2021', 'Texas Terminal', 'A second operating terminal expands our reach across the southern corridor and into Mexico cross-border freight.'],
        ['2024', 'Technology-Driven', 'Live tracking, McLeod TMS, and EDI/API integration give shippers enterprise-grade visibility.'],
        ['2026', 'A National Carrier', 'Today, Freedom Trans serves 48 states with asset-based capacity and a vetted carrier network — and we are just getting started.'],
      ]} />
      <StatRow stats={[['2009', 'Founded'], ['2', 'Operating Terminals'], ['48', 'States Served'], ['250M+', 'Miles Driven']]} />
      <CTABand title="The Next Mile Starts With You." sub="Join the shippers and drivers who move with Freedom Trans." img={IMG.fleet} />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="about" /><HistoryPage /><SiteFooter /><QuoteHost /></>
);
