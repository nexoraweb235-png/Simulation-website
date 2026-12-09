import { useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { SITE_INFO } from '../data/site';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleKeunggulanClick = () => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: 'keunggulan' } });
    } else {
      const target = document.getElementById('keunggulan');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center min-h-[44px] text-[15px] leading-[20px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-1 ${
      isActive
        ? 'text-white border-b-2 border-accent'
        : 'text-white hover:text-accent'
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center min-h-[44px] text-[15px] leading-[20px] font-semibold py-2 px-2 rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
      isActive ? 'text-accent bg-primary-soft/60' : 'text-white hover:text-accent'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <header className="sticky top-0 z-40 bg-primary text-on-primary border-b border-primary-soft">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-sm bg-accent text-on-accent flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[18px] sm:text-[20px]"
                aria-hidden="true"
              >
                domain
              </span>
            </span>
            <span className="flex flex-col min-w-0">
              <span className="font-headline text-[13px] sm:text-[16px] leading-[18px] sm:leading-[22px] font-bold text-white tracking-tight whitespace-nowrap">
                {SITE_INFO.brandHeader}
              </span>
              <span className="text-[12px] leading-[16px] font-medium text-primary-tint hidden sm:inline truncate">
                {SITE_INFO.tagline}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-6"
          >
            <NavLink to="/katalog" className={navLinkClass}>
              Katalog
            </NavLink>
            <button
              type="button"
              onClick={handleKeunggulanClick}
              className="inline-flex items-center min-h-[44px] text-[15px] leading-[20px] font-semibold text-white hover:text-accent whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-1 cursor-pointer"
            >
              Keunggulan
            </button>
            <NavLink to="/lokasi" className={navLinkClass}>
              Lokasi &amp; Jam Buka
            </NavLink>
            <NavLink to="/penawaran" className={navLinkClass}>
              Penawaran
            </NavLink>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/penawaran"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-whatsapp text-on-whatsapp hover:bg-whatsapp-hover px-3 sm:px-4 py-2 rounded text-[13px] sm:text-[15px] leading-[20px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="hidden sm:inline-flex items-center" aria-hidden="true">
                <span className="material-symbols-outlined text-[18px]">
                  chat
                </span>
              </span>
              <span>Cek Stok WA</span>
            </Link>

            <button
              type="button"
              aria-label={
                mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 min-h-[44px] min-w-[44px] rounded border border-primary-soft bg-primary-dark text-white hover:bg-primary-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Navigasi seluler"
            className="lg:hidden bg-primary-dark border-t border-primary-soft px-6 py-3"
          >
            <div className="flex flex-col gap-1">
              <NavLink
                to="/katalog"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass}
              >
                Katalog
              </NavLink>
              <button
                type="button"
                onClick={handleKeunggulanClick}
                className="flex items-center min-h-[44px] text-left text-[15px] leading-[20px] font-semibold text-white hover:text-accent py-2 px-2 rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Keunggulan
              </button>
              <NavLink
                to="/lokasi"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass}
              >
                Lokasi &amp; Jam Buka
              </NavLink>
              <NavLink
                to="/penawaran"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass}
              >
                Penawaran
              </NavLink>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-primary text-on-primary border-t border-primary-soft py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2.5">
            <span className="font-headline text-[20px] leading-[28px] font-semibold text-white">
              {SITE_INFO.name}
            </span>
            <p className="text-[14px] leading-[20px] text-primary-tint">
              {SITE_INFO.footerDescription}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-headline text-[16px] leading-[24px] font-semibold text-white">
              Alamat &amp; Jam Buka
            </span>
            <p className="text-[14px] leading-[20px] text-primary-tint tabular-nums">
              {SITE_INFO.address}
            </p>
            <p className="text-[13px] leading-[18px] font-semibold text-white tabular-nums">
              {SITE_INFO.hoursShort}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-headline text-[16px] leading-[24px] font-semibold text-white">
              Keterangan Simulasi
            </span>
            <p className="text-[14px] leading-[20px] text-primary-tint">
              {SITE_INFO.footerSimulationNote}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
