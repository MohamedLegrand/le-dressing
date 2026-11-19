import { createBrowserRouter } from 'react-router';
import { RouteError } from '@/components/common/RouteError';
import { MainLayout } from '@/layouts/MainLayout';

// Chaque page est chargée à la demande (code splitting)
export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        // Erreur de chargement d'une page : message affiché DANS la mise en page (menu + pied de page conservés)
        errorElement: <RouteError />,
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('@/pages/Home/HomePage')).HomePage }),
          },
          {
            path: 'boutique',
            lazy: async () => ({
              Component: (await import('@/pages/Catalog/CatalogPage')).CatalogPage,
            }),
          },
          {
            path: 'boutique/:categorie',
            lazy: async () => ({
              Component: (await import('@/pages/Catalog/CatalogPage')).CatalogPage,
            }),
          },
          {
            path: 'produit/:slug',
            lazy: async () => ({
              Component: (await import('@/pages/Product/ProductPage')).ProductPage,
            }),
          },
          {
            path: 'nouveautes',
            lazy: async () => ({
              Component: (await import('@/pages/NewArrivals/NewArrivalsPage')).NewArrivalsPage,
            }),
          },
          {
            path: 'promotions',
            lazy: async () => ({
              Component: (await import('@/pages/Promotions/PromotionsPage')).PromotionsPage,
            }),
          },
          {
            path: 'a-propos',
            lazy: async () => ({ Component: (await import('@/pages/About/AboutPage')).AboutPage }),
          },
          {
            path: 'contact',
            lazy: async () => ({
              Component: (await import('@/pages/Contact/ContactPage')).ContactPage,
            }),
          },
          {
            path: '*',
            lazy: async () => ({
              Component: (await import('@/pages/NotFound/NotFoundPage')).NotFoundPage,
            }),
          },
        ],
      },
    ],
  },
]);
