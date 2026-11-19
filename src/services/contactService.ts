import emailjs from '@emailjs/browser';
import { store } from '@/data/store';
import { buildWhatsAppLink } from '@/utils/whatsapp';

export interface ContactMessage {
  name: string;
  phone: string;
  message: string;
}

const env = import.meta.env;

/** L'envoi par e-mail (EmailJS) est-il configuré dans .env ? Sinon, le formulaire passe par WhatsApp. */
export const isEmailConfigured = () =>
  Boolean(
    env.VITE_EMAILJS_SERVICE_ID && env.VITE_EMAILJS_TEMPLATE_ID && env.VITE_EMAILJS_PUBLIC_KEY,
  );

export async function sendContactMessage(data: ContactMessage): Promise<void> {
  if (!isEmailConfigured()) throw new Error('EmailJS n’est pas configuré (voir .env.example)');
  await emailjs.send(
    env.VITE_EMAILJS_SERVICE_ID!,
    env.VITE_EMAILJS_TEMPLATE_ID!,
    { ...data },
    {
      publicKey: env.VITE_EMAILJS_PUBLIC_KEY,
    },
  );
}

/** Lien WhatsApp avec le message du formulaire déjà rédigé */
export function contactWhatsAppLink(data: ContactMessage): string {
  return buildWhatsAppLink(
    `Bonjour ${store.name},\n\n${data.message}\n\n${data.name} — ${data.phone}`,
  );
}
