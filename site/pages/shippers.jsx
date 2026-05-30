/* pages/shippers.jsx */
window.__BASE = '';
const SHIP_ICONS_P = {
  'Food & Beverage': 'utensils', 'Automotive Parts': 'car', 'Manufacturing': 'factory',
  'Pharmaceuticals': 'pill', 'Healthcare': 'heart-pulse', 'Construction Materials': 'hard-hat',
  'Retail & Consumer': 'shopping-bag', 'Electronics': 'cpu',
};
const MODE_ICONS_P = {
  'Full Truckload': 'package', 'Less-Than-Truckload': 'layers', 'Flatbed & Open Deck': 'truck',
  'Refrigerated': 'snowflake', 'Temperature Control': 'thermometer', 'Expedited': 'zap',
  'Power Only': 'unplug', 'Port Drayage': 'anchor',
};
function ShippersPage() {
  return (
    <>
      <PageBanner eyebrow="For Shippers" title="Capacity You Can Count On."
        sub="Asset-based capacity, real-time visibility, and a single accountable partner for freight that cannot be late."
        img={IMG.dryvan} crumbs={[['Home', LINKS.home], ['Shippers', null]]} />

      <SplitImage eyebrow="Ship With Confidence" reverse
        title="One Partner. Every Mode. Total Accountability."
        body={['Whether you move a single truckload or run a national network of lanes, Freedom Trans gives you the equipment, the people, and the visibility to keep your supply chain moving — without surprises.']}
        points={['Instant quotes and dedicated lanes', 'Live tracking from pickup to proof-of-delivery', 'One point of contact, available 24/7']}
        img={IMG.warehouse} ctaLabel="Request A Quote" />

      <RelatedGrid eyebrow="How We Ship" title="Every Mode Your Freight Needs."
        entries={LINKS.mode} icons={MODE_ICONS_P} bg="alt" />

      <RelatedGrid eyebrow="What We Ship" title="Specialized For Your Industry."
        entries={LINKS.ship} icons={SHIP_ICONS_P} bg="white" />

      <StatRow eyebrow="Performance" title="Numbers That Protect Your Promise."
        stats={[['99.4%', 'On-Time Delivery'], ['0', 'Rejected Reefer Loads'], ['<1 hr', 'Quote Response'], ['24/7', 'Dispatch Access']]} />

      <BrandBanner />

      <CTABand title="Move Your Freight With Confidence."
        sub="Tell us about your lanes. A dedicated dispatcher responds within one business hour." />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="shippers" /><ShippersPage /><SiteFooter /><QuoteHost /></>
);
