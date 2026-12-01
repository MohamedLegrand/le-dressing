/**
 * Couleurs du « 237 » : vert, rouge, jaune (dans cet ordre).
 * Teintes du drapeau légèrement avivées pour rester bien lisibles sur la pastille sombre.
 */
const DIGITS = [
  { char: '2', color: '#00A651' }, // vert
  { char: '3', color: '#E8202A' }, // rouge
  { char: '7', color: '#FCD116' }, // jaune
];
const WORD_COLOR = '#FCD116'; // « Le Dressing » en jaune

interface LogoProps {
  className?: string;
  /**
   * - `color` (défaut) : « Le Dressing » jaune + « 237 » vert-rouge-jaune (sur fond sombre)
   * - `badge` : même logo dans une pastille sombre, lisible sur fond jaune
   * - `watermark` : « Le Dressing » dans la couleur du texte, « 237 » en vert-rouge-jaune (filigrane)
   */
  variant?: 'color' | 'badge' | 'watermark';
}

/** Logo « Le Dressing 237 » */
export function Logo({ className = 'text-2xl', variant = 'color' }: LogoProps) {
  const word = (
    <span
      className={`inline-flex items-baseline gap-[0.25em] leading-none whitespace-nowrap ${variant === 'badge' ? '' : className}`}
    >
      <span
        className="font-heading font-bold"
        style={variant === 'watermark' ? undefined : { color: WORD_COLOR }}
      >
        Le Dressing
      </span>
      <span className="font-display font-black tracking-tight">
        {DIGITS.map((d) => (
          <span key={d.char} style={{ color: d.color }}>
            {d.char}
          </span>
        ))}
      </span>
    </span>
  );

  if (variant !== 'badge') return word;
  return (
    <span
      className={`inline-flex items-center rounded-full bg-ink px-[0.6em] py-[0.35em] ${className}`}
    >
      {word}
    </span>
  );
}
