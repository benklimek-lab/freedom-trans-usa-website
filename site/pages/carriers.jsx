/* pages/carriers.jsx */
window.__BASE = '';
function CarriersPage() {
  return (
    <>
      <PageBanner eyebrow="For Carriers" title="Partner With Freedom."
        sub="Join a vetted network with consistent freight, fast settlements, and a dispatch team that respects your time."
        img={IMG.flatbed} crumbs={[['Home', LINKS.home], ['Carriers', null]]} />

      <SplitImage eyebrow="Why Haul For Freedom" reverse
        title="Steady Freight. Fair Rates. Real Support."
        body={['We treat our carrier partners the way we treat our own drivers — with respect, clear communication, and freight that keeps you moving. No games, no chargebacks out of nowhere, no runaround.']}
        points={['Consistent, quality freight in your lanes', 'Quick-pay and factoring options', 'Dedicated carrier reps, not a call center']}
        img={IMG.highway} ctaLabel="Become A Carrier" ctaHref={LINKS.contact} />

      <FeatureCards eyebrow="Carrier Setup" title="On The Road In Three Steps." align="center"
        items={[
          ['file-text', '1 · Apply', 'Complete our simple digital carrier packet — authority, insurance, and W-9.'],
          ['badge-check', '2 · Get Approved', 'Our team verifies your credentials and gets you set up, usually same day.'],
          ['truck', '3 · Start Hauling', 'Access available freight and get dispatched on lanes that fit your operation.'],
        ]} cols={3} bg="alt" />

      <StatRow stats={[['Quick-Pay', 'Settlement Options'], ['24/7', 'Carrier Support'], ['48', 'States Of Freight'], ['100%', 'No-Hassle Setup']]} />

      <BrandBanner bg="white" title="Built To Keep You Loaded." body="Join a carrier network that treats partners with respect — steady freight, fast pay, and a dispatch team that answers the phone." />

      <CTABand title="Let's Keep You Loaded."
        sub="Set up with Freedom Trans and get access to consistent, quality freight nationwide."
        img={IMG.fleet} primaryLabel="Request A Quote" secondaryLabel="Carrier Setup" />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="carriers" /><CarriersPage /><SiteFooter /><QuoteHost /></>
);
