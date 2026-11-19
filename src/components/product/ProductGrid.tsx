import type { Product } from '@/types/product';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  /** Colonnes de la grille (classes Tailwind) */
  columns?: string;
}

export function ProductGrid({
  products,
  columns = 'grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <p className="py-12 text-center text-muted">Aucun article ne correspond à votre recherche.</p>
    );
  }
  return (
    <div className={`grid gap-3 sm:gap-5 ${columns}`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
