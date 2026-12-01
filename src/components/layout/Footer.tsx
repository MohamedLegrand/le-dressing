import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { FlagStripe } from '@/components/common/FlagStripe';
import { Logo } from '@/components/common/Logo';
import { SocialLogo } from '@/components/common/SocialLogo';
import { SOCIALS, type SocialNetwork } from '@/constants/socials';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { categories } from '@/data/categories';
import { store } from '@/data/store';
import { osmShopLink } from '@/utils/maps';
import { formatHour, getOpeningStatus, isTodayEntry } from '@/utils/openingHours';
import { buildWhatsAppLink } from '@/utils/whatsapp';

const YEAR = new Date().getFullYear();

const highlights = [
  { title: 'Nouveautés régulières', text: 'Des arrivages frais pour toute la famille' },
  { title: 'Commande sur WhatsApp', text: 'Réservez un article en un message' },
  { title: 'Conseils personnalisés', text: 'Une équipe à votre écoute en boutique' },
  { title: 'Femme, homme, enfant', text: 'Toute la famille habillée au même endroit' },
];

/** Repères colorés des points forts : vert, rouge, puis le noir du texte (le jaune se perdrait sur le fond jaune) */
const ACCENTS = [
  { border: 'border-flag-green', text: 'text-flag-green' },
  { border: 'border-flag-red', text: 'text-flag-red' },
  { border: 'border-ink', text: 'text-ink/70' },
];

const siteLinks = [
  { to: ROUTES.home, label: 'Accueil' },
  { to: ROUTES.newArrivals, label: 'Nouveautés' },
  { to: ROUTES.promotions, label: 'Promotions' },
  { to: ROUTES.about, label: 'À propos' },
  { to: ROUTES.contact, label: 'Contact' },
];

/** Heure courante, rafraîchie chaque minute (statut « ouvert / fermé ») */
function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-5 font-display text-xs font-bold tracking-[0.25em] uppercase">{children}</h3>
  );
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link
        to={to}
        className="inline-flex min-h-10 items-center text-sm text-ink/75 underline-offset-4 transition-colors hover:text-ink hover:underline md:min-h-0"
      >
        {children}
      </Link>
    </li>
  );
}

