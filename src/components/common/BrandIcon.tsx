import { brands, type Brand } from '@/constants/brands';

export function BrandIcon({ brand, className = 'size-5' }: { brand: Brand; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={brands[brand].path} />
    </svg>
  );
}
