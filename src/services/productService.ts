import { products } from '@/data/products';
import type { Product, ProductFilters } from '@/types/product';

// Seul fichier à modifier pour brancher une API ou un CMS : les signatures restent identiques.

function applyFilters(list: Product[], f: ProductFilters): Product[] {
  let result = list.filter(
    (p) =>
      (!f.category || p.category === f.category) &&
      (!f.subCategory || p.subCategory === f.subCategory) &&
      (!f.sizes?.length || p.sizes.some((s) => f.sizes!.includes(s))) &&
      (!f.colors?.length || p.colors.some((c) => f.colors!.includes(c.name))) &&
      (f.minPrice === undefined || p.price >= f.minPrice) &&
      (f.maxPrice === undefined || p.price <= f.maxPrice),
  );

  if (f.sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
  else if (f.sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
  else result = [...result].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return result;
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  return applyFilters(products, filters);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  return applyFilters(
    products.filter((p) => p.isNew),
    { sort: 'newest' },
  ).slice(0, limit);
}

export async function getPromotions(): Promise<Product[]> {
  return products.filter((p) => p.oldPrice !== undefined);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
