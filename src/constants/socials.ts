/** Logos des réseaux sociaux fournis par la boutique (public/reseaux-sociaux/) */
export const SOCIALS = {
  facebook: { label: 'Facebook', logo: '/reseaux-sociaux/facebook.png' },
  instagram: { label: 'Instagram', logo: '/reseaux-sociaux/instagram.png' },
  whatsapp: { label: 'WhatsApp', logo: '/reseaux-sociaux/whatsapp.png' },
} as const;

export type SocialNetwork = keyof typeof SOCIALS;
