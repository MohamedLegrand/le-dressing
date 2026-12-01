import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';

/** Page d'erreur affichée si une page ne peut pas se charger (ex. après une mise à jour du site) */
export function RouteError() {
  const error = useRouteError();
  const isChunkError =
    error instanceof Error &&
    /dynamically imported module|Importing a module script failed/i.test(error.message);
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl font-extrabold uppercase">
        {notFound ? 'Page introuvable' : 'Oups, un souci de chargement'}
      </h1>
      <p className="mx-auto mt-4 max-w-md text-ink/70">
        {isChunkError
          ? 'Le site vient d’être mis à jour. Rechargez la page pour afficher la dernière version.'
          : 'Une erreur est survenue. Rechargez la page ou revenez à l’accueil.'}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-primary-50 hover:bg-flag-green"
        >
          Recharger la page
        </button>
        <Link
          to={ROUTES.home}
          className="rounded-full border-2 border-ink px-6 py-3 text-sm font-semibold hover:bg-ink hover:text-primary-50"
        >
          Retour à l’accueil
        </Link>
      </div>
    </Container>
  );
}
