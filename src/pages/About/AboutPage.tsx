import { Link } from 'react-router';
import { BackLink } from '@/components/common/BackLink';
import { Logo } from '@/components/common/Logo';
import { Seo } from '@/components/common/Seo';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { products } from '@/data/products';
import { store } from '@/data/store';
import { tint } from '@/utils/color';

/** Trois looks pour illustrer la page (un par collection) */
const showcase = ['look-bordeaux-classique', 'look-total-black', 'look-sport-azur']
  .map((slug) => products.find((p) => p.slug === slug))
  .filter((p) => p !== undefined);

/** Couleurs du Cameroun, dans l'ordre vert · rouge · jaune */
const FLAG_TEXT = ['text-flag-green', 'text-flag-red', 'text-flag-yellow'];
const FLAG_BORDER = ['border-[#00A651]', 'border-[#E8202A]', 'border-flag-yellow'];

const pillars = [
  {
    title: 'Le style avant tout',
    text: 'Chaque pièce de la boutique est choisie pour son allure, sa coupe et sa qualité. Nous ne vendons pas simplement des vêtements : nous proposons des looks, pensés pour être portés avec assurance.',
  },
  {
    title: 'L’habillement est un art',
    text: 'Associer une couleur, une matière, une silhouette : s’habiller, c’est composer. Comme un artiste, chacun choisit ce qu’il veut exprimer. Nous sommes là pour vous donner les bonnes pièces et les bons conseils.',
  },
  {
    title: 'Toute la famille',
    text: 'Femme, homme, enfant : au Dressing 237, toute la famille trouve son style au même endroit, des tenues du quotidien aux grandes occasions, avec chaussures et accessoires pour compléter le look.',
  },
];

const values = [
  {
    label: 'Bien s’habiller',
    text: 'C’est essentiel : c’est la première chose que l’on dit de soi, avant même de parler.',
  },
  {
    label: 'Se sentir bien',
    text: 'Un vêtement réussi, c’est d’abord un vêtement dans lequel on est à l’aise et fier.',
  },
  {
    label: 'Être conseillé',
    text: 'En boutique, nous prenons le temps de vous aider à trouver la taille et l’ensemble qui vous vont.',
  },
];

export function AboutPage() {
  return (
    <>
      <Seo
        title="À propos"
        description={`${store.name} : une boutique de mode à Yaoundé où bien s’habiller est essentiel et où l’habillement est un art.`}
      />

      {/* ---------- Introduction ---------- */}
      <section className="bg-primary-100">
        <Container className="pt-8 pb-14 sm:pb-20">
          <BackLink to={ROUTES.home} label="Accueil" />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">
                À propos
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.5rem,10vw,4.5rem)] leading-[0.92] font-extrabold tracking-tight uppercase">
                S’habiller
                <br />
                est un art
              </h1>
              <p className="mt-3 font-script text-3xl sm:text-4xl">
                … et nous en avons fait notre métier.
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
                {store.name} est né d’une conviction simple :{' '}
                <strong>bien s’habiller, c’est essentiel</strong>. Nos vêtements, chaussures et
                accessoires sont réunis pour une seule raison — le style. Parce qu’une tenue bien
                choisie change une journée, une rencontre, parfois même la confiance que l’on a en
                soi.
              </p>
            </div>

            {/* Trois looks, chacun sur un fond teinté de sa couleur */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {showcase.map((p, i) => (
                <Link
                  key={p.id}
                  to={ROUTES.product(p.slug)}
                  aria-label={`Voir le look ${p.name}`}
                  className={`flex aspect-[3/5] items-center justify-center rounded-3xl p-3 transition-transform hover:-translate-y-1 ${i === 1 ? 'translate-y-6' : ''}`}
                  style={{
                    background: `radial-gradient(120% 100% at 50% 30%, #ffffff 0%, ${tint(p.color, 0.84)} 45%, ${tint(p.color, 0.62)} 100%)`,
                  }}
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain drop-shadow-[0_10px_12px_rgba(0,0,0,0.15)]"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container className="pb-6">
        {/* ---------- Citation ---------- */}
        <figure className="mx-auto mt-16 max-w-4xl text-center sm:mt-24">
          <blockquote className="font-display text-[clamp(1.6rem,5vw,3rem)] leading-tight font-extrabold tracking-tight uppercase">
            « Bien s’habiller n’est pas un luxe : c’est une façon de se respecter et de s’exprimer.
            »
          </blockquote>
          <figcaption className="mt-5 text-sm font-semibold tracking-[0.2em] text-ink/60 uppercase">
            L’équipe {store.name}
          </figcaption>
        </figure>

        {/* ---------- Ce qui nous guide ---------- */}
        <section className="mt-16 sm:mt-24">
          <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">
            Notre philosophie
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
            Ce qui nous guide
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pillars.map((p, i) => (
              <article key={p.title} className="rounded-3xl bg-white p-7 ring-1 ring-ink/10 sm:p-8">
                <p
                  className={`font-display text-5xl font-black ${FLAG_TEXT[i % FLAG_TEXT.length]}`}
                >
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 font-display text-xl font-extrabold uppercase">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Bande sombre : nos valeurs ---------- */}
        <section className="mt-16 overflow-hidden rounded-3xl bg-ink text-primary-50 sm:mt-24">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <Logo className="text-3xl sm:text-4xl" />
              <p className="mt-5 max-w-sm text-primary-50/70">
                Une boutique de quartier avec l’exigence d’une maison de mode : des pièces
                sélectionnées, un accueil chaleureux et des conseils sincères.
              </p>
            </div>
            <dl className="grid gap-6 sm:grid-cols-3">
              {values.map((v, i) => (
                <div
                  key={v.label}
                  className={`border-l-2 pl-4 ${FLAG_BORDER[i % FLAG_BORDER.length]}`}
                >
                  <dt className="font-display text-lg font-extrabold text-primary-50 uppercase">
                    {v.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-primary-50/75">{v.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- La boutique + appel à l'action ---------- */}
        <section className="mt-16 grid gap-8 sm:mt-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">
              La boutique
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
              Venez composer votre look
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-ink/75">
              Retrouvez-nous à <strong>{store.address}</strong>, {store.city}. Essayez, comparez,
              demandez conseil : le meilleur moyen de trouver votre style, c’est de venir le
              découvrir en boutique.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              to={ROUTES.catalog}
              className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 text-sm font-semibold text-primary-50 transition-colors hover:bg-flag-green"
            >
              Découvrir les collections
            </Link>
            <Link
              to={ROUTES.contact}
              className="inline-flex min-h-12 items-center rounded-full border-2 border-ink px-7 text-sm font-semibold transition-colors hover:bg-ink hover:text-primary-50"
            >
              Nous trouver
            </Link>
          </div>
        </section>
      </Container>
    </>
  );
}
