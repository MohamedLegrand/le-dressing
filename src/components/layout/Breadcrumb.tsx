import { Link } from 'react-router';

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Fil d’Ariane" className="mb-6 text-sm text-muted">
      {items.map((c, i) => (
        <span key={c.label}>
          {i > 0 && ' / '}
          {c.to ? (
            <Link to={c.to} className="inline-flex min-h-10 items-center hover:text-ink">
              {c.label}
            </Link>
          ) : (
            <span className="text-ink">{c.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
