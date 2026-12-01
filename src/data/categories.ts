import type { Category } from '@/types/product';

// Ordre d'affichage dans le menu « Catégories »
export const categories: Category[] = [
  {
    slug: 'homme',
    label: 'Homme',
    description: 'Vêtements et chaussures pour homme',
    image: '/images/cat-homme.webp',
  },
  {
    slug: 'femme',
    label: 'Femme',
    description: 'Vêtements et chaussures pour femme',
    image: '/images/cat-femme.webp',
  },
  {
    slug: 'enfant',
    label: 'Enfant',
    description: 'Vêtements et chaussures pour enfant',
    image: '/images/cat-enfant.webp',
  },
  {
    slug: 'autres',
    label: 'Autres',
    description: 'Sacs, ceintures, bijoux et autres articles',
    image: '/images/cat-autres.webp',
  },
];
