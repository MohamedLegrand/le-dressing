import { Seo } from '@/components/common/Seo';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Container } from '@/components/ui/Container';
import { useProducts } from '@/hooks/useProducts';
import { getPromotions } from '@/services/productService';

export function PromotionsPage() {
  const { data = [] } = useProducts(getPromotions);
  return (
    <Container className="py-12">
      <Seo title="Promotions" description="Nos articles en promotion." />
      <h1 className="mb-8 text-3xl font-bold">Promotions</h1>
      <ProductGrid products={data} />
    </Container>
  );
}
