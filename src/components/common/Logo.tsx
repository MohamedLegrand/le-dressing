/** Couleurs du drapeau camerounais pour « 237 » */
const FLAG = { green: '#007A5E', red: '#CE1126', yellow: '#FCD116' };

interface LogoProps {
  className?: string;
}

/** Logo « Le Dressing 237 » : « Le Dressing » en jaune, « 237 » en vert-rouge-jaune */
export function Logo({ className = 'text-2xl' }: LogoProps) {
  return (
    <span className={`inline-flex items-baseline gap-[0.25em] leading-none whitespace-nowrap ${className}`}>
      <span className="font-heading font-bold" style={{ color: FLAG.yellow }}>
        Le Dressing
      </span>
      <span className="font-display font-black tracking-tight">
        <span style={{ color: FLAG.green }}>2</span>
        <span style={{ color: FLAG.red }}>3</span>
        <span style={{ color: FLAG.yellow }}>7</span>
      </span>
    </span>
  );
}
