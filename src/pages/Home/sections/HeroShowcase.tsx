import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import { Link } from 'react-router';
import { heroSlides } from '@/data/heroSlides';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { HeroSlide } from '@/types/hero';
import { PriceTag } from '@/components/product/PriceTag';
import { ROUTES } from '@/constants/routes';
import { products } from '@/data/products';
import { tint } from '@/utils/color';
import { formatPrice } from '@/utils/formatPrice';
import { buildWhatsAppLink } from '@/utils/whatsapp';

const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
/** Durée d'affichage de chaque look avant de passer au suivant */
const LOOK_MS = 5500;

/** Seules les collections qui ont des images apparaissent dans la bannière */
const slides = heroSlides.filter((s) => s.looks.length > 0);

type Direction = 1 | -1;

interface CollectionChange {
  fromIndex: number;
  fromLook: number;
  direction: Direction;
  key: number;
}

interface LookFlip {
  fromLook: number;
  direction: Direction;
  key: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Fond de la bannière, teinté par la couleur du vêtement affiché */
const gradient = (color: string) =>
  `radial-gradient(120% 110% at 62% 30%, #ffffff 0%, ${tint(color, 0.86)} 35%, ${tint(color, 0.6)} 100%)`;

interface BgFade {
  background: string;
  key: number;
}

/** Article détouré, affiché en entier : il flotte directement sur le fond */
function LookImage({ slide, look }: { slide: HeroSlide; look: number }) {
  const lk = slide.looks[look];
  return (
    <img
      src={lk.src}
      alt={lk.alt}
      draggable={false}
      className="max-h-full max-w-full object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.12)] select-none"
    />
  );
}

export function HeroShowcase() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [index, setIndex] = useState(0);
  const [look, setLook] = useState(0);
  const [change, setChange] = useState<CollectionChange | null>(null);
  const [flip, setFlip] = useState<LookFlip | null>(null);
  const [paused, setPaused] = useState(false);
  const [bgFade, setBgFade] = useState<BgFade | null>(null);
  const pointerX = useRef<number | null>(null);

  const slide = slides[index];
  const lookCount = slide?.looks.length ?? 0;
  const current = slide?.looks[look];

  // Précharge toutes les images pour des transitions sans flash
  useEffect(() => {
    slides.forEach((s) =>
      s.looks.forEach((lk) => {
        const img = new Image();
        img.src = lk.src;
      }),
    );
  }, []);

  const goToCollection = useCallback(
    (next: number, direction?: Direction, startLook = 0) => {
      if (next === index) return;
      setBgFade({ background: gradient(slides[index].looks[look].color), key: Date.now() });
      setChange({
        fromIndex: index,
        fromLook: look,
        direction: direction ?? (next > index ? 1 : -1),
        key: Date.now(),
      });
      setIndex(next);
      setLook(startLook);
      setFlip(null);
    },
    [index, look],
  );

  const goToLook = useCallback(
    (next: number) => {
      if (next === look) return;
      setBgFade({ background: gradient(slides[index].looks[look].color), key: Date.now() });
      setFlip({ fromLook: look, direction: next > look ? 1 : -1, key: Date.now() });
      setLook(next);
    },
    [index, look],
  );

  /** Look suivant / précédent ; au bout de la collection, on passe à la collection voisine */
  const step = useCallback(
    (direction: Direction) => {
      const next = look + direction;
      if (next >= lookCount) {
        goToCollection((index + 1) % slides.length, 1);
      } else if (next < 0) {
        const prev = (index - 1 + slides.length) % slides.length;
        goToCollection(prev, -1, slides[prev].looks.length - 1);
      } else {
        goToLook(next);
      }
    },
    [look, lookCount, index, goToCollection, goToLook],
  );

