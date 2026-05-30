/* proof-carrier.jsx — Testimonials + Carrier/Driver recruitment callout */
function Testimonials() {
  const stories = [
    {
      quote: 'Freedom Trans became the carrier we route first. On-time, communicative, and accountable on every load — exactly what our retail DCs require.',
      name: 'VP of Logistics', org: 'National Retail Distributor', metric: '99.4%', metricLabel: 'On-Time Delivery',
    },
    {
      quote: 'Their reefer program held temperature integrity across a brutal summer lane. We have not had a single rejected load since moving freight to them.',
      name: 'Supply Chain Director', org: 'Food & Beverage Manufacturer', metric: '0', metricLabel: 'Rejected Loads',
    },
    {
      quote: 'When capacity got tight, dedicated assets meant our production line never stopped. That is the difference between a broker and a partner.',
      name: 'Plant Operations Manager', org: 'Industrial Manufacturer', metric: '24/7', metricLabel: 'Dispatch Access',
    },
  ];
  return (
    <Section bg="white" id="testimonials">
      <Head eyebrow="Customer Success" title="Trusted By Shippers Who Can't Afford Delays." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }} className="ft-grid-3">
        {stories.map((s, i) => (
          <Reveal key={i} delay={i * 90}>
            <div style={{
              background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)',
              padding: '32px 28px', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-sm)', height: '100%',
            }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'baseline', marginBottom: 18, paddingBottom: 18, borderBottom: '1px solid var(--border)' }}>
                <span className="ft-stat" style={{ fontSize: 40 }}>{s.metric}</span>
                <span className="ft-stat-label">{s.metricLabel}</span>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.6, color: 'var(--navy)', margin: '0 0 24px', flex: 1 }}>
                “{s.quote}”
              </p>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--navy)' }}>{s.name}</div>
                <div className="ft-small">{s.org}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function CarrierCallout() {
  const perks = ['Consistent miles & home time', 'Late-model assigned equipment', 'Weekly pay & full benefits', '24/7 driver support'];
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--navy-900)' }} id="careers">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'stretch' }} className="ft-grid-2 ft-carrier">
        <div style={{ position: 'relative', minHeight: 420, overflow: 'hidden' }} className="ft-carrier-img">
          <img src={IMG.driver} alt="Freedom Trans driver" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,23,41,.25), rgba(8,23,41,.85))' }} />
        </div>
        <div style={{ padding: 'clamp(56px,7vw,96px) var(--gutter)', display: 'flex', alignItems: 'center' }}>
          <div style={{ maxWidth: 560 }}>
            <Reveal><Eyebrow invert>Careers · Drivers</Eyebrow></Reveal>
            <Reveal delay={70}>
              <h2 className="ft-h1" style={{ color: '#fff', marginTop: 18, marginBottom: 18 }}>Drive For Freedom Trans USA.</h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="ft-body-lg" style={{ color: 'var(--fg-invert-2)', marginBottom: 28 }}>
                Join a carrier that invests in its drivers. Newer trucks, real
                respect, and a dispatch team that has your back on every mile.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 24px', marginBottom: 34 }} className="ft-perks">
                {perks.map(p => (
                  <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Icon name="check-circle" size={20} color="var(--gold)" />
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(255,255,255,.9)' }}>{p}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={260}>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Button variant="primary" big icon="arrow-right" onClick={() => { window.location.href = (window.__BASE || '') + LINKS.driverApp; }}>Apply To Drive</Button>
                <Button variant="ghost" big onClick={() => { window.location.href = (window.__BASE || '') + LINKS.drivers; }}>View Open Roles</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { Testimonials, CarrierCallout });
