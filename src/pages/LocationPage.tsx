import { Link } from 'react-router-dom';
import { IndustrialImage } from '../components/IndustrialImage';
import { StatusBadge } from '../components/StatusBadge';
import { SITE_IMAGES, SITE_INFO } from '../data/site';
import { buildGoogleMapsUrl, buildWhatsAppUrl } from '../utils/rfq';

export function LocationPage() {
  const googleMapsUrl = buildGoogleMapsUrl(SITE_INFO.address);
  const whatsappDirectUrl = buildWhatsAppUrl(
    SITE_INFO.whatsappNumber,
    'Halo UD Ria Putra Jaya, saya ingin menanyakan jadwal pengiriman material proyek.'
  );

  return (
    <>
      <section className="bg-surface-muted border-b border-outline-subtle py-12 lg:py-[72px]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            <StatusBadge />
            <h1 className="font-headline text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] font-bold text-on-surface text-balance">
              Lokasi Gudang, Jam Operasional &amp; Kontak Resmi
            </h1>
            <p className="text-[18px] leading-[28px] text-on-surface-variant max-w-prose">
              Kunjungi gudang distribusi kami di Jl. Muding Mundeh No.1,
              Kerobokan Kaja, atau hubungi tim penjualan B2B untuk koordinasi
              armada pengiriman proyek.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-outline-subtle bg-surface">
              <IndustrialImage
                src={SITE_IMAGES.warehouse.src}
                alt={SITE_IMAGES.warehouse.alt}
                className="w-full aspect-video object-cover"
                fallbackIcon="warehouse"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface border-b border-outline-subtle py-12 lg:py-[72px]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full bg-surface-muted border border-outline-subtle rounded-md p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <header className="flex items-center gap-2 text-primary">
                <span
                  className="material-symbols-outlined text-[22px]"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                  Alamat Gudang &amp; Kantor
                </h2>
              </header>
              <p className="text-[16px] leading-[24px] text-on-surface tabular-nums">
                {SITE_INFO.address}
              </p>
              <p className="text-[14px] leading-[20px] text-on-surface-variant">
                {SITE_INFO.addressAccessNote}
              </p>
            </div>
            <div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-surface text-on-surface border border-outline hover:bg-primary-tint px-4 py-2 rounded text-[14px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  map
                </span>
                <span>Buka di Google Maps</span>
              </a>
            </div>
          </article>

          <article className="h-full bg-surface-muted border border-outline-subtle rounded-md p-6 flex flex-col gap-3">
            <header className="flex items-center gap-2 text-primary">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                schedule
              </span>
              <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                Jam Operasional
              </h2>
            </header>
            <p className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface tabular-nums">
              {SITE_INFO.hoursWithZone}
            </p>
            <p className="text-[14px] leading-[20px] text-on-surface-variant">
              {SITE_INFO.hoursPickupNote}
            </p>
          </article>

          <article className="h-full bg-surface-muted border border-outline-subtle rounded-md p-6 flex flex-col gap-3">
            <header className="flex items-center gap-2 text-primary">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                support_agent
              </span>
              <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                Kontak Tim Penjualan
              </h2>
            </header>
            <div className="flex flex-col gap-2 tabular-nums">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-[16px] leading-[24px] font-semibold text-primary hover:text-accent-text underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                WhatsApp Proyek: {SITE_INFO.whatsappDisplay}
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center min-h-[44px] text-[14px] leading-[20px] text-on-surface-variant hover:text-on-surface underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Telepon Kantor: {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center min-h-[44px] text-[14px] leading-[20px] text-on-surface-variant hover:text-on-surface underline underline-offset-4 break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Email Penawaran: {SITE_INFO.email}
              </a>
            </div>
          </article>

          <article className="h-full bg-primary text-on-primary rounded-md p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2.5">
              <header className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-accent text-[22px]"
                  aria-hidden="true"
                >
                  local_shipping
                </span>
                <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-white">
                  Cakupan Pengiriman Bali
                </h2>
              </header>
              <p className="text-[14px] leading-[20px] text-primary-tint">
                {SITE_INFO.priorityZone}
              </p>
              <p className="text-[14px] leading-[20px] text-primary-tint">
                {SITE_INFO.scheduledZone}
              </p>
            </div>
            <div>
              <Link
                to="/penawaran"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-whatsapp text-on-whatsapp hover:bg-whatsapp-hover px-5 py-2.5 rounded text-[15px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  chat
                </span>
                <span>Jadwalkan Pengiriman Proyek</span>
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
