import { useParams } from 'react-router';
import { BackLink } from '@/components/common/BackLink';
import { Seo } from '@/components/common/Seo';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { categories } from '@/data/categories';
import { useProductFilters } from '@/hooks/useProductFilters';
import { useProducts } from '@/hooks/useProducts';
import { getProducts } from '@/services/productService';
import type { CategorySlug } from '@/types/product';

// Composants à venir dans ./components : FilterSidebar, SortSelect, ActiveFilters
export function CatalogPage() {
  const { categorie } = useParams<{ categorie?: CategorySlug }>();
  const { filters } = useProductFilters();
  const category = categories.find((c) => c.slug === categorie);
  const { data = [], loading } = useProducts(
    () => getProducts({ ...filters, category: category?.slug }),
    [categorie, JSON.stringify(filters)],
  );

  const title = category?.label ?? 'Boutique';

  return (
    <Container className="py-12">
      <Seo title={title} description={category?.description} />
      <BackLink to={ROUTES.home} label="Accueil" />
      <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight uppercase sm:text-5xl">
        {title}
      </h1>
      {category && <p className="mt-2 text-ink/70">{category.description}</p>}
      <div className="mt-8" />
      {loading ? <p className="text-muted">Chargement…</p> : <ProductGrid products={data} />}
    </Container>
  );
}
