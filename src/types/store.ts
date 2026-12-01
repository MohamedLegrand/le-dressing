export interface OpeningHours {
  /** Libellé affiché, ex. « Lundi – Vendredi » */
  label: string;
  /** Jours concernés : 0 = dimanche, 1 = lundi … 6 = samedi */
  days: number[];
  /** Heures au format "HH:MM" ; absentes = fermé */
  open?: string;
  close?: string;
}

export interface StoreInfo {
  name: string;
  slogan: string;
  about: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  whatsapp: string;
  currency: string;
  locale: string;
  /** Position exacte de la boutique (OpenStreetMap) */
  location: { lat: number; lng: number; landmark: string };
  openingHours: OpeningHours[];
  socials: { facebook?: string; instagram?: string };
}

export interface Testimonial {
  id: string;
  author: string;
  text: string;
  rating: number;
}
