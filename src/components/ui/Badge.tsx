import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'primary' | 'accent';
}

export function Badge({ children, tone = 'primary' }: BadgeProps) {
  const styles = tone === 'accent' ? 'bg-accent text-white' : 'bg-primary-400 text-ink';
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles}`}>{children}</span>
  );
}
