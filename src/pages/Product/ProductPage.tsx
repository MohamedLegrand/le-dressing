import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Seo } from '@/components/common/Seo';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { PriceTag } from '@/components/product/PriceTag';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { categories } from '@/data/categories';
import { useProducts } from '@/hooks/useProducts';
import { NotFoundPage } from '@/pages/NotFound/NotFoundPage';
import { getProductBySlug, getRelatedProducts } from '@/services/productService';
import type { Product } from '@/types/product';
import { tint } from '@/utils/color';
import { buildWhatsAppLink, productOrderMessage } from '@/utils/whatsapp';

function ProductDetails({ product }: { product: Product }) {
  const [size, setSize] = useState<string | undefined>();
  const category = categories.find((c) => c.slug === product.category);
  const { data: related = [] } = useProducts(() => getRelatedProducts(product, 4), [product.id]);

  return (
    <Container className="py-10 sm:py-14">
      <Seo title={product.name} description={product.description} image={product.images[0]} />
      <Breadcrumb
        items={[
          { label: 'Boutique', to: ROUTES.catalog },
          ...(category ? [{ label: category.label, to: ROUTES.category(category.slug) }] : []),
          { label: product.name },
        ]}
      />

      <div className="grid gap-8 md:grid-cols-2 lg:gap-14">
        {/* Visuel : article entier sur fond teinté */}
        <div
          className="flex aspect-[4/5] items-center justify-center rounded-3xl p-8"
          style={{
            background: `radial-gradient(110% 90% at 50% 35%, #ffffff 0%, ${tint(product.color, 0.8)} 100%)`,
          }}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className="max-h-full max-w-full object-contain drop-shadow-[0_14px_16px_rgba(0,0,0,0.15)]"
          />
        </div>

        {/* Infos */}
        <div className="flex flex-col">
          <p className="text-xs font-semibold tracking-[0.25em] text-muted uppercase">
            {category?.label} · Look complet
          </p>
          <h1
            className="mt-2 font-script text-5xl leading-tight font-bold sm:text-6xl"
            style={{ color: product.color }}
          >
            {product.name}
          </h1>
          <PriceTag
            price={product.price}
            className="mt-4 text-3xl sm:text-4xl"
          />
          <p className="mt-5 text-ink/75">{product.description}</p>

          <div className="mt-6">
            <p className="text-sm font-semibold">Ce look comprend</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {product.pieces.map((piece) => (
                <li
                  key={piece}
                  className="rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-sm"
                >
                  {piece}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold">
              Taille {size ? <span className="font-normal text-muted">: {size}</span> : null}
            </p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Choisir une taille">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s === size ? undefined : s)}
                  aria-pressed={s === size}
                  className={`min-w-12 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    s === size ? 'bg-ink text-primary-50' : 'border border-ink/20 hover:bg-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppLink(productOrderMessage(product.name, size))}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-primary-50 transition-colors hover:bg-ink/85"
            >
              Commander sur WhatsApp
            </a>
            <Link
              to={ROUTES.contact}
              className="rounded-full border-2 border-ink px-7 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-primary-50"
            >
              Essayer en boutique
            </Link>
          </div>
          <p className="mt-4 text-xs text-muted">
            {product.inStock ? 'Disponible en boutique.' : 'Bientôt de retour en boutique.'}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 font-display text-2xl font-extrabold tracking-tight uppercase sm:text-3xl">
            Dans la même collection
          </h2>
          <ProductGrid products={related} />
        </section>
      )}
    </Container>
  );
}

export function ProductPage() {
  const { slug = '' } = useParams();
  const { data: product, loading } = useProducts(() => getProductBySlug(slug), [slug]);

  if (loading) return <p className="py-20 text-center text-muted">Chargement…</p>;
  if (!product) return <NotFoundPage />;
  // key : réinitialise la taille choisie quand on passe d'un article à l'autre
  return <ProductDetails key={product.id} product={product} />;
}
