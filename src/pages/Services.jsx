import AnimatedHero from '../components/AnimatedHero';
import ServiceExplorer from '../components/ServiceExplorer';

export default function Services() {
  return (
    <>
      <AnimatedHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        title="Relocation services for homes, offices, and vehicles"
        description="Toggle personal or business lanes, preview inclusions live, then open a full service page or request a quote."
      />
      <ServiceExplorer />
    </>
  );
}
