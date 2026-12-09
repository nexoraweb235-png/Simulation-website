import { useLocation } from 'react-router-dom';
import { RfqForm } from '../components/RfqForm';
import { StatusBadge } from '../components/StatusBadge';
import { RFQ_PROCESS_STEPS, SITE_INFO } from '../data/site';
import { resolveCategoryFromQuery } from '../utils/rfq';

export function RfqPage() {
  const location = useLocation();
  const initialCategory = resolveCategoryFromQuery(location.search);

  return (
    <section className="bg-surface-muted py-12 lg:py-[72px]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-surface border border-outline-subtle rounded-md p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col items-start gap-3">
            <StatusBadge />
            <h1 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] font-bold text-on-surface text-balance">
              Form RFQ Penawaran Proyek
            </h1>
            <p className="text-[16px] leading-[24px] text-on-surface-variant">
              Lengkapi data pengadaan material di bawah ini untuk mendapatkan
              estimasi harga grosir, konfirmasi stok gudang, dan jadwal armada
              kirim ke lokasi proyek Anda.
            </p>
          </div>

          <RfqForm variant="full" initialCategory={initialCategory} />
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-primary text-on-primary rounded-md p-6 flex flex-col gap-4">
            <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-white">
              Alur Penawaran Proyek
            </h2>
            <ol className="flex flex-col gap-4">
              {RFQ_PROCESS_STEPS.map((step) => (
                <li key={step.icon} className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-accent text-[22px] shrink-0"
                    aria-hidden="true"
                  >
                    {step.icon}
                  </span>
                  <span className="text-[14px] leading-[20px] text-primary-tint">
                    {step.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-surface border border-outline-subtle rounded-md p-6 flex flex-col gap-2">
            <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
              Jam Layanan Penawaran
            </h3>
            <p className="font-headline text-[16px] leading-[24px] font-semibold text-accent-text tabular-nums">
              {SITE_INFO.hoursShort}
            </p>
            <p className="text-[14px] leading-[20px] text-on-surface-variant">
              Permintaan yang masuk di luar jam kerja akan diproses pada hari
              kerja berikutnya pukul 08.00 WITA.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
