import { store } from '@/data/store';

export function formatPrice(value: number): string {
  return new Intl.NumberFormat(store.locale, {
    style: 'currency',
    currency: store.currency,
  }).format(value);
}
