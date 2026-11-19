import { Link } from 'react-router';

interface BackLinkProps {
  to: string;
  label: string;
}

/** Lien de retour avec une flèche (ex. « ← Accueil ») */
export function BackLink({ to, label }: BackLinkProps) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-3 text-sm font-semibold text-ink/80 transition-colors hover:text-ink"
    >
      <span
        aria-hidden
        className="flex size-9 items-center justify-center rounded-full border border-ink/20 text-base transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-primary-50"
      >
        ←
      </span>
      {label}
    </Link>
  );
}
