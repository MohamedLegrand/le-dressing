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
