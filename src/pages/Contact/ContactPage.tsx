import { BackLink } from '@/components/common/BackLink';
import { Seo } from '@/components/common/Seo';
import { StoreMap } from '@/components/common/StoreMap';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { store } from '@/data/store';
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

        {/* Carte OpenStreetMap de la boutique + géolocalisation du visiteur */}
        <StoreMap />
      </div>
    </Container>
  );
}
