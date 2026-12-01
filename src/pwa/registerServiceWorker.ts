/** Enregistre le service worker (uniquement sur le site construit, pas en développement) */
export function registerServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.error('Service worker non enregistré :', err);
    });
  });
}
