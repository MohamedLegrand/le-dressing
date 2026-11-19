import { store } from '@/data/store';

interface SeoProps {
  title: string;
  description?: string;
  image?: string;
  /** Empêche l'indexation par les moteurs de recherche (ex. page 404) */
  noIndex?: boolean;
}

/** React 19 remonte automatiquement ces balises dans <head> */
export function Seo({ title, description = store.slogan, image, noIndex }: SeoProps) {
  const fullTitle = `${title} | ${store.name}`;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {image && <meta property="og:image" content={image} />}
      {noIndex && <meta name="robots" content="noindex" />}
    </>
  );
}
