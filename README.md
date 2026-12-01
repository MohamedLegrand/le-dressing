# le-dressing-web

Site vitrine de la boutique **Le Dressing** : React 19, TypeScript, Vite, Tailwind CSS 4 et React Router 7.
L'architecture est décrite dans [ARCHITECTURE.md](ARCHITECTURE.md).

## Démarrer

```bash
cp .env.example .env   # renseigner le numéro WhatsApp et les clés EmailJS
npm install
npm run dev
```

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | serveur de développement |
| `npm run build` | vérification TypeScript + build de production dans `dist/` |
| `npm run preview` | prévisualiser le build |
| `npm run lint` | analyse du code (oxlint) |
| `npm run format` | formatage (Prettier) |
| `npm test` | tests (Vitest) |

## Application installable (PWA) et responsive

- **Fichiers** : `public/manifest.webmanifest`, `public/sw.js` (service worker), `public/offline.html`, icônes dans `public/icons/`.
- Le service worker n'est actif que sur le **site construit** : pour tester l'installation et le mode hors connexion,
  lancez `npm run build && npm run preview`, puis ouvrez l'adresse affichée.
- Après une mise en ligne qui change la stratégie de cache, incrémentez `VERSION` dans `public/sw.js`.
- En production, le site doit être servi en **HTTPS** (géolocalisation et PWA l'exigent).
- Mobile : barre d'onglets en bas (`MobileTabBar`), menu plein écran, zones tactiles ≥ 40 px, encoches iPhone gérées.
  Téléphone à l'horizontale : variante Tailwind `landscape-phone:`. Très grands écrans : le texte grandit automatiquement.
