import { Link, useLocation } from 'react-router';
import { Seo } from '@/components/common/Seo';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { tint } from '@/utils/color';
import { formatPrice } from '@/utils/formatPrice';

/** Couleurs du drapeau camerounais, comme le « 237 » du logo */
const DIGITS = [
  { char: '4', color: '#007A5E' },
  { char: '0', color: '#CE1126' },
  { char: '4', color: '#FCD116' },
];

/** Choisit un look de façon stable selon l'adresse demandée (même URL → même look) */
function pickLook(path: string) {
  const hash = [...path].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  return products[hash % products.length];
}

export function NotFoundPage() {
  const { pathname } = useLocation();
  const look = pickLook(pathname);
  const suggestions = products
    .filter((p) => p.id !== look.id) // pas de doublon avec le look mis en avant
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 3);

  return (
    <Container className="py-10 sm:py-14">
      <Seo
        title="Page introuvable"
        description="Cette page n’existe pas ou a été déplacée."
        noIndex
      />

      <div className="grid overflow-hidden rounded-3xl lg:grid-cols-[1.25fr_1fr]">
        {/* ---------- Message ---------- */}
        <section className="flex flex-col justify-center bg-ink px-6 py-12 text-primary-50 sm:px-12 sm:py-16">
          <p className="text-xs font-semibold tracking-[0.3em] text-primary-400 uppercase">
            Erreur 404
          </p>
          <p
            aria-hidden
            className="mt-4 font-display text-[7rem] leading-[0.8] font-black tracking-tight sm:text-[10rem]"
          >
            {DIGITS.map((d, i) => (
              <span key={i} style={{ color: d.color }}>
                {d.char}
              </span>
            ))}
          </p>
          <h1 className="mt-8 font-display text-3xl leading-tight font-extrabold uppercase sm:text-4xl">
            Cette page n’est plus en rayon
          </h1>
          <p className="mt-4 max-w-md text-primary-50/70">
            Le lien est peut-être erroné, ou la page a été déplacée. Pas d’inquiétude : le reste du
            dressing vous attend.
          </p>
          <p className="mt-4 text-sm text-primary-50/50">
            Adresse introuvable :{' '}
            <code className="rounded-md bg-white/10 px-2 py-0.5 text-primary-50/80 [overflow-wrap:anywhere]">
              {pathname}
            </code>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={ROUTES.home}
              className="rounded-full bg-primary-400 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-primary-200"
            >
              Retour à l’accueil
            </Link>
            <Link
              to={ROUTES.catalog}
              className="rounded-full border-2 border-white/25 px-6 py-3 text-sm font-semibold transition-colors hover:border-primary-50"
            >
              Voir la boutique
            </Link>
          </div>

          <nav aria-label="Collections" className="mt-10 border-t border-white/10 pt-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-primary-50/50 uppercase">
              Ou parcourez nos collections
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={ROUTES.category(c.slug)}
                    className="inline-flex min-h-10 items-center hover:text-primary-400"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={ROUTES.contact}
                  className="inline-flex min-h-10 items-center hover:text-primary-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </section>

        {/* ---------- Look mis en avant ---------- */}
        <Link
          to={ROUTES.product(look.slug)}
          className="group relative flex min-h-[420px] flex-col justify-between p-8 sm:p-10"
          style={{
            background: `radial-gradient(120% 110% at 50% 35%, #ffffff 0%, ${tint(look.color, 0.86)} 40%, ${tint(look.color, 0.6)} 100%)`,
          }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-ink/60 uppercase">
            Ce look, lui, est bien en rayon
          </p>
          <img
            src={look.images[0]}
            alt={look.name}
            className="mx-auto my-6 max-h-[360px] w-auto object-contain drop-shadow-[0_14px_16px_rgba(0,0,0,0.15)] transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="flex items-end justify-between gap-4">
            <div>
              <p
                className="font-script text-4xl leading-none font-bold"
                style={{ color: look.color }}
              >
                {look.name}
              </p>
              <p className="mt-2 font-display text-xl font-extrabold tabular-nums">
                {formatPrice(look.price)}
              </p>
            </div>
            <span className="text-sm font-semibold underline-offset-4 group-hover:underline">
              Voir le look →
            </span>
          </div>
        </Link>
      </div>

      {/* ---------- Suggestions ---------- */}
      <section className="mt-16">
        <h2 className="font-display text-2xl font-extrabold tracking-tight uppercase sm:text-3xl">
          Les looks du moment
        </h2>
        <div className="mt-6">
          <ProductGrid products={suggestions} columns="grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>
    </Container>
  );
}
