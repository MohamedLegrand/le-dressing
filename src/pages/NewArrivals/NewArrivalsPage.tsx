import { Seo } from '@/components/common/Seo';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Container } from '@/components/ui/Container';
import { useProducts } from '@/hooks/useProducts';
import { getNewArrivals } from '@/services/productService';

export function NewArrivalsPage() {
  const { data = [] } = useProducts(() => getNewArrivals(24));
  return (
    <Container className="py-12">
      <Seo title="Nouveautés" description="Les derniers arrivages de la boutique." />
      <h1 className="mb-8 text-3xl font-bold">Nouveautés</h1>
      <ProductGrid products={data} />
    </Container>
  );
}
