export type Gender = 'femme' | 'homme' | 'enfant' | 'mixte';
export type CategorySlug = 'homme' | 'femme' | 'enfant' | 'autres';
export type SortOption = 'newest' | 'price-asc' | 'price-desc';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: CategorySlug;
  subCategory: string;
  gender: Gender;
  price: number;
  /** Présent → l'article est en promotion */
  oldPrice?: number;
  /** Images détourées (fond transparent), affichées en entier */
  images: string[];
  /** Couleur dominante du vêtement : teinte le fond des cartes */
  color: string;
  /** Pièces qui composent l'article / le look */
  pieces: string[];
  sizes: string[];
  colors: ProductColor[];
  isNew: boolean;
  inStock: boolean;
  /** Date ISO, utilisée pour trier les nouveautés */
  createdAt: string;
}

export interface Category {
  slug: CategorySlug;
  label: string;
  description: string;
  image: string;
}

export interface ProductFilters {
  category?: CategorySlug;
  subCategory?: string;
  sizes?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: SortOption;
}
