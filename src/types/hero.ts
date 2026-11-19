export interface HeroLook {
  /** Chemin dans /public — article détouré (fond transparent), affiché en entier */
  src: string;
  alt: string;
  /** Article correspondant dans le catalogue (prix, fiche produit) */
  productSlug?: string;
  /** Couleur dominante du vêtement : teinte le fond de la bannière et le nom du look */
  color: string;
  /** Nom du look, affiché en écriture manuscrite */
  name: string;
  /** Pièces qui composent le look (étiquettes) */
  tags: string[];
  description: string;
}

export interface HeroSlide {
  id: string;
  /** Nom court de la collection (pastilles, messages) */
  pill: string;
  /** Couleur de la pastille « Trouvez votre style » */
  swatch: string;
  /** Grand titre en capitales */
  title: string;
  /** Ligne de caractéristiques de la collection */
  tagline: string;
  cta: { label: string; to: string };
  /** Une collection sans look n'apparaît pas dans la bannière */
  looks: HeroLook[];
}
