import { useState } from 'react';
import { Link } from 'react-router';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { useProducts } from '@/hooks/useProducts';
import { getProducts } from '@/services/productService';
import type { CategorySlug } from '@/types/product';

const FILTERS: { value: CategorySlug | 'tous'; label: string }[] = [
  { value: 'tous', label: 'Tous' },
  { value: 'femme', label: 'Femme' },
  { value: 'homme', label: 'Homme' },
  { value: 'enfant', label: 'Enfant' },
];

/** Section « Les looks du moment » : les articles de la bannière, en cartes avec prix */
export function FeaturedLooks() {
  const [filter, setFilter] = useState<CategorySlug | 'tous'>('tous');
  const { data = [] } = useProducts(
    () => getProducts({ category: filter === 'tous' ? undefined : filter }),
    [filter],
  );

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">
              La sélection
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight uppercase sm:text-5xl">
              Les looks du moment
            </h2>
            <p className="mt-3 max-w-lg text-ink/70">
              Des tenues complètes, prêtes à porter. Disponibles en boutique ou à commander sur
              WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer les looks">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                aria-pressed={filter === f.value}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  filter === f.value
                    ? 'bg-ink text-primary-50'
                    : 'border border-ink/20 hover:bg-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <ProductGrid products={data} columns="grid-cols-2 lg:grid-cols-3" />
        </div>

        <div className="mt-10 text-center">
          <Link
            to={ROUTES.catalog}
            className="inline-block rounded-full border-2 border-ink px-7 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-primary-50"
          >
            Voir toute la boutique
          </Link>
        </div>
      </Container>
    </section>
  );
}
