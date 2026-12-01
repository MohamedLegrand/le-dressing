import { formatPrice } from '@/utils/formatPrice';

interface PriceTagProps {
  price: number;
  className?: string;
}

/** Prix en francs CFA (un seul prix, jamais de prix barré) */
export function PriceTag({ price, className = '' }: PriceTagProps) {
  return (
    <p className={`font-display font-extrabold tabular-nums ${className}`}>{formatPrice(price)}</p>
  );
}
