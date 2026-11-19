import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { categories } from '@/data/categories';
import { Logo } from '@/components/common/Logo';
import { store } from '@/data/store';

const pageLinks = [
  { to: ROUTES.contact, label: 'Contact' },
  { to: ROUTES.about, label: 'À propos' },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors hover:text-primary-400 ${isActive ? 'text-primary-400' : 'text-primary-50'}`;

/** Menu déroulant « Catégories » (desktop) : survol, clic, Échap et clic extérieur */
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
        className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary-400 ${isActive ? 'text-primary-400' : 'text-primary-50'}`}
      >
        Catégories
      </button>

      {open && (
        // pt-3 : zone tampon pour que le survol ne se coupe pas entre le bouton et la liste
        <div className="absolute top-full left-1/2 w-48 -translate-x-1/2 pt-3">
          <ul className="rounded-card border border-primary-200 bg-white py-2 text-ink shadow-lg">
            {categories.map((c) => (
              <li key={c.slug}>
                <NavLink
                  to={ROUTES.category(c.slug)}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-2 text-sm transition-colors hover:bg-primary-100 ${isActive ? 'bg-primary-100 font-semibold' : ''}`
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

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileCatOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink text-primary-50">
      <Container className="flex h-16 items-center justify-between">
        <Link to={ROUTES.home} aria-label={`${store.name} — accueil`} onClick={closeMobile}>
          <Logo className="text-2xl" />
        </Link>

        {/* Desktop */}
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

        {/* Bouton burger (mobile) */}
        <button
          type="button"
          className="text-sm font-semibold md:hidden"
          onClick={() => (mobileOpen ? closeMobile() : setMobileOpen(true))}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {mobileOpen ? 'Fermer' : 'Menu'}
        </button>
      </Container>

      {/* Mobile */}
      {mobileOpen && (
        <nav className="border-t border-white/10 md:hidden" aria-label="Navigation mobile">
          <Container className="flex flex-col gap-4 py-4">
            <NavLink to={ROUTES.home} end className={linkClass} onClick={closeMobile}>
              Accueil
            </NavLink>
            <button
              type="button"
              onClick={() => setMobileCatOpen((o) => !o)}
              aria-expanded={mobileCatOpen}
              className="flex items-center justify-between text-sm font-medium"
            >
              Catégories
              <span aria-hidden>{mobileCatOpen ? '−' : '+'}</span>
            </button>
            {mobileCatOpen && (
              <ul className="-mt-1 flex flex-col gap-3 border-l-2 border-primary-400 pl-4">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <NavLink
                      to={ROUTES.category(c.slug)}
                      className={linkClass}
                      onClick={closeMobile}
                    >
                      {c.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
            {pageLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass} onClick={closeMobile}>
                {l.label}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
