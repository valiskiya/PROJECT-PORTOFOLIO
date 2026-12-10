import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PageId } from '../data/portfolioData';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-20 bg-light-outline-variant border-b border-light-outline">
      <div className="max-w-6xl mx-auto px-6 sm:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('beranda');
          }}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
        >
          <span
            className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md shrink-0"
            aria-hidden="true"
          >
            ZL
          </span>
          <span className="font-headline text-title-lg text-light-primary whitespace-nowrap shrink-0">
            Zilva Liskiyah
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi utama" className="hidden sm:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`font-body text-label-lg whitespace-nowrap shrink-0 border-b-2 pb-1 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-t ${
                  isActive
                    ? 'text-light-primary font-semibold border-light-primary'
                    : 'text-light-on-surface hover:text-light-primary border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface/70 text-light-primary border border-light-outline hover:bg-light-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="sm:hidden border-t border-light-outline bg-light-outline-variant px-6 py-4 flex flex-col gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`px-3 py-2.5 rounded font-body text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary font-semibold'
                    : 'text-light-on-surface hover:bg-light-surface/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
