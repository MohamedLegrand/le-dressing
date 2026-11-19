import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import type { ProductFilters, SortOption } from '@/types/product';

const toNumber = (v: string | null) => (v === null || v === '' ? undefined : Number(v));
const toList = (v: string | null) => (v ? v.split(',') : undefined);

/** Filtres du catalogue stockés dans l'URL (?taille=M,L&couleur=Noir&tri=price-asc) */
export function useProductFilters() {
  const [params, setParams] = useSearchParams();

  const filters = useMemo<Omit<ProductFilters, 'category'>>(
    () => ({
      subCategory: params.get('type') ?? undefined,
      sizes: toList(params.get('taille')),
      colors: toList(params.get('couleur')),
      minPrice: toNumber(params.get('min')),
      maxPrice: toNumber(params.get('max')),
      sort: (params.get('tri') as SortOption | null) ?? undefined,
    }),
    [params],
  );

  const setFilter = useCallback(
    (key: 'type' | 'taille' | 'couleur' | 'min' | 'max' | 'tri', value?: string | string[]) => {
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        const v = Array.isArray(value) ? value.join(',') : value;
        if (v) next.set(key, v);
        else next.delete(key);
        return next;
      });
    },
    [setParams],
  );

  const resetFilters = useCallback(() => setParams({}), [setParams]);

  return { filters, setFilter, resetFilters };
}
