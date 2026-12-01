import { useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  contactWhatsAppLink,
  isEmailConfigured,
  sendContactMessage,
} from '@/services/contactService';

const schema = z.object({
  name: z.string().trim().min(2, 'Indiquez votre nom.'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s.-]{8,}$/, 'Indiquez un numéro de téléphone valide.'),
  message: z.string().trim().min(10, 'Votre message doit contenir au moins 10 caractères.'),
});

type FormValues = z.infer<typeof schema>;
type Status = 'idle' | 'sent' | 'error';

const inputClass =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-base text-ink sm:text-sm placeholder:text-ink/40 transition-colors focus:border-ink focus:outline-none aria-invalid:border-[#CE1126]';

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-[#CE1126]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const viaEmail = isEmailConfigured();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', message: '' },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      if (viaEmail) await sendContactMessage(values);
      else window.open(contactWhatsAppLink(values), '_blank', 'noopener,noreferrer');
      setStatus('sent');
      reset();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="py-6">
        <h3 className="font-display text-2xl font-extrabold uppercase">Merci !</h3>
        <p className="mt-2 text-ink/75">
          {viaEmail
            ? 'Votre message a bien été envoyé. Nous vous répondrons au plus vite.'
            : 'Votre message est prêt dans WhatsApp : il ne vous reste plus qu’à appuyer sur « Envoyer ».'}
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 rounded-full border-2 border-ink px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-primary-50"
        >
          Écrire un autre message
        </button>
      </div>
    );
  }

  const describedBy = (field: keyof FormValues) => (errors[field] ? `${field}-error` : undefined);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <Field id="name" label="Nom" error={errors.name?.message}>
        <input
          id="name"
          autoComplete="name"
          placeholder="Votre nom"
          className={inputClass}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy('name')}
          {...register('name')}
        />
      </Field>
      <Field id="phone" label="Téléphone" error={errors.phone?.message}>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+237 6 00 00 00 00"
          className={inputClass}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={describedBy('phone')}
          {...register('phone')}
        />
      </Field>
      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          placeholder="Votre message…"
          className={`${inputClass} resize-y`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          {...register('message')}
        />
      </Field>

      {status === 'error' && (
        <p className="rounded-xl bg-[#CE1126]/10 px-4 py-3 text-sm text-[#CE1126]" role="alert">
          L’envoi a échoué. Réessayez dans un instant.
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-primary-50 transition-colors hover:bg-flag-green disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? 'Envoi…' : 'Envoyer'}
      </button>
    </form>
  );
}
