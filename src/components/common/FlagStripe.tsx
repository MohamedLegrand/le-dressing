/** Fine bande tricolore vert · rouge · jaune (couleurs du Cameroun, comme le « 237 » du logo) */
export function FlagStripe({ className = 'h-1' }: { className?: string }) {
  return (
    <div aria-hidden className={`flex w-full ${className}`}>
      <span className="flex-1 bg-flag-green" />
      <span className="flex-1 bg-flag-red" />
      <span className="flex-1 bg-flag-yellow" />
    </div>
  );
}
