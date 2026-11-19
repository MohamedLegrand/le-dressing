# le-dressing-web — Architecture

Site vitrine de la boutique **Le Dressing** : vêtements, chaussures et accessoires pour femme, homme et enfant.
Objectif : présenter la boutique et ses produits, et amener le visiteur à venir en magasin ou à commander par WhatsApp ou téléphone.
Pas de paiement en ligne.

---

## 1. Stack technique

| Besoin | Choix | Pourquoi |
|---|---|---|
| Build / dev server | **Vite** | Rapide, standard actuel pour React (CRA est abandonné) |
| UI | **React 19 + TypeScript** (strict) | Demandé ; balises `<title>`/`<meta>` gérées nativement par React 19 pour le SEO |
| Routing | **React Router 7** (mode bibliothèque) | Pages Catalogue / Produit / Contact… avec URLs propres |
| Styles | **Tailwind CSS 4** + variables CSS du thème | Thème jaune clair centralisé, responsive simple |
| 3D | **three + @react-three/fiber + @react-three/drei** | Scènes 3D écrites en composants React, chargées seulement là où elles servent |
| Formulaire contact | **react-hook-form + zod** | Validation typée |
| Envoi du formulaire | **EmailJS** (ou lien WhatsApp) | Aucun backend à héberger |
| Qualité | oxlint + Prettier | Code homogène (oxlint fourni par Vite, très rapide) |
| Tests | Vitest + Testing Library | Tests des composants clés et des filtres |
| Hébergement | Netlify / Vercel | Gratuit, HTTPS, déploiement à chaque push |

Les données produits sont d'abord des **fichiers TypeScript statiques** (`src/data/`), lus via une **couche service** (`src/services/`).
Plus tard, on pourra brancher un CMS (Strapi, Sanity…) ou une API **sans toucher aux composants** : seul le service change.

---

## 2. Plan du site (pages et routes)

```
/                         Accueil : bannière, catégories, nouveautés, promos, avis, CTA boutique
/boutique                 Catalogue complet avec filtres
/boutique/:categorie      homme | femme | enfant | autres (les chaussures sont une sous-catégorie de chaque public)
/produit/:slug            Fiche produit : galerie, tailles, couleurs, prix, bouton « Commander sur WhatsApp »
/nouveautes               Derniers arrivages
/promotions               Articles en solde
/a-propos                 Histoire de la boutique, valeurs, équipe
/contact                  Formulaire, adresse, carte Google Maps, horaires, réseaux sociaux
*                         Page 404
```

Filtres du catalogue : catégorie, sous-catégorie (robes, jeans, baskets…), taille, couleur, fourchette de prix, tri (nouveautés, prix ↑/↓).
Les filtres sont stockés **dans l'URL** (`?taille=M&couleur=noir`), ce qui permet de partager un lien filtré.

---

## 3. Arborescence

```
le-dressing-web/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/                 # photos produits et bannières (optimisées en .webp)
├── src/
│   ├── main.tsx                # point d'entrée : monte <App/>
│   ├── App.tsx                 # providers + router
│   ├── router.tsx              # définition des routes (pages chargées en lazy)
│   │
│   ├── styles/
│   │   ├── index.css           # import Tailwind + reset
│   │   └── theme.css           # variables du thème jaune clair (couleurs, polices, rayons)
│   │
│   ├── layouts/
│   │   └── MainLayout.tsx      # Header + <Outlet/> + Footer + bouton WhatsApp flottant
│   │
│   ├── pages/                  # une page = un dossier
│   │   ├── Home/
│   │   │   ├── HomePage.tsx
│   │   │   └── sections/       # HeroBanner, CategoryGrid, NewArrivals, PromoBanner, Testimonials
│   │   ├── Catalog/
│   │   │   ├── CatalogPage.tsx
│   │   │   └── components/     # FilterSidebar, SortSelect, ActiveFilters
│   │   ├── Product/
│   │   │   ├── ProductPage.tsx
│   │   │   └── components/     # ProductGallery, SizeSelector, ColorSelector, RelatedProducts
│   │   ├── NewArrivals/NewArrivalsPage.tsx
│   │   ├── Promotions/PromotionsPage.tsx
│   │   ├── About/AboutPage.tsx
│   │   ├── Contact/
│   │   │   ├── ContactPage.tsx
│   │   │   └── components/     # ContactForm, StoreMap, OpeningHours
│   │   └── NotFound/NotFoundPage.tsx
│   │
│   ├── components/             # composants réutilisables partout
│   │   ├── ui/                 # Button, Badge, Input, Select, Modal, Skeleton, Container…
│   │   ├── layout/             # Header, NavBar, MobileMenu, Footer, Breadcrumb
│   │   ├── product/            # ProductCard, ProductGrid, PriceTag, DiscountBadge
│   │   └── common/             # SectionTitle, WhatsAppButton, Seo, ScrollToTop
│   │
│   ├── data/                   # contenu statique (remplaçable par une API)
│   │   ├── products.ts
│   │   ├── categories.ts
│   │   ├── testimonials.ts
│   │   └── store.ts            # nom, adresse, téléphone, WhatsApp, horaires, réseaux
│   │
│   ├── services/               # accès aux données — seul endroit à modifier pour passer à une API
│   │   ├── productService.ts   # getProducts(filters), getProductBySlug, getNewArrivals, getPromotions
│   │   └── contactService.ts   # sendContactMessage
│   │
│   ├── hooks/
│   │   ├── useProducts.ts      # chargement + état loading/erreur
│   │   ├── useProductFilters.ts# lecture/écriture des filtres dans l'URL
│   │   └── useMediaQuery.ts
│   │
│   ├── types/
│   │   ├── product.ts          # Product, Category, Size, Color, Gender
│   │   └── store.ts            # StoreInfo, OpeningHours
│   │
│   ├── utils/
│   │   ├── formatPrice.ts      # format monétaire (devise à confirmer)
│   │   ├── whatsapp.ts         # construit le lien wa.me avec message pré-rempli
│   │   └── slugify.ts
│   │
│   └── constants/
│       └── routes.ts           # chemins centralisés : ROUTES.catalog, ROUTES.product(slug)…
│
├── .env.example                # VITE_EMAILJS_*, VITE_WHATSAPP_NUMBER
├── index.html
├── tsconfig.json               # strict + alias "@/*" → src/*
├── vite.config.ts
└── package.json
```

