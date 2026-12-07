import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Categories from "./components/Categories";
import CompetitionDetails from "./components/CompetitionDetails";
import Schedule from "./components/Schedule";
// import TicketSection from "./components/TicketSection";
// import Merchandise from "./components/Merchandise";
import SponsorSection from "./components/SponsorSection";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";
import Cart from "./components/Cart";
import { CartProvider } from "./context/CartContext";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";
import GlobalBackground from "./components/common/GlobalBackground";
import LoadingScreen from "./components/common/LoadingScreen";
import FloatingQuickActions from "./components/common/FloatingQuickActions";
import { getCurrentUser, onAuthStateChange } from "./services/authService";
import { SITE_CONFIG } from "./config/siteConfig";



function App() {
  const [isAdminView, setIsAdminView] = useState(() => {
    return (
      window.location.pathname.startsWith('/admin') ||
      window.location.hash === '#admin' ||
      window.location.search.includes('page=admin')
    );
  });
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(() => {
    try {
      return !sessionStorage.getItem('wk_loaded_once');
    } catch {
      return true;
    }
  });

  const handleDismissLoading = () => {
    setIsLoading(false);
    try {
      sessionStorage.setItem('wk_loaded_once', '1');
    } catch {
      // Abaikan jika sessionStorage tidak tersedia
    }
  };

  // Inisialisasi awal & loading screen halus (hanya tampil pada kunjungan pertama per sesi)
  useEffect(() => {
    if (!isLoading) return undefined;
    const timer = setTimeout(() => {
      handleDismissLoading();
    }, 2000);

    return () => clearTimeout(timer);
  }, [isLoading]);

  useEffect(() => {
    const handleHashChange = () => {
      if (
        window.location.pathname.startsWith('/admin') ||
        window.location.hash === '#admin' ||
        window.location.search.includes('page=admin')
      ) {
        setIsAdminView(true);
      } else {
        setIsAdminView(false);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);

    // Cek auth saat ini
    getCurrentUser().then((user) => {
      if (user) setCurrentUser(user);
    });

    const { data: authListener } = onAuthStateChange((_event, session) => {
      setCurrentUser(session?.user || null);
    });

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  if (isAdminView) {
    if (currentUser) {
      return (
        <AdminDashboard
          currentUser={currentUser}
          onLogout={() => setCurrentUser(null)}
          onBackToSite={() => {
            setIsAdminView(false);
            window.location.hash = '';
          }}
        />
      );
    }
    return (
      <AdminLogin
        onLoginSuccess={(user) => setCurrentUser(user)}
        onBackToSite={() => {
          setIsAdminView(false);
          window.location.hash = '';
        }}
      />
    );
  }

  return (
    <CartProvider>
      <Helmet>
        <html lang="id" />
        <title>
          {SITE_CONFIG.festivalName} SMPIT DQM Putri {SITE_CONFIG.edition} | Lomba SD & SMP - {SITE_CONFIG.schoolName}
        </title>
        <meta
          name="description"
          content={`${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}: ${SITE_CONFIG.tagline}. Kompetisi pelajar SD/MI & SMP/MTs, Wonder Talk, dan Wonder Concert pada ${SITE_CONFIG.dates} di ${SITE_CONFIG.schoolName}.`}
        />
        <meta property="og:title" content={`${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition} | Lomba SD & SMP — ${SITE_CONFIG.schoolName}`} />
        <meta property="og:description" content={`${SITE_CONFIG.tagline}. Timeline: ${SITE_CONFIG.dates}. Daftar lomba & cek juknis resmi sekarang!`} />
        <link rel="icon" href="/favicon.ico" />
      </Helmet>

      {/* Loading Screen Awal dengan Transisi Halus (1x per sesi + tombol Lewati) */}
      <AnimatePresence>
        {isLoading && <LoadingScreen key="festival-loader" onSkip={handleDismissLoading} />}
      </AnimatePresence>

      <div className="min-h-screen relative overflow-x-hidden text-gray-900 selection:bg-wk-gold selection:text-wk-darkRed">
        {/* Background Tunggal Global & Dekorasi Partikel Animasi Ringan */}
        <GlobalBackground />

        {/* Konten Halaman Utama Website */}
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <About />
          <Categories />
          <CompetitionDetails />
          <Schedule />
          {/* <TicketSection />
          <Merchandise /> */}
          <SponsorSection />
          <FAQ />
          <CTA />
          <Footer />
          <FloatingQuickActions />
          <Cart />
          <Toaster />
        </div>
      </div>
    </CartProvider>
  );
}

export default App;