  const onPointerDown = (e: PointerEvent) => {
    pointerX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (pointerX.current === null) return;
    const dx = e.clientX - pointerX.current;
    pointerX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  if (!slide || !current) return null;

  const anim = (name: string, ms: number, delay = 0): CSSProperties | undefined =>
    reducedMotion ? undefined : { animation: `${name} ${ms}ms ${EASE} ${delay}ms both` };

  // Direction > 0 : la nouvelle image arrive par le haut, l'ancienne sort par le bas
  const imgEnter = change
    ? anim(change.direction > 0 ? 'hero-img-enter-top' : 'hero-img-enter-bottom', 620)
    : anim('hero-img-enter-bottom', 1000, 150);
  const imgExit = change
    ? anim(change.direction > 0 ? 'hero-img-exit-bottom' : 'hero-img-exit-top', 550)
    : undefined;

  const collectionKey = `c-${index}`;
  const lookKey = `l-${index}-${look}`;
  const product = products.find((p) => p.slug === current.productSlug);
  const orderMessage = `Bonjour, je suis intéressé(e) par le look « ${current.name} » (${slide.title})${
    product ? ` à ${formatPrice(product.price)}` : ''
  }.`;

  return (
    <section
      className="relative overflow-hidden"
      aria-roledescription="carrousel"
      aria-label="Collections Le Dressing 237"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Fond teinté par le vêtement + ancien fond qui s'efface */}
      <div className="absolute inset-0" style={{ background: gradient(current.color) }} />
      {bgFade && !reducedMotion && (
        <div
          key={`bg-${bgFade.key}`}
          className="absolute inset-0"
          style={{
            background: bgFade.background,
            animation: `hero-bg-fade-out 800ms ${EASE} both`,
          }}
        />
      )}

      <div className="relative mx-auto flex min-h-[calc(100svh-7.5rem-env(safe-area-inset-bottom))] w-full max-w-7xl md:min-h-[calc(100svh-4rem)] landscape-phone:min-h-[calc(100svh-4rem)] flex-col px-4 pt-8 pb-6 sm:px-6 md:pt-10 lg:px-8 landscape-phone:pt-4 landscape-phone:pb-4">
        {/* ---------- Ligne du haut : collection + looks / pastilles ---------- */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.35em] text-ink/60 uppercase">
              Collection
            </p>
            <div
              key={collectionKey}
              className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm"
              style={anim('hero-line-in', 500)}
            >
              {slide.looks.map((lk, i) => (
                <span key={lk.src} className="flex items-center gap-2">
                  {i > 0 && <span className="text-ink/30">/</span>}
                  <button
                    type="button"
                    onClick={() => goToLook(i)}
                    aria-pressed={i === look}
                    className={`flex min-h-10 items-center gap-1.5 px-1 transition-colors ${i === look ? 'font-semibold text-ink' : 'text-ink/55 hover:text-ink'}`}
                  >
                    <span
                      className={`size-1.5 rounded-full border border-current ${i === look ? 'bg-current' : ''}`}
                    />
                    <span className="hidden sm:inline">Look</span> {pad(i + 1)}
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="-mr-2 flex items-center" role="group" aria-label="Trouvez votre style">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToCollection(i)}
                  aria-pressed={i === index}
                  aria-label={`Collection ${s.pill}`}
                  title={s.pill}
                  className="group flex size-10 items-center justify-center rounded-full"
                >
                  {/* Zone tactile de 40 px, pastille visible plus petite */}
                  <span
                    className={`block rounded-full transition-all ${i === index ? 'size-6 ring-2 ring-ink ring-offset-2 ring-offset-transparent sm:size-8' : 'size-5 group-hover:scale-110 sm:size-6'}`}
                    style={{ backgroundColor: s.swatch }}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs whitespace-nowrap text-ink/60">Trouvez votre style</p>
          </div>
        </div>

        {/* ---------- Contenu : titres / image / détails ---------- */}
        <div className="grid flex-1 grid-cols-1 items-center gap-x-10 gap-y-5 py-6 md:grid-cols-[1.15fr_1fr] md:grid-rows-[auto_auto] md:py-4 landscape-phone:grid-cols-[1.1fr_1fr] landscape-phone:grid-rows-[auto_auto] landscape-phone:gap-x-6 landscape-phone:gap-y-3 landscape-phone:py-2">
          {/* Titres */}
          <div className="md:col-start-1 md:row-start-1 md:self-end landscape-phone:col-start-1 landscape-phone:row-start-1 landscape-phone:self-end">
            <h1
              key={collectionKey}
              className="font-display text-[clamp(2.25rem,11vw,3rem)] leading-[0.92] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-7xl xl:text-8xl landscape-phone:text-4xl"
              style={anim('hero-line-in', 650, 80)}
            >
              {slide.title}
            </h1>
            <p
              key={lookKey}
              className="mt-1 font-script text-[clamp(2.25rem,11vw,3rem)] leading-tight font-bold sm:text-6xl lg:text-7xl landscape-phone:text-4xl"
              style={{ color: current.color, ...anim('hero-line-in', 600, 160) }}
            >
              {current.name}
            </p>
          </div>

          {/* Image : affichée en entier, flottante */}
          <div
            className="relative h-[46svh] touch-pan-y md:col-start-2 md:row-span-2 md:row-start-1 md:h-[58svh] landscape-phone:col-start-2 landscape-phone:row-span-2 landscape-phone:row-start-1 landscape-phone:h-[72svh]"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (pointerX.current = null)}
          >
            {change && (
              <div
                key={`exit-${change.key}`}
                aria-hidden
                className="absolute inset-0 flex items-center justify-center"
                style={imgExit}
              >
                <div className="flex size-full items-center justify-center">
                  <LookImage slide={slides[change.fromIndex]} look={change.fromLook} />
                </div>
              </div>
            )}
            <div
              key={`enter-${index}-${change?.key ?? 0}`}
              className="absolute inset-0"
              style={imgEnter}
            >
              <div className="relative size-full">
                {flip && !reducedMotion && (
                  <div
                    key={`flip-exit-${flip.key}`}
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center"
                    style={anim(
                      flip.direction > 0 ? 'hero-flip-exit-left' : 'hero-flip-exit-right',
                      480,
                    )}
                  >
                    <LookImage slide={slide} look={flip.fromLook} />
                  </div>
                )}
                <div
                  key={`look-${look}-${flip?.key ?? 0}`}
                  className="absolute inset-0 flex items-center justify-center"
                  style={
                    flip
                      ? anim(
                          flip.direction > 0
                            ? 'hero-flip-enter-from-right'
                            : 'hero-flip-enter-from-left',
                          480,
                        )
                      : undefined
                  }
                >
                  <LookImage slide={slide} look={look} />
                </div>
              </div>
            </div>
          </div>

          {/* Détails */}
          <div className="md:col-start-1 md:row-start-2 md:self-start landscape-phone:col-start-1 landscape-phone:row-start-2 landscape-phone:self-start">
            <p
              key={collectionKey}
              className="text-base text-ink/80 sm:text-lg"
              style={anim('hero-line-in', 600, 160)}
            >
              {slide.tagline}
            </p>
            <ul key={lookKey} className="mt-4 flex flex-wrap gap-2">
              {current.tags.map((tag, i) => (
                <li
                  key={tag}
                  className="rounded-full border border-ink/20 bg-white/40 px-4 py-2 text-sm font-medium text-ink/80"
                  style={anim('hero-line-in', 500, 260 + i * 60)}
                >
                  {tag}
                </li>
              ))}
            </ul>
            <p
              key={`d-${lookKey}`}
              className="mt-4 max-w-md text-sm leading-relaxed text-ink/70 italic sm:text-base landscape-phone:hidden"
              style={anim('hero-line-in', 600, 420)}
            >
              {current.description}
            </p>
          </div>
        </div>

        {/* ---------- Barre du bas : progression, numéro, actions, flèches ---------- */}
        <div className="relative border-t border-ink/15 pt-5">
          {!reducedMotion && (
            <span
              key={`progress-${lookKey}-${flip?.key ?? 0}-${change?.key ?? 0}`}
              aria-hidden
              className="absolute -top-px left-0 h-0.5 w-full origin-left"
              style={{
                backgroundColor: current.color,
                animation: `hero-progress ${LOOK_MS}ms linear both`,
                animationPlayState: paused ? 'paused' : 'running',
              }}
              onAnimationEnd={() => step(1)}
            />
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {/* Prix du look en grand (comme dans la maquette) ; sinon le numéro du look */}
              <div
                key={`price-${lookKey}`}
                aria-live="polite"
                style={anim('hero-line-in', 500, 120)}
              >
                {product ? (
                  <PriceTag price={product.price} className="text-4xl sm:text-5xl" />
                ) : (
                  <p className="font-display text-4xl font-extrabold tabular-nums sm:text-5xl">
                    Look {pad(look + 1)}
                    <span className="ml-1 text-xl font-bold text-ink/50">/{pad(lookCount)}</span>
                  </p>
                )}
              </div>
              <Link
                to={product ? ROUTES.product(product.slug) : slide.cta.to}
                className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-primary-50 transition-colors hover:bg-flag-green hover:text-white"
              >
                {product ? 'Voir le look' : slide.cta.label}
              </Link>
              <a
                href={buildWhatsAppLink(orderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-ink/25 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/60"
              >
                Commander ce look
              </a>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Look précédent"
                className="rounded-full border border-ink/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/60"
              >
                Précédent
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Look suivant"
                className="rounded-full border border-ink/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/60"
              >
                Suivant
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
