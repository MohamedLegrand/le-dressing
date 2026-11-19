import { Seo } from '@/components/common/Seo';
import { FeaturedLooks } from './sections/FeaturedLooks';
import { HeroShowcase } from './sections/HeroShowcase';

export function HomePage() {
  return (
    <>
      <Seo title="Accueil" />
      <HeroShowcase />
      <FeaturedLooks />
    </>
  );
}
