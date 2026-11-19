import { BackLink } from '@/components/common/BackLink';
import { Seo } from '@/components/common/Seo';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { store } from '@/data/store';
import { mapsSearchLink } from '@/utils/maps';
import { ContactForm } from './components/ContactForm';

export function ContactPage() {
  return (
    <Container className="py-10 sm:py-14">
      <Seo
        title="Contact"
        description={`Contactez ${store.name} — ${store.address}, ${store.city}.`}
      />
      <BackLink to={ROUTES.home} label="Accueil" />

      <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight uppercase sm:text-5xl">
        Contact
      </h1>
      <p className="mt-2 text-ink/70">Écrivez-nous, nous vous répondrons rapidement.</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Formulaire */}
        <section className="rounded-3xl bg-white p-6 ring-1 ring-ink/10 sm:p-10">
          <ContactForm />
        </section>

        {/* Carte de la boutique */}
        <section className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10">
          <iframe
            title={`Plan d’accès — ${store.name}, ${store.address}`}
            src={store.mapEmbedUrl}
            className="min-h-[320px] w-full flex-1 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:px-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-ink/50 uppercase">
                La boutique
              </p>
              <p className="font-semibold">
                {store.address}, {store.city}
              </p>
            </div>
            <a
              href={mapsSearchLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-ink px-5 py-2 text-sm font-semibold transition-colors hover:bg-ink hover:text-primary-50"
            >
              Itinéraire
            </a>
          </div>
        </section>
      </div>
    </Container>
  );
}
