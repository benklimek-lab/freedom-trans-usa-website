/* pages/careers.jsx */
window.__BASE = '';
function OpenRoles({ roles }) {
  return (
    <Section bg="white">
      <Head eyebrow="Open Positions" title="Find Your Career Here." />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {roles.map(([title, dept, loc, type], i) => (
          <Reveal key={title} delay={i * 60}>
            <a href={LINKS.contact} style={{
              display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
              background: '#fff', border: '1px solid var(--border)', borderLeft: '3px solid var(--red)',
              borderRadius: 'var(--r-sm)', padding: '22px 26px', textDecoration: 'none',
              boxShadow: 'var(--shadow-sm)', transition: 'box-shadow var(--dur), transform var(--dur)',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'none'; }}>
              <div style={{ flex: 1, minWidth: 220 }}>
                <h3 className="ft-h3" style={{ marginBottom: 4 }}>{title}</h3>
                <span className="ft-small">{dept}</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--slate)', display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="map-pin" size={15} color="var(--steel)" />{loc}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--navy)', background: 'var(--light-200)', padding: '7px 12px', borderRadius: 'var(--r-pill)' }}>{type}</span>
              <Icon name="arrow-right" size={18} color="var(--red)" />
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
function CareersPage() {
  return (
    <>
      <PageBanner eyebrow="Careers" title="More Than Just Another Logistics Company."
        sub="Family-owned, team-focused, and growing. If you want your work to matter and your team to have your back, you'll fit right in."
        img={IMG.warehouse} crumbs={[['Home', LINKS.home], ['Careers', null]]} />

      <FeatureCards eyebrow="Why Freedom" title="Family Owned. Team Focused." align="center"
        items={[
          ['heart-handshake', 'A Real Team', 'Flat, accessible leadership and coworkers who actually have your back.'],
          ['trending-up', 'Room To Grow', 'We promote from within and invest in people who want to build a career.'],
          ['shield', 'Stability', 'Asset-based and growing — a company built for the long haul.'],
          ['gift', 'Full Benefits', 'Competitive pay, health coverage, paid time off, and 401(k).'],
        ]} cols={4} bg="alt" />

      <OpenRoles roles={[
        ['Freight Broker', 'Brokerage', 'Gainesville, GA', 'Full-Time'],
        ['Carrier Sales Representative', 'Brokerage', 'Gainesville, GA', 'Full-Time'],
        ['Logistics Account Manager', 'Operations', 'Gainesville, GA', 'Full-Time'],
        ['Dispatch Coordinator', 'Operations', 'Texas Terminal', 'Full-Time'],
        ['Diesel Technician', 'Fleet Maintenance', 'Gainesville, GA', 'Full-Time'],
        ['CDL-A Company Driver', 'Drivers', 'Regional / OTR', 'Full-Time'],
      ]} />

      <CTABand title="Build Your Career At Freedom Trans."
        sub="Drivers, dispatchers, brokers, and technicians — we're hiring people who care."
        img={IMG.driver} primaryLabel="Apply Now" primaryHref={LINKS.driverApp} secondaryLabel="Drive For Us" secondaryHref={LINKS.drivers} />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="careers" /><CareersPage /><SiteFooter /><QuoteHost /></>
);
