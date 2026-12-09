import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IndustrialImage } from '../components/IndustrialImage';
import { RfqForm } from '../components/RfqForm';
import { StatusBadge } from '../components/StatusBadge';
import {
  ADVANTAGES,
  CATALOG_CATEGORIES,
  SITE_IMAGES,
  SITE_INFO,
} from '../data/site';

export function HomePage() {
  const location = useLocation();
  const [prefilledMaterial, setPrefilledMaterial] = useState('');
  const [prefillNonce, setPrefillNonce] = useState(0);
  const materialTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const target = document.getElementById(state.scrollTo);
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        });
      }
    }
  }, [location.state]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectMaterialForRfq = (categoryName: string) => {
    setPrefilledMaterial(
      `${categoryName} — Mohon info stok & harga grosir untuk volume: `
    );
    setPrefillNonce((n) => n + 1);

    const section = document.getElementById('penawaran');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => {
      materialTextareaRef.current?.focus();
    }, 220);
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section className="bg-surface border-b border-outline-subtle py-12 lg:py-[72px]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <StatusBadge />

            <h1 className="font-headline text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] tracking-[-0.25px] md:tracking-[-0.5px] font-bold text-on-surface text-balance">
              Suplai Besi Beton, Baja Konstruksi &amp; Bahan Bangunan Proyek di
              Kuta Utara, Badung, dan Bali
            </h1>

            <p className="text-[18px] leading-[28px] text-on-surface-variant max-w-prose">
              Stok material konstruksi siap kirim untuk kebutuhan proyek,
              kontraktor, dan pembelian grosir atau borongan. Pengiriman
              terjadwal langsung dari gudang Kerobokan Kaja.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('penawaran')}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] bg-whatsapp text-on-whatsapp hover:bg-whatsapp-hover px-3.5 sm:px-6 py-3 rounded text-[14px] sm:text-[15px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[18px] sm:text-[20px] shrink-0"
                  aria-hidden="true"
                >
                  chat
                </span>
                <span>Cek Stok &amp; Harga Grosir via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('katalog')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-surface text-on-surface border border-outline hover:bg-surface-muted px-6 py-3 rounded text-[15px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  inventory_2
                </span>
                <span>Lihat Katalog</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-outline-subtle bg-surface-muted">
              <IndustrialImage
                src={SITE_IMAGES.hero.src}
                alt={SITE_IMAGES.hero.alt}
                className="w-full aspect-video object-cover"
                fallbackIcon="warehouse"
                priority
              />
              <div className="px-4 py-3.5 bg-primary text-on-primary flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="material-symbols-outlined text-accent text-[20px] shrink-0"
                    aria-hidden="true"
                  >
                    local_shipping
                  </span>
                  <span className="text-[14px] leading-[20px] text-white truncate">
                    Armada Kirim Area Badung &amp; Bali
                  </span>
                </div>
                <span className="shrink-0 text-[12px] leading-[16px] font-medium text-accent-tint tabular-nums">
                  {SITE_INFO.hoursHeroBadge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Keunggulan Layanan */}
      <section
        id="keunggulan"
        className="bg-surface-muted border-b border-outline-subtle py-12 lg:py-[72px]"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-[13px] leading-[18px] font-semibold text-accent-text uppercase tracking-wide">
              Keunggulan Layanan
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] font-bold text-on-surface text-balance">
              Mitra Pengadaan Material Proyek yang Tepat Waktu
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {ADVANTAGES.map((item) => (
              <article
                key={item.id}
                className="h-full bg-surface border border-outline-subtle rounded-md p-6 flex flex-col gap-3"
              >
                <header className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded bg-accent-tint text-accent-text flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined text-[22px]"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  </span>
                  <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                    {item.title}
                  </h3>
                </header>
                <p className="text-[14px] leading-[20px] text-on-surface-variant">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Katalog Ringkas */}
      <section
        id="katalog"
        className="bg-surface border-b border-outline-subtle py-12 lg:py-[72px]"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-[13px] leading-[18px] font-semibold text-accent-text uppercase tracking-wide">
                Katalog Material Utama
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] font-bold text-on-surface text-balance">
                Spesifikasi Baja &amp; Bahan Bangunan Proyek
              </h2>
              <p className="text-[14px] leading-[20px] text-on-surface-variant max-w-xl">
                Pilih kategori material untuk mengisi form permintaan penawaran
                dengan cepat.
              </p>
            </div>

            <Link
              to="/katalog"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-[15px] leading-[20px] font-semibold text-primary hover:text-accent-text underline underline-offset-4 shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-1"
            >
              <span>Lihat katalog lengkap</span>
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {CATALOG_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="h-full bg-surface border border-outline-subtle rounded-md overflow-hidden flex flex-col justify-between hover:border-primary transition-colors duration-150"
              >
                <div className="flex flex-col">
                  <IndustrialImage
                    src={category.image}
                    alt={category.imageAlt}
                    className="w-full h-48 object-cover border-b border-outline-subtle"
                    fallbackIcon={category.fallbackIcon}
                  />
                  <div className="p-6 flex flex-col gap-2.5">
                    <header className="flex flex-col gap-1">
                      <span className="text-[12px] leading-[16px] font-medium text-accent-text uppercase tabular-nums tracking-wide">
                        {category.specSummary}
                      </span>
                      <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                        {category.name}
                      </h3>
                    </header>
                    <p className="text-[14px] leading-[20px] text-on-surface-variant">
                      {category.description}
                    </p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectMaterialForRfq(category.name)}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-soft px-4 py-2.5 rounded text-[15px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                  >
                    <span>Minta Penawaran</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Lokasi & Jam Operasional */}
      <section
        id="lokasi"
        className="bg-surface-muted border-b border-outline-subtle py-12 lg:py-[72px]"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-[13px] leading-[18px] font-semibold text-accent-text uppercase tracking-wide">
              Lokasi &amp; Jam Operasional
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] font-bold text-on-surface text-balance">
              Gudang &amp; Kantor Distribusi Badung
            </h2>
            <p className="text-[16px] leading-[24px] text-on-surface-variant">
              Melayani pengambilan langsung di gudang maupun pengiriman armada
              proyek ke seluruh wilayah Kuta Utara, Badung, dan Bali.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface border border-outline-subtle rounded-md p-6 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary">
                <span
                  className="material-symbols-outlined text-[22px]"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                  Alamat Lengkap
                </h3>
              </div>
              <p className="text-[14px] leading-[20px] text-on-surface-variant tabular-nums">
                {SITE_INFO.address}
              </p>
            </div>

            <div className="bg-surface border border-outline-subtle rounded-md p-6 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary">
                <span
                  className="material-symbols-outlined text-[22px]"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                  Jam Operasional
                </h3>
              </div>
              <p className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface tabular-nums">
                {SITE_INFO.hoursShort}
              </p>
              <p className="text-[14px] leading-[20px] text-on-surface-variant">
                {SITE_INFO.hoursClosedNote}
              </p>
            </div>

            <div className="md:col-span-2 bg-primary text-on-primary rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-white">
                  Cakupan Pengiriman Material
                </h3>
                <p className="text-[14px] leading-[20px] text-primary-tint">
                  {SITE_INFO.coverageSummary}
                </p>
              </div>
              <span
                role="status"
                className="shrink-0 self-start sm:self-center inline-flex items-center bg-accent text-on-accent px-4 py-1.5 rounded-sm text-[13px] leading-[18px] font-semibold"
              >
                Siap Kirim Bali
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Form RFQ Cepat */}
      <section id="penawaran" className="bg-surface py-12 lg:py-[72px]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-surface-muted border border-outline-subtle rounded-md p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="text-[13px] leading-[18px] font-semibold text-accent-text uppercase tracking-wide">
                Permintaan Penawaran (RFQ)
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] font-bold text-on-surface text-balance">
                Kirim Daftar Kebutuhan Material Proyek Anda
              </h2>
              <p className="text-[14px] leading-[20px] text-on-surface-variant">
                Isi detail proyek di bawah ini untuk meneruskan permintaan harga
                grosir &amp; ketersediaan stok langsung ke tim penjualan via
                WhatsApp.
              </p>
            </div>

            <RfqForm
              variant="compact"
              prefilledMaterial={prefilledMaterial}
              prefillNonce={prefillNonce}
              materialTextareaRef={materialTextareaRef}
            />
          </div>
        </div>
      </section>
    </>
  );
}
