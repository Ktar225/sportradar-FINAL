import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CookieBanner from '../components/CookieBanner';

export default function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* ✅ Bandeau cookies RGPD */}
      <CookieBanner />

      <Footer />
    </div>
  );
}
