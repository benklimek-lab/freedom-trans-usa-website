/* pages/leaf.jsx — generic commodity / mode detail page (reads window.__PAGE) */
const SHIP_ICONS_L = {
  'Food & Beverage': 'utensils', 'Automotive Parts': 'car', 'Manufacturing': 'factory',
  'Pharmaceuticals': 'pill', 'Healthcare': 'heart-pulse', 'Construction Materials': 'hard-hat',
  'Retail & Consumer': 'shopping-bag', 'Electronics': 'cpu',
};
const MODE_ICONS_L = {
  'Full Truckload': 'package', 'Less-Than-Truckload': 'layers', 'Flatbed & Open Deck': 'truck',
  'Refrigerated': 'snowflake', 'Temperature Control': 'thermometer', 'Expedited': 'zap',
  'Power Only': 'unplug', 'Port Drayage': 'anchor',
};
function LeafPage() {
  const P = window.__PAGE;
  const isShip = P.kind === 'ship';
  const parentLabel = isShip ? 'What We Ship' : 'How We Ship';
  const related = isShip ? LINKS.ship : LINKS.mode;
  const relIcons = isShip ? SHIP_ICONS_L : MODE_ICONS_L;
  return (
    <>
      <PageBanner eyebrow={`${isShip ? 'What We Ship' : 'How We Ship'} · ${P.name}`} title={P.title} sub={P.sub} img={P.img}
        crumbs={[['Home', LINKS.home], ['Shippers', LINKS.shippers], [P.name, null]]} />

      <SplitImage reverse eyebrow={parentLabel} title={P.introTitle} body={P.intro} points={P.points}
        img={P.img2 || P.img} ctaLabel="Request A Quote" />

      <FeatureCards eyebrow="Capabilities" title={P.featTitle || 'What You Get With Freedom.'} items={P.features} cols={3} bg="alt" align="center" />

      {P.stats && <StatRow stats={P.stats} />}

      <RelatedGrid eyebrow={parentLabel} title={isShip ? 'More Of What We Ship.' : 'More Of How We Ship.'} entries={related} icons={relIcons} bg={P.stats ? 'alt' : 'white'} />

      <CTABand title={P.ctaTitle || 'Move Your Freight With Confidence.'} sub="Tell us about your lanes. A dedicated dispatcher responds within one business hour." />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <><MegaHeader active="shippers" /><LeafPage /><SiteFooter /><QuoteHost /></>
);
