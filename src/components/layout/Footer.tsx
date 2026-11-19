import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';
import { BrandIcon } from '@/components/common/BrandIcon';
import { brands, type Brand } from '@/constants/brands';
import { Logo } from '@/components/common/Logo';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { categories } from '@/data/categories';
import { store } from '@/data/store';
import { formatHour, getOpeningStatus, isTodayEntry } from '@/utils/openingHours';
import { buildWhatsAppLink } from '@/utils/whatsapp';

const YEAR = new Date().getFullYear();

const highlights = [
  { title: 'Nouveautés régulières', text: 'Des arrivages frais pour toute la famille' },
  { title: 'Commande sur WhatsApp', text: 'Réservez un article en un message' },
  { title: 'Conseils personnalisés', text: 'Une équipe à votre écoute en boutique' },
  { title: 'Femme, homme, enfant', text: 'Toute la famille habillée au même endroit' },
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
    <h3 className="mb-5 font-display text-xs font-bold tracking-[0.25em] text-primary-400 uppercase">
      {children}
    </h3>
  );
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-sm text-primary-50/75 transition-colors hover:text-primary-400">
        {children}
      </Link>
    </li>
  );
}

/** Pastille ronde avec le vrai logo du réseau ; au survol, elle prend la couleur de la marque */
function SocialLink({ brand, href }: { brand: Brand; href: string }) {
  const { title, hex } = brands[brand];
  // TikTok est noir : sur fond sombre, on inverse (fond blanc, logo noir)
  const hover =
    brand === 'tiktok' ? { bg: '#ffffff', fg: '#000000' } : { bg: `#${hex}`, fg: '#ffffff' };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${store.name} sur ${title}`}
      title={title}
      style={{ '--brand-bg': hover.bg, '--brand-fg': hover.fg } as CSSProperties}
      className="flex size-10 items-center justify-center rounded-full border border-white/15 text-primary-50/85 transition-colors hover:border-[var(--brand-bg)] hover:bg-[var(--brand-bg)] hover:text-[var(--brand-fg)]"
    >
      <BrandIcon brand={brand} className="size-[18px]" />
    </a>
  );
}

function ContactRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-3">
      <dt className="text-xs font-semibold tracking-wider text-primary-50/45 uppercase">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function Footer() {
  const now = useNow();
  const status = getOpeningStatus(store.openingHours, now);
  const today = now.getDay();
  const socials = (Object.entries(store.socials) as [Brand, string | undefined][]).filter(
    ([, url]) => Boolean(url),
  ) as [Brand, string][];

  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-primary-50">
      {/* ---------- Bandeau d'appel ---------- */}
      <Container className="pt-14">
        <div className="rounded-[2rem] bg-primary-400 px-6 py-10 text-ink sm:px-10 md:px-14 md:py-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.3em] uppercase">Restez à la mode</p>
              <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold uppercase sm:text-4xl">
                Les nouveautés, en avant-première
              </h2>
              <p className="mt-3 text-ink/75">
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
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-primary-50 transition-colors hover:bg-ink/85"
              >
                <BrandIcon brand="whatsapp" className="size-[18px] text-[#25D366]" />
                Nous écrire sur WhatsApp
              </a>
              <Link
                to={ROUTES.contact}
                className="inline-flex items-center rounded-full border-2 border-ink px-6 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-primary-50"
              >
                Venir en boutique
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {/* ---------- Points forts ---------- */}
      <Container>
        <ul className="grid grid-cols-1 gap-8 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ title, text }, i) => (
            <li key={title} className="border-l-2 border-primary-400 pl-4">
              <p className="font-display text-xs font-bold text-primary-400">
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mt-1 text-sm font-semibold">{title}</p>
              <p className="mt-0.5 text-sm text-primary-50/60">{text}</p>
            </li>
          ))}
        </ul>
      </Container>

      {/* ---------- Colonnes ---------- */}
      <Container className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12 lg:gap-8">
        {/* Marque */}
        <div className="col-span-2 lg:col-span-4">
          <Link to={ROUTES.home} aria-label={`${store.name} — accueil`}>
            <Logo className="text-3xl" />
          </Link>
          <p className="mt-3 font-script text-2xl text-primary-400">{store.slogan}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-50/65">{store.about}</p>
          <div className="mt-6 flex gap-3">
            {socials.map(([brand, url]) => (
              <SocialLink key={brand} brand={brand} href={url} />
            ))}
            <SocialLink brand="whatsapp" href={buildWhatsAppLink(`Bonjour ${store.name} !`)} />
          </div>
        </div>

        {/* Collections */}
        <nav aria-label="Collections" className="lg:col-span-2">
          <FooterHeading>Collections</FooterHeading>
          <ul className="space-y-3">
            {categories.map((c) => (
              <FooterLink key={c.slug} to={ROUTES.category(c.slug)}>
                {c.label}
              </FooterLink>
            ))}
            <FooterLink to={ROUTES.catalog}>Toute la boutique</FooterLink>
          </ul>
        </nav>

        {/* Le site */}
        <nav aria-label="Le Dressing 237" className="lg:col-span-2">
          <FooterHeading>La boutique</FooterHeading>
          <ul className="space-y-3">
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
            <dl className="space-y-3 text-sm text-primary-50/80">
              <ContactRow label="Adresse">
                {store.address}, {store.city}
              </ContactRow>
              <ContactRow label="Téléphone">
                <a
                  href={`tel:${store.phone.replace(/\s/g, '')}`}
                  className="transition-colors hover:text-primary-400"
                >
                  {store.phone}
                </a>
              </ContactRow>
              <ContactRow label="E-mail">
                <a
                  href={`mailto:${store.email}`}
                  className="transition-colors hover:text-primary-400"
                >
                  {store.email}
                </a>
              </ContactRow>
            </dl>
          </address>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold">Horaires</p>
              <p className="flex items-center gap-2 text-xs" aria-live="polite">
                <span
                  className={`size-2 rounded-full ${status.isOpen ? 'bg-emerald-400' : 'bg-red-400'}`}
                />
                <span className="font-semibold">{status.isOpen ? 'Ouvert' : 'Fermé'}</span>
                <span className="text-primary-50/60">· {status.message}</span>
              </p>
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              {store.openingHours.map((h) => (
                <div
                  key={h.label}
                  className={`flex justify-between gap-4 ${isTodayEntry(h, today) ? 'font-semibold text-primary-400' : 'text-primary-50/70'}`}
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
        <div className="flex flex-col-reverse items-center gap-4 border-t border-white/10 py-6 text-xs text-primary-50/55 sm:flex-row sm:justify-between">
          <p>
            © {YEAR} {store.name}. Tous droits réservés.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="rounded-full border border-white/15 px-4 py-2 font-semibold text-primary-50/80 transition-colors hover:border-primary-400 hover:text-primary-400"
          >
            Retour en haut ↑
          </button>
        </div>
      </Container>

      {/* Logo en filigrane */}
      <div
        aria-hidden
        className="pointer-events-none -mt-4 flex justify-center opacity-[0.09] select-none"
      >
        <Logo className="text-[11.5vw]" />
      </div>
    </footer>
  );
}
