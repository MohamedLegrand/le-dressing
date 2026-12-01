import { NavLink, useLocation } from 'react-router';
import { SocialLogo } from '@/components/common/SocialLogo';
import { ROUTES } from '@/constants/routes';
import { store } from '@/data/store';
import { buildWhatsAppLink } from '@/utils/whatsapp';

const tabClass = (active: boolean) =>
  `relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors ${
    active ? 'text-ink' : 'text-ink/55'
  }`;

/** Indicateur de l'onglet actif (trait en haut) */
const Indicator = ({ show }: { show: boolean }) =>
  show ? (
    <span aria-hidden className="absolute top-0 h-[3px] w-10 rounded-b-full bg-flag-green" />
  ) : null;

/** Barre d'onglets fixe en bas de l'écran, sur mobile (comme une application) */
export function MobileTabBar() {
  const { pathname } = useLocation();
  const inShop = pathname.startsWith(ROUTES.catalog) || pathname.startsWith('/produit');

  return (
    <nav
      aria-label="Navigation rapide"
      className="fixed inset-x-0 bottom-0 z-[45] border-t border-ink/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden landscape-phone:hidden"
    >
      <div className="mx-auto flex max-w-md px-2">
        <NavLink to={ROUTES.home} end className={({ isActive }) => tabClass(isActive)}>
          {({ isActive }) => (
            <>
              <Indicator show={isActive} />
              Accueil
            </>
          )}
        </NavLink>
        <NavLink to={ROUTES.catalog} className={() => tabClass(inShop)}>
          <Indicator show={inShop} />
          Boutique
        </NavLink>
        <NavLink to={ROUTES.contact} className={({ isActive }) => tabClass(isActive)}>
          {({ isActive }) => (
            <>
              <Indicator show={isActive} />
              Contact
            </>
          )}
        </NavLink>
        <a
          href={buildWhatsAppLink(`Bonjour ${store.name} !`)}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-[#128C7E]"
        >
          <SocialLogo network="whatsapp" className="size-6" />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
