import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BerandaPage } from './pages/BerandaPage';
import { TentangSayaPage } from './pages/TentangSayaPage';
import { PortofolioPage } from './pages/PortofolioPage';
import { KontakPage } from './pages/KontakPage';
import type { PageId } from './data/portfolioData';

const PAGE_TITLES: Record<PageId, string> = {
  beranda: 'Beranda — Zilva Liskiyah',
  'tentang-saya': 'Tentang Saya — Zilva Liskiyah',
  portofolio: 'Portofolio / Proyek — Zilva Liskiyah',
  kontak: 'Kontak — Zilva Liskiyah',
};

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '');
  if (
    hash === 'beranda' ||
    hash === 'tentang-saya' ||
    hash === 'portofolio' ||
    hash === 'kontak'
  ) {
    return hash;
  }
  return 'beranda';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCenteredPage = currentPage === 'beranda' || currentPage === 'tentang-saya';

  return (
    <div className="min-h-screen flex flex-col bg-light-secondary-container text-light-on-secondary-container font-body">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className={`flex-1 ${isCenteredPage ? 'flex items-center' : ''}`}>
        {currentPage === 'beranda' && <BerandaPage onNavigate={handleNavigate} />}
        {currentPage === 'tentang-saya' && <TentangSayaPage />}
        {currentPage === 'portofolio' && <PortofolioPage onNavigate={handleNavigate} />}
        {currentPage === 'kontak' && <KontakPage />}
      </main>

      <Footer />
    </div>
  );
}
