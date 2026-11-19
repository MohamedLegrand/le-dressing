import type { CategorySlug } from '@/types/product';

export const ROUTES = {
  home: '/',
  catalog: '/boutique',
  category: (slug: CategorySlug) => `/boutique/${slug}`,
  product: (slug: string) => `/produit/${slug}`,
  newArrivals: '/nouveautes',
  promotions: '/promotions',
  about: '/a-propos',
  contact: '/contact',
} as const;