/** Logo officiel du réseau (image fournie par la boutique), légèrement soulevé au survol */
function SocialLink({ network, href }: { network: SocialNetwork; href: string }) {
  const { label } = SOCIALS[network];
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${store.name} sur ${label}`}
      title={label}
      className="flex size-11 items-center justify-center"
    >
      <SocialLogo network={network} className="size-9" />
    </a>
  );
}

function ContactRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-3">
      <dt className="text-xs font-semibold tracking-wider text-ink/55 uppercase">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function Footer() {
  const now = useNow();
  const status = getOpeningStatus(store.openingHours, now);
  const today = now.getDay();
  const socials = (Object.entries(store.socials) as [SocialNetwork, string | undefined][]).filter(
    (entry): entry is [SocialNetwork, string] => Boolean(entry[1]),
  );

  return (
    <footer className="relative mt-24 overflow-hidden bg-primary-400 text-ink">
      <FlagStripe className="h-1.5" />
      {/* ---------- Bandeau d'appel (sombre, sur le jaune) ---------- */}
      <Container className="pt-14">
        <div className="rounded-[2rem] bg-ink px-6 py-10 text-primary-50 sm:px-10 md:px-14 md:py-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.3em] text-primary-400 uppercase">
                Restez à la mode
              </p>
              <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold uppercase sm:text-4xl">
                Les nouveautés, en avant-première
              </h2>
              <p className="mt-3 text-primary-50/75">
                Écrivez-nous sur WhatsApp pour être informé(e) des nouveaux arrivages et des
                promotions, ou passez nous voir en boutique.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink(
                  `Bonjour ${store.name}, j’aimerais recevoir vos nouveautés.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary-400 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-primary-200"
              >
                <SocialLogo network="whatsapp" className="size-5" />
                Nous écrire sur WhatsApp
              </a>
              <Link
                to={ROUTES.contact}
                className="inline-flex items-center rounded-full border-2 border-primary-50/80 px-6 py-3 text-sm font-semibold transition-colors hover:bg-primary-50 hover:text-ink"
              >
                Venir en boutique
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {/* ---------- Points forts ---------- */}
      <Container>
        <ul className="grid grid-cols-1 gap-8 border-b border-ink/15 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ title, text }, i) => (
            <li key={title} className={`border-l-2 pl-4 ${ACCENTS[i % ACCENTS.length].border}`}>
              <p className={`font-display text-xs font-bold ${ACCENTS[i % ACCENTS.length].text}`}>
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mt-1 text-sm font-semibold">{title}</p>
              <p className="mt-0.5 text-sm text-ink/70">{text}</p>
            </li>
          ))}
        </ul>
      </Container>

      {/* ---------- Colonnes ---------- */}
      <Container className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12 lg:gap-8">
        {/* Marque */}
        <div className="col-span-2 lg:col-span-4">
          <Link to={ROUTES.home} aria-label={`${store.name} — accueil`} className="inline-flex">
            <Logo variant="badge" className="text-2xl" />
          </Link>
          <p className="mt-4 font-script text-2xl">{store.slogan}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/75">{store.about}</p>
          <div className="mt-6 flex gap-3">
            {socials.map(([network, url]) => (
              <SocialLink key={network} network={network} href={url} />
            ))}
            <SocialLink network="whatsapp" href={buildWhatsAppLink(`Bonjour ${store.name} !`)} />
          </div>
        </div>

        {/* Collections */}
        <nav aria-label="Collections" className="lg:col-span-2">
          <FooterHeading>Collections</FooterHeading>
          <ul className="md:space-y-3">
            {categories.map((c) => (
              <FooterLink key={c.slug} to={ROUTES.category(c.slug)}>
                {c.label}
              </FooterLink>
            ))}
            <FooterLink to={ROUTES.catalog}>Toute la boutique</FooterLink>
          </ul>
        </nav>

        {/* Le site */}
        <nav aria-label="La boutique" className="lg:col-span-2">
          <FooterHeading>La boutique</FooterHeading>
          <ul className="md:space-y-3">
            {siteLinks.map((l) => (
              <FooterLink key={l.to} to={l.to}>
                {l.label}
              </FooterLink>
            ))}
          </ul>
        </nav>

        {/* Nous trouver */}
        <div className="col-span-2 lg:col-span-4">
          <FooterHeading>Nous trouver</FooterHeading>
          <address className="not-italic">
            <dl className="space-y-3 text-sm">
              <ContactRow label="Adresse">
                <a
                  href={osmShopLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center underline-offset-4 hover:underline md:min-h-0"
                >
                  {store.address}, {store.city}
                </a>
              </ContactRow>
              <ContactRow label="Téléphone">
                <a
                  href={`tel:${store.phone.replace(/\s/g, '')}`}
                  className="inline-flex min-h-10 items-center underline-offset-4 hover:underline md:min-h-0"
                >
                  {store.phone}
                </a>
              </ContactRow>
              <ContactRow label="E-mail">
                <a
                  href={`mailto:${store.email}`}
                  className="inline-flex min-h-10 items-center underline-offset-4 hover:underline md:min-h-0"
                >
                  {store.email}
                </a>
              </ContactRow>
            </dl>
          </address>

          <div className="mt-6 rounded-2xl bg-primary-200/60 p-5 ring-1 ring-ink/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold">Horaires</p>
              <p className="flex items-center gap-2 text-xs" aria-live="polite">
                <span
                  className={`size-2 rounded-full ${status.isOpen ? 'bg-[#007A5E]' : 'bg-[#CE1126]'}`}
                />
                <span className="font-semibold">{status.isOpen ? 'Ouvert' : 'Fermé'}</span>
                <span className="text-ink/65">· {status.message}</span>
              </p>
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              {store.openingHours.map((h) => (
                <div
                  key={h.label}
                  className={`flex justify-between gap-4 ${isTodayEntry(h, today) ? 'font-bold' : 'text-ink/70'}`}
                >
                  <dt>{h.label}</dt>
                  <dd>
                    {h.open && h.close ? `${formatHour(h.open)} – ${formatHour(h.close)}` : 'Fermé'}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>

      {/* ---------- Barre du bas ---------- */}
      <Container className="relative z-10">
        <div className="flex flex-col-reverse items-center gap-4 border-t border-ink/15 py-6 text-xs text-ink/65 sm:flex-row sm:justify-between">
          <p>
            © {YEAR} {store.name}. Tous droits réservés.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="rounded-full border border-ink/25 px-4 py-2 font-semibold text-ink transition-colors hover:bg-ink hover:text-primary-400"
          >
            Retour en haut ↑
          </button>
        </div>
      </Container>

      {/* Logo en filigrane */}
      <div
        aria-hidden
        className="pointer-events-none -mt-4 flex justify-center text-ink opacity-[0.09] select-none"
      >
        <Logo variant="watermark" className="text-[11.5vw]" />
      </div>
    </footer>
  );
}
