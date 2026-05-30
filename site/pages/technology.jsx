/* pages/technology.jsx */
window.__BASE = '';
function TechnologyPage() {
  return (
    <>
      <PageBanner eyebrow="Technology" title="Visibility, Built In."
        sub="Enterprise shippers expect to see their freight in real time. Our technology stack delivers live visibility, clean data, and direct integration."
        img={IMG.warehouse} crumbs={[['Home', LINKS.home], ['Technology', null]]} />

      <FeatureCards eyebrow="The Stack" title="Tools That Eliminate Surprises." align="center"
        items={[
          ['radar', 'Live Tracking & ETAs', 'GPS and telematics on every load — accurate ETAs and instant status, day or night.'],
          ['server', 'McLeod TMS', 'Enterprise transportation management for clean documentation and audit-ready records.'],
          ['plug', 'EDI / API Integration', 'Connect directly to your systems for automated tendering, status, and invoicing.'],
          ['bell', 'Exception Alerts', 'Automated alerts on delays, temperature, and milestones — problems solved before they grow.'],
          ['thermometer', 'Cold-Chain Monitoring', 'Continuous reefer temperature logging with documented integrity on every load.'],
          ['file-check', 'Digital Documents', 'Instant electronic PODs, BOLs, and invoices — no chasing paperwork.'],
        ]} cols={3} bg="alt" />

      <SplitImage eyebrow="Integration" reverse
        title="Plug Freedom Into Your Supply Chain."
        body={['Our EDI and API connections let your TMS or ERP tender loads, receive real-time status, and reconcile invoices automatically — so your team spends less time on the phone and more time shipping.']}
        points={['EDI 204 / 214 / 210 supported', 'REST API for rates, tendering, and tracking', 'Custom reporting and KPI dashboards']}
        img={IMG.fleet} ctaLabel="Talk To Our Team" ctaHref={LINKS.contact} />

      <StatRow stats={[['Real-Time', 'Shipment Visibility'], ['24/7', 'System Uptime'], ['100%', 'Documented Loads'], ['<1 hr', 'Quote Turnaround']]} />

      <BrandBanner bg="white" />

      <CTABand title="See Every Mile." sub="Experience enterprise-grade visibility on your next shipment." />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="technology" /><TechnologyPage /><SiteFooter /><QuoteHost /></>
);
