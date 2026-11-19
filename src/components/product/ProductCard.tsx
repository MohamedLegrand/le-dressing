import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';
import { categories } from '@/data/categories';
import type { Product } from '@/types/product';
import { tint } from '@/utils/color';
import { PriceTag } from './PriceTag';

/** Même dégradé que la bannière d'accueil, teinté par la couleur du vêtement */
const cardGradient = (color: string) =>
  `radial-gradient(120% 110% at 50% 28%, #ffffff 0%, ${tint(color, 0.86)} 35%, ${tint(color, 0.6)} 100%)`;

export function ProductCard({ product }: { product: Product }) {
  const category = categories.find((c) => c.slug === product.category)?.label;

  return (
    <Link
      to={ROUTES.product(product.slug)}
      className="group flex flex-col overflow-hidden rounded-2xl ring-1 ring-ink/5 transition-shadow hover:shadow-[0_20px_40px_-20px_rgba(43,42,38,0.35)]"
      style={{ background: cardGradient(product.color) }}
    >
      {/* Visuel : article détouré en entier, directement sur le fond de la carte */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 size-full object-contain p-5 drop-shadow-[0_10px_12px_rgba(0,0,0,0.15)] transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      {/* Infos */}
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-5">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-ink/60 uppercase">
          {category}
          <span className="hidden sm:inline"> · Look complet</span>
        </p>
        <h3
          className="font-script text-xl leading-tight font-bold sm:text-3xl"
          style={{ color: product.color }}
        >
          {product.name}
        </h3>
        <p className="line-clamp-1 text-xs text-ink/70 sm:text-sm">{product.pieces.join(' · ')}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <PriceTag
            price={product.price}
            className="text-base sm:text-lg"
          />
          <span className="hidden shrink-0 text-xs font-semibold text-ink/70 sm:inline underline-offset-4 group-hover:underline">
            Voir le look
          </span>
        </div>
      </div>
    </Link>
  );
}
