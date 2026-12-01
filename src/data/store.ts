import type { StoreInfo } from '@/types/store';

// ⚠ INFORMATIONS FICTIVES (pour la maquette) — à remplacer par les vraies informations de la boutique
export const store: StoreInfo = {
  name: 'Le Dressing 237',
  slogan: 'La mode pour toute la famille',
  about:
    'Vêtements, chaussures et accessoires pour femme, homme et enfant. Des pièces choisies avec soin, des nouveautés régulières et des conseils personnalisés en boutique.',
  address: 'Awae Escalier, à côté de Dovv',
  city: 'Yaoundé, Cameroun',
  phone: '+237 6 90 00 00 00',
  email: 'contact@ledressing237.cm',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER ?? '',
  currency: 'XAF', // franc CFA (Afrique centrale) → « 45 000 FCFA »
  locale: 'fr-CM',
  // Repère OpenStreetMap : « Dovv Awae » (nœud OSM 13995852734) — la boutique est juste à côté
  location: { lat: 3.8291988, lng: 11.5533367, landmark: 'Juste à côté de Dovv Awae' },
  openingHours: [
    { label: 'Lundi – Vendredi', days: [1, 2, 3, 4, 5], open: '09:00', close: '19:00' },
    { label: 'Samedi', days: [6], open: '09:00', close: '20:00' },
    { label: 'Dimanche', days: [0] },
  ],
  // Comptes fictifs (Facebook, Instagram) — une entrée vide n'est pas affichée ; WhatsApp utilise VITE_WHATSAPP_NUMBER
  socials: {
    instagram: 'https://www.instagram.com/ledressing237',
    facebook: 'https://www.facebook.com/ledressing237',
  },
};