**Règles de dépendance** (pour garder le code propre) :

```
pages ──► components ──► ui
  │           │
  └──► hooks ─┴──► services ──► data
                      │
          types / utils / constants  (utilisables partout)
```

- Un composant de `components/` ne connaît jamais une page.
- Seuls `hooks/` et `services/` accèdent aux données. Les composants reçoivent tout par props.

---

## 4. Modèle de données

```ts
// src/types/product.ts
export type Gender = 'femme' | 'homme' | 'enfant' | 'mixte';
export type CategorySlug = 'homme' | 'femme' | 'enfant' | 'autres';

export interface Product {
  id: string;
  slug: string;              // "robe-fleurie-ete"
  name: string;
  description: string;
  category: CategorySlug;
  subCategory: string;       // "robes", "jeans", "baskets"…
  gender: Gender;
  price: number;
  oldPrice?: number;         // présent → article en promo
  images: string[];
  sizes: string[];           // ["S","M","L"] ou ["38","39","40"]
  colors: { name: string; hex: string }[];
  isNew: boolean;
  inStock: boolean;
  createdAt: string;         // ISO, utilisé pour trier les nouveautés
}

export interface ProductFilters {
  category?: CategorySlug;
  subCategory?: string;
  sizes?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: 'newest' | 'price-asc' | 'price-desc';
}
```

---

## 5. Thème « jaune clair »

Défini une seule fois dans `src/styles/theme.css` et exposé à Tailwind via `@theme` :

| Jeton | Valeur | Usage |
|---|---|---|
| `--color-primary-50`  | `#FFFDF0` | fond général des pages |
| `--color-primary-100` | `#FFF8D6` | fonds de sections et de cartes |
| `--color-primary-200` | `#FFEFA3` | survols, bandeaux |
| `--color-primary-400` | `#FFD84D` | boutons principaux, badges |
| `--color-primary-600` | `#E0B200` | survol des boutons, liens actifs |
| `--color-ink`         | `#2B2A26` | texte principal (bon contraste sur jaune) |
| `--color-muted`       | `#6B675C` | texte secondaire |
| `--color-accent`      | `#C2410C` | prix barrés et badges promo |
| `--font-heading`      | Playfair Display | titres (côté mode/élégant) |
| `--font-body`         | Inter | texte |

Le texte reste foncé (`--color-ink`) sur tous les fonds jaunes pour respecter le contraste WCAG AA.

---

## 6. Points transverses

- **Responsive mobile-first** : menu burger, grille produits 2 colonnes sur mobile, 4 sur desktop.
- **Performance** : pages chargées en lazy (`React.lazy`), images en `.webp` avec `loading="lazy"` et tailles fixées.
- **SEO** : composant `<Seo>` (title, description, Open Graph) sur chaque page, `sitemap.xml`, URLs lisibles.
  Si le référencement devient prioritaire, on pourra passer à un rendu côté serveur (React Router en mode framework ou Next.js).
- **Accessibilité** : HTML sémantique, `alt` sur toutes les images, navigation au clavier, focus visible.
- **Conversion** : bouton WhatsApp flottant, et sur chaque fiche produit un message pré-rempli (« Bonjour, je suis intéressé(e) par *Robe fleurie*, taille M… »).

---

## 7. Étapes de réalisation

1. Initialiser le projet (Vite + TS + Tailwind + Router + oxlint/Prettier, alias `@/`).
2. Thème et composants `ui/` (Button, Badge, Container…).
3. `MainLayout` : Header (navbar : logo · Catégories ▾ [Homme, Femme, Enfant, Autres] · Contact · À propos), menu mobile, Footer, bouton WhatsApp.
4. Types, données de démonstration et `productService`.
5. Page d'accueil.
6. Catalogue avec filtres dans l'URL, puis fiche produit.
7. Nouveautés, Promotions, À propos, Contact (formulaire + carte).
8. SEO, 404, optimisation des images, tests.
9. Déploiement.

## 8. Informations à fournir par la boutique

- Logo, photos des produits et de la boutique.
- Adresse, téléphone, numéro WhatsApp, horaires, liens réseaux sociaux.
- Devise affichée (FCFA, €, MAD…).
- Liste des sous-catégories réellement vendues.
