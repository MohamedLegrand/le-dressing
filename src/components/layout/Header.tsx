import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { FlagStripe } from '@/components/common/FlagStripe';
import { Logo } from '@/components/common/Logo';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { categories } from '@/data/categories';
import { store } from '@/data/store';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';

const pageLinks = [
  { to: ROUTES.contact, label: 'Contact' },
  { to: ROUTES.about, label: 'À propos' },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium text-ink underline-offset-8 transition-colors hover:underline ${isActive ? 'font-bold underline decoration-flag-red decoration-2' : ''}`;

/** Menu déroulant « Catégories » (ordinateur) : survol, clic, Échap et clic extérieur */
function CategoriesDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const isActive = pathname.startsWith(ROUTES.catalog);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex min-h-10 items-center text-sm font-medium text-ink underline-offset-8 transition-colors hover:underline ${isActive ? 'font-bold underline decoration-flag-red decoration-2' : ''}`}
      >
        Catégories
      </button>

      {open && (
        // pt-1 : zone tampon pour que le survol ne se coupe pas entre le bouton et la liste
        <div className="absolute top-full left-1/2 w-52 -translate-x-1/2 pt-1">
          <ul className="rounded-card border border-ink/10 bg-white py-2 text-ink shadow-lg">
            {categories.map((c) => (
              <li key={c.slug}>
                <NavLink
                  to={ROUTES.category(c.slug)}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 text-sm transition-colors hover:bg-primary-100 ${isActive ? 'bg-primary-100 font-semibold' : ''}`
                  }
                >
                  {c.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Menu mobile plein écran (sous la barre du haut) */
function MobileMenu({ onClose }: { onClose: () => void }) {
  const { canInstall, iosHint, install } = useInstallPrompt();

  // Bloque le défilement de la page derrière le menu, ferme avec Échap
  useEffect(() => {
    document.body.classList.add('menu-open');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const bigLink = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-14 items-center justify-between border-b border-ink/10 font-display text-2xl font-extrabold uppercase ${isActive ? 'text-ink' : 'text-ink/80'}`;

  return (
    <div
      id="mobile-menu"
      className="fixed inset-x-0 top-[calc(4rem+env(safe-area-inset-top))] bottom-0 z-40 overflow-y-auto overscroll-contain bg-primary-400 md:hidden"
    >
      <Container className="flex min-h-full flex-col pt-2 pb-[calc(6rem+env(safe-area-inset-bottom))]">
        <nav aria-label="Navigation mobile">
          <NavLink to={ROUTES.home} end className={bigLink} onClick={onClose}>
            Accueil
          </NavLink>

          <p className="mt-6 mb-1 text-xs font-semibold tracking-[0.25em] text-ink/60 uppercase">
            Catégories
          </p>
          <ul className="grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <NavLink
                  to={ROUTES.category(c.slug)}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex min-h-14 items-center rounded-2xl px-4 text-base font-semibold ${isActive ? 'bg-flag-green text-white' : 'bg-white/50 text-ink'}`
                  }
                >
                  {c.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <NavLink
            to={ROUTES.catalog}
            end
            onClick={onClose}
            className="mt-2 flex min-h-12 items-center text-sm font-semibold underline underline-offset-4"
          >
            Toute la boutique
          </NavLink>

          <div className="mt-4">
            {pageLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className={bigLink} onClick={onClose}>
                {l.label}
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="mt-auto pt-8">
          {canInstall && (
            <button
              type="button"
              onClick={install}
              className="mb-3 flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-primary-400"
            >
              Installer l’application
            </button>
          )}
          {iosHint && (
            <p className="mb-3 rounded-2xl bg-white/50 px-4 py-3 text-sm">
              Pour installer l’application sur iPhone : touchez <strong>Partager</strong>, puis{' '}
              <strong>« Sur l’écran d’accueil »</strong>.
            </p>
          )}
          <p className="text-sm text-ink/70">
            {store.address}, {store.city}
          </p>
          <a
            href={`tel:${store.phone.replace(/\s/g, '')}`}
            className="mt-1 inline-flex min-h-10 items-center font-semibold"
          >
            {store.phone}
          </a>
        </div>
      </Container>
    </div>
  );
}

export function Header() {
  const { pathname } = useLocation();
  // Le menu mobile mémorise la page où il a été ouvert : il se ferme tout seul quand on change de page
  const [openOn, setOpenOn] = useState<string | null>(null);
  const mobileOpen = openOn === pathname;
  const closeMenu = useCallback(() => setOpenOn(null), []);

  return (
    <header className="sticky top-0 z-50 bg-primary-400 pt-[env(safe-area-inset-top)] text-ink">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to={ROUTES.home}
          aria-label={`${store.name} — accueil`}
          className="flex min-h-11 shrink-0 items-center"
        >
          <Logo variant="badge" className="text-[clamp(1.05rem,5vw,1.5rem)]" />
        </Link>

        {/* Ordinateur / tablette */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          <NavLink to={ROUTES.home} end className={linkClass}>
            Accueil
          </NavLink>
          <CategoriesDropdown />
          {pageLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile */}
        <button
          type="button"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold md:hidden"
          onClick={() => setOpenOn(mobileOpen ? null : pathname)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {mobileOpen ? 'Fermer' : 'Menu'}
        </button>
      </Container>

      {/* Bande tricolore vert · rouge · jaune sous la barre */}
      <FlagStripe className="absolute inset-x-0 bottom-0 h-[3px]" />
      {mobileOpen && <MobileMenu onClose={closeMenu} />}
    </header>
  );
}
