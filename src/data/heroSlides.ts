import { ROUTES } from '@/constants/routes';
import type { HeroSlide } from '@/types/hero';

/**
 * Bannière d'accueil. Images : /public/images/hero/<dossier>/look-N.webp — articles DÉTOURÉS
 * (fond transparent). `color` = couleur dominante du vêtement : elle teinte le fond et le nom du look.
 * Les originaux sont conservés dans /assets-src/hero (non publiés).
 */
export const heroSlides: HeroSlide[] = [
  {
    id: 'femme',
    pill: 'Femme',
    swatch: '#7B2D3B',
    title: 'Mode Femme',
    tagline: 'Prêt-à-porter • Chaussures • Sacs & bijoux • Toutes tailles',
    cta: { label: 'Voir la collection', to: ROUTES.category('femme') },
    looks: [
      {
        src: '/images/hero/femmes/look-1.webp',
        productSlug: 'look-chic-marine',
        color: '#1F2747',
        alt: 'Look femme : haut marine, blazer, pantalon large blanc, escarpins et sac matelassé',
        name: 'Chic Marine',
        tags: ['Blazer marine', 'Pantalon large', 'Escarpins', 'Sac matelassé'],
        description: 'Un ensemble marine et blanc intemporel, à porter du bureau jusqu’au dîner.',
      },
      {
        src: '/images/hero/femmes/look-2.webp',
        productSlug: 'look-casual-caramel',
        color: '#5A3329',
        alt: 'Look femme : veste marron, top côtelé, pantalon crème et baskets blanches',
        name: 'Casual Caramel',
        tags: ['Veste oversize', 'Top côtelé', 'Pantalon crème', 'Baskets blanches'],
        description: 'Des tons chauds et une coupe décontractée pour un quotidien tout en douceur.',
      },
      {
        src: '/images/hero/femmes/look-3.webp',
        productSlug: 'look-bordeaux-classique',
        color: '#6B1F27',
        alt: 'Look femme : manteau bordeaux, pull, pantalon crème, sac et escarpins',
        name: 'Bordeaux Classique',
        tags: ['Manteau long', 'Pull col chemise', 'Pantalon droit', 'Escarpins vernis'],
        description: 'Le manteau bordeaux qui réchauffe toutes vos tenues de saison.',
      },
    ],
  },
  {
    id: 'homme',
    pill: 'Homme',
    swatch: '#232220',
    title: 'Mode Homme',
    tagline: 'Chemises • Mailles • Manteaux • Chaussures • Toutes tailles',
    cta: { label: 'Voir la collection', to: ROUTES.category('homme') },
    looks: [
      {
        src: '/images/hero/hommes/look-1.webp',
        productSlug: 'look-carreaux-urbains',
        color: '#5F646B',
        alt: 'Look homme : surchemise à carreaux noir et blanc sur sweat à capuche',
        name: 'Carreaux Urbains',
        tags: ['Surchemise à carreaux', 'Sweat à capuche'],
        description: 'Une surchemise en flanelle sur un sweat : l’allure street, sans effort.',
      },
      {
        src: '/images/hero/hommes/look-2.webp',
        productSlug: 'look-preppy-moderne',
        color: '#26252A',
        alt: 'Look homme : pull sans manches, chemise blanche, cravate, pantalon noir et derbies',
        name: 'Preppy Moderne',
        tags: ['Pull sans manches', 'Chemise blanche', 'Cravate', 'Derbies'],
        description: 'Le style étudiant chic revisité, net et affirmé.',
      },
      {
        src: '/images/hero/hommes/look-3.webp',
        productSlug: 'look-total-black',
        color: '#252B2F',
        alt: 'Look homme : manteau noir, col roulé, pantalon et bottines',
        name: 'Total Black',
        tags: ['Manteau long', 'Col roulé', 'Pantalon', 'Bottines'],
        description: 'Un vestiaire tout en noir, sobre et élégant pour l’hiver.',
      },
    ],
  },
  {
    id: 'enfant',
    pill: 'Enfant',
    swatch: '#3D7BD9',
    title: 'Mode Enfant',
    tagline: 'Du tout-petit à l’ado • Vêtements • Chaussures • Accessoires',
    cta: { label: 'Voir la collection', to: ROUTES.category('enfant') },
    looks: [
      {
        src: '/images/hero/enfants/look-1.webp',
        productSlug: 'look-petite-elegante',
        color: '#6B705A',
        alt: 'Look enfant : trench vert sauge, chemise blanche, casquette et sac',
        name: 'Petite Élégante',
        tags: ['Trench', 'Chemise', 'Casquette', 'Sac à main'],
        description: 'Un trench vert sauge pour les sorties des petites fashionistas.',
      },
      {
        src: '/images/hero/enfants/look-2.webp',
        productSlug: 'look-sport-azur',
        color: '#2F6FC4',
        alt: 'Look enfant : sweat zippé et short bleus, baskets et sacoche',
        name: 'Sport Azur',
        tags: ['Sweat zippé', 'Short', 'Baskets', 'Sacoche'],
        description: 'Un ensemble sportif bleu, confortable pour bouger toute la journée.',
      },
      {
        src: '/images/hero/enfants/look-3.webp',
        productSlug: 'look-esprit-basket',
        color: '#0B6B45',
        alt: 'Look enfant : maillot de basket vert, short noir, casquette et baskets montantes',
        name: 'Esprit Basket',
        tags: ['Maillot', 'Short', 'Casquette', 'Baskets montantes'],
        description: 'L’énergie du terrain de basket dans une tenue d’été.',
      },
    ],
  },
  {
    id: 'autres',
    pill: 'Autres',
    swatch: '#B08D57',
    title: 'Accessoires',
    tagline: 'Sacs • Ceintures • Bijoux • Et plus encore',
    cta: { label: 'Découvrir', to: ROUTES.category('autres') },
    looks: [], // à compléter : /images/hero/autres/look-N.webp
  },
];
