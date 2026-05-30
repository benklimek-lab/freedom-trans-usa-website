/* services.jsx — Services (6 cards) + Why Freedom value props */
function ServiceCard({ icon, title, desc, delay }) {
  const [h, setH] = useState(false);
  return (
    <Reveal delay={delay}>
      <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
        style={{
          background: '#fff', border: '1px solid var(--border)',
          borderTop: '3px solid ' + (h ? 'var(--red)' : 'var(--gold)'),
          borderRadius: 'var(--r-sm)', padding: '34px 30px',
          boxShadow: h ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
          transform: h ? 'translateY(-4px)' : 'none',
          transition: 'box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease), border-color var(--dur) var(--ease)',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14, minHeight: 232, height: '100%',
        }}>
        <div style={{
          width: 54, height: 54, borderRadius: 'var(--r-sm)',
          background: h ? 'var(--navy)' : 'var(--light)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background var(--dur)',
        }}>
          <Icon name={icon} size={26} color={h ? 'var(--gold)' : 'var(--navy)'} />
        </div>
        <h3 className="ft-h3">{title}</h3>
        <p className="ft-body" style={{ fontSize: 15.5 }}>{desc}</p>
        <span style={{
          marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: 7,
          fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14,
          color: 'var(--red)', opacity: h ? 1 : 0.72, transition: 'opacity var(--dur)',
        }}>Learn More <Icon name="arrow-right" size={15} /></span>
      </div>
    </Reveal>
  );
}

function Services() {
  const items = [
    ['package', 'Full Truckload (FTL)', 'Dedicated full-truckload capacity nationwide — your freight moves direct, on its own trailer, with a single point of accountability.'],
    ['layers', 'Less-Than-Truckload (LTL)', 'Cost-efficient LTL for smaller shipments, consolidated and tracked across a vetted national network.'],
    ['snowflake', 'Refrigerated / Reefer', 'Fresh to deep-frozen freight on a late-model reefer fleet with continuous temperature monitoring.'],
    ['truck', 'Flatbed & Open Deck', 'Flatbed, Step Deck, Conestoga, RGN and oversized loads — equipped to handle anything, anytime.'],
    ['zap', 'Expedited', 'Time-critical freight moved with urgency, direct dispatch communication, and live visibility.'],
    ['network', 'Dedicated Fleet', 'Dedicated trucks and drivers committed to your lanes for predictable, repeatable, on-time delivery.'],
    ['unplug', 'Power Only', 'Pre-loaded and drop-trailer freight moved fast with our tractors and qualified drivers.'],
    ['anchor', 'Port Drayage', 'Container drayage that pulls as soon as freight is available — minimizing per diem and demurrage.'],
  ];
  return (
    <Section bg="white" id="solutions">
      <Head eyebrow="How We Ship" title="Every Mode. One Accountable Partner."
        lead="A complete asset-based portfolio so your freight moves on the right equipment, on time, with a single point of accountability." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }} className="ft-grid-3">
        {items.map((it, i) => <ServiceCard key={it[1]} icon={it[0]} title={it[1]} desc={it[2]} delay={(i % 3) * 80} />)}
      </div>
    </Section>
  );
}

/* ---------- Why Freedom — 4 value props ---------- */
function WhyFreedom() {
  const props = [
    ['radar', 'Real-Time Tracking', 'Live shipment visibility from pickup to delivery. You always know exactly where your freight stands.'],
    ['headset', '24/7 Dispatch', 'Direct access to real dispatchers and your account team around the clock — never an answering service.'],
    ['shield-check', 'Industry-Leading Safety', 'A disciplined safety culture, telematics monitoring, and a record built to protect your reputation.'],
    ['map', 'Nationwide Coverage', 'Asset-based capacity plus a vetted carrier network spanning all 48 contiguous states.'],
  ];
  return (
    <Section bg="alt" id="why">
      <Head eyebrow="Why Freedom Trans" title="Built On Certainty, Not Promises."
        lead="Large shippers route to the carrier they can trust with their reputation. Everything we do is engineered to earn that trust, load after load." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }} className="ft-grid-4">
        {props.map(([ic, t, d], i) => (
          <Reveal key={t} delay={i * 70}>
            <div style={{
              background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)',
              padding: '30px 26px', height: '100%', boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 'var(--r-sm)', background: 'var(--navy)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
              }}>
                <Icon name={ic} size={26} color="var(--gold)" />
              </div>
              <div style={{ width: 36, height: 3, background: 'var(--red)', marginBottom: 16 }} />
              <h3 className="ft-h3" style={{ marginBottom: 9 }}>{t}</h3>
              <p className="ft-body" style={{ fontSize: 15 }}>{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
Object.assign(window, { Services, WhyFreedom, ServiceCard });
