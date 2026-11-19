import { siFacebook, siInstagram, siTiktok, siWhatsapp, type SimpleIcon } from 'simple-icons';

/** Logos officiels des réseaux sociaux (source : Simple Icons) */
export const brands = {
  instagram: siInstagram,
  facebook: siFacebook,
  tiktok: siTiktok,
  whatsapp: siWhatsapp,
} satisfies Record<string, SimpleIcon>;

export type Brand = keyof typeof brands;
