import type { StoreInfo } from '@/types/store';

// ⚠ INFORMATIONS FICTIVES (pour la maquette) — à remplacer par les vraies informations de la boutique
export const store: StoreInfo = {
  name: 'Le Dressing 237',
  slogan: 'La mode pour toute la famille',
  about:
    'Vêtements, chaussures et accessoires pour femme, homme et enfant. Des pièces choisies avec soin, des nouveautés régulières et des conseils personnalisés en boutique.',
  address: 'Awae Escalier',
  city: 'Yaoundé, Cameroun',
  phone: '+237 6 90 00 00 00',
  email: 'contact@ledressing237.cm',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER ?? '',
  currency: 'XAF', // franc CFA (Afrique centrale) → « 45 000 FCFA »
  locale: 'fr-CM',
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent('Awae Escalier, Yaoundé, Cameroun')}&output=embed`,
  openingHours: [
    { label: 'Lundi – Vendredi', days: [1, 2, 3, 4, 5], open: '09:00', close: '19:00' },
    { label: 'Samedi', days: [6], open: '09:00', close: '20:00' },
    { label: 'Dimanche', days: [0] },
  ],
  // Comptes fictifs — une entrée vide n'est pas affichée
  socials: {
    instagram: 'https://www.instagram.com/ledressing237',
    facebook: 'https://www.facebook.com/ledressing237',
    tiktok: 'https://www.tiktok.com/@ledressing237',
  },
};
