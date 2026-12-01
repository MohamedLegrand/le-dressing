import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MobileTabBar } from '@/components/layout/MobileTabBar';

export function MainLayout() {
  return (
    // Sur mobile, réserve la place de la barre d'onglets du bas (+ zone de sécurité iPhone)
    <div className="flex min-h-svh flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0 landscape-phone:pb-0">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Suspense fallback={<p className="py-20 text-center text-muted">Chargement…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileTabBar />
    </div>
  );
}
