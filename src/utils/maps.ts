import { store } from '@/data/store';

/** Lien Google Maps (recherche de l'adresse de la boutique) */
export const mapsSearchLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.address}, ${store.city}`)}`;
