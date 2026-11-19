import { Seo } from '@/components/common/Seo';
import { Container } from '@/components/ui/Container';
import { store } from '@/data/store';

export function AboutPage() {
  return (
    <Container className="py-12">
      <Seo title="À propos" />
      <h1 className="mb-6 text-3xl font-bold">À propos de {store.name}</h1>
      <p className="max-w-2xl text-muted">
        L’histoire de la boutique, ses valeurs et son équipe (contenu à fournir).
      </p>
    </Container>
  );
}
