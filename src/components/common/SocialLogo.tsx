import { SOCIALS, type SocialNetwork } from '@/constants/socials';

/** Logo officiel d'un réseau social (image fournie par la boutique) */
export function SocialLogo({
  network,
  className = 'size-5',
}: {
  network: SocialNetwork;
  className?: string;
}) {
  return (
    <img
      src={SOCIALS[network].logo}
      alt=""
      aria-hidden
      width={128}
      height={128}
      decoding="async"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
