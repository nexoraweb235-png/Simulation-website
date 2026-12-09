import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IndustrialImage } from '../components/IndustrialImage';
import { StatusBadge } from '../components/StatusBadge';
import { CATALOG_CATEGORIES, type CatalogCategory } from '../data/site';

type FilterId = 'all' | CatalogCategory['id'];

const FILTER_TABS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'Semua Material' },
  { id: 'besi-beton', label: 'Besi Beton' },
  { id: 'baja-profil', label: 'Baja WF & Kanal' },
  { id: 'plat-hollow', label: 'Plat & Hollow' },
  { id: 'semen-material', label: 'Semen & Pendukung' },
];

export function CatalogPage() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? CATALOG_CATEGORIES
      : CATALOG_CATEGORIES.filter((item) => item.id === activeFilter);

  return (
    <>
      <section className="bg-surface-muted border-b border-outline-subtle py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StatusBadge />
            <span className="inline-flex items-center bg-accent text-on-accent px-3 py-1 rounded-sm text-[12px] leading-[16px] font-semibold uppercase tracking-wide">
              Update Stok Gudang Badung
            </span>
          </div>

          <h1 className="font-headline text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] font-bold text-on-surface text-balance">
            Katalog Material Konstruksi Lengkap
          </h1>

          <p className="text-[18px] leading-[28px] text-on-surface-variant max-w-prose">
            Daftar spesifikasi teknis besi beton, baja profil struktural, plat
            besi, dan bahan bangunan proyek yang tersedia untuk pengiriman
            grosir maupun borongan di Bali.
          </p>

          <div
            role="tablist"
            aria-label="Filter kategori material"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-sm text-[13px] leading-[18px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface text-on-surface border border-outline hover:bg-primary-tint'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface border-b border-outline-subtle py-12 lg:py-[72px]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="h-full bg-surface border border-outline-subtle rounded-md overflow-hidden flex flex-col justify-between"
            >
              <div className="flex flex-col">
                <IndustrialImage
                  src={category.image}
                  alt={category.imageAlt}
                  className="w-full h-48 object-cover border-b border-outline-subtle"
                  fallbackIcon={category.fallbackIcon}
                />
                <div className="p-6 flex flex-col gap-4">
                  <header className="flex flex-col gap-1">
                    <span className="text-[12px] leading-[16px] font-medium text-accent-text uppercase tabular-nums tracking-wide">
                      {category.specFull}
                    </span>
                    <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                      {category.name}
                    </h2>
                  </header>

                  <p className="text-[14px] leading-[20px] text-on-surface-variant">
                    {category.description}
                  </p>

                  <div className="border border-outline-subtle rounded-sm overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-surface-muted border-b border-outline-subtle">
                        <tr>
                          {category.tableHeaders.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="px-3 py-2 text-[13px] leading-[18px] font-semibold text-on-surface"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-subtle tabular-nums">
                        {category.rows.map((row) => (
                          <tr key={row.item}>
                            <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface font-medium">
                              {row.item}
                            </td>
                            <td className="px-3 py-2 text-[14px] leading-[20px] text-on-surface-variant">
                              {row.spec}
                            </td>
                            <td className="px-3 py-2">
                              <span className="inline-block bg-whatsapp-tint text-on-whatsapp px-2.5 py-0.5 rounded-full text-[12px] leading-[16px] font-semibold">
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <footer className="px-6 pb-6 pt-2">
                <Link
                  to={`/penawaran?kategori=${category.id}`}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-soft px-4 py-2.5 rounded text-[15px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Minta Penawaran</span>
                </Link>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface-muted py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[24px] leading-[30px] font-bold text-on-surface">
              Butuh Daftar BOQ atau Harga Borongan?
            </h2>
            <p className="text-[16px] leading-[24px] text-on-surface-variant">
              Kirimkan rincian volume proyek Anda melalui form RFQ untuk
              penawaran resmi hari ini.
            </p>
          </div>
          <Link
            to="/penawaran?kategori=paket-boq"
            className="shrink-0 min-h-[44px] inline-flex items-center justify-center gap-2 bg-whatsapp text-on-whatsapp hover:bg-whatsapp-hover px-6 py-3 rounded text-[15px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              request_quote
            </span>
            <span>Buka Form RFQ Proyek</span>
          </Link>
        </div>
      </section>
    </>
  );
}
