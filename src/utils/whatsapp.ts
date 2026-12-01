import { store } from '@/data/store';

/** Construit un lien wa.me avec un message pré-rempli */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function productOrderMessage(productName: string, size?: string, color?: string): string {
  const details = [size && `taille ${size}`, color && `couleur ${color}`]
    .filter(Boolean)
    .join(', ');
  return `Bonjour, je suis intéressé(e) par « ${productName} »${details ? ` (${details})` : ''}.`;
}
