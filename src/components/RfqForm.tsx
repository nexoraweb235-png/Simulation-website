import { useEffect, useId, useState, type FormEvent, type RefObject } from 'react';
import {
  CATALOG_CATEGORIES,
  MIXED_CATEGORY_OPTION,
  SITE_INFO,
} from '../data/site';
import {
  buildRfqMessage,
  buildWhatsAppUrl,
  validateRfqForm,
  type RfqFormValues,
  type RfqValidationErrors,
  type RfqVariant,
} from '../utils/rfq';

interface RfqFormProps {
  variant: RfqVariant;
  initialCategory?: string;
  prefilledMaterial?: string;
  prefillNonce?: number;
  materialTextareaRef?: RefObject<HTMLTextAreaElement | null>;
}

export function RfqForm({
  variant,
  initialCategory,
  prefilledMaterial,
  prefillNonce,
  materialTextareaRef,
}: RfqFormProps) {
  const formId = useId();
  const defaultCategory = initialCategory || CATALOG_CATEGORIES[0].name;

  const [values, setValues] = useState<RfqFormValues>({
    nama: '',
    whatsapp: '',
    perusahaan: '',
    kategori: defaultCategory,
    material: '',
    lokasi: '',
  });
  const [errors, setErrors] = useState<RfqValidationErrors>({});
  const [submittedResult, setSubmittedResult] = useState<{
    message: string;
    waUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setValues((prev) => ({ ...prev, kategori: initialCategory }));
    }
  }, [initialCategory]);

  useEffect(() => {
    if (prefilledMaterial && prefillNonce) {
      setValues((prev) => ({ ...prev, material: prefilledMaterial }));
      setErrors((prev) => ({ ...prev, material: undefined }));
    }
  }, [prefilledMaterial, prefillNonce]);

  const handleFieldChange = (field: keyof RfqFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateRfqForm(values, variant);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedResult(null);
      return;
    }

    const message = buildRfqMessage(values, variant);
    const waUrl = buildWhatsAppUrl(SITE_INFO.whatsappNumber, message);
    setErrors({});
    setCopied(false);
    setSubmittedResult({ message, waUrl });

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!submittedResult) return;
    try {
      await navigator.clipboard.writeText(submittedResult.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'w-full min-h-[44px] rounded-sm border bg-surface text-on-surface placeholder:text-on-surface-variant text-[16px] leading-[24px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${formId}-nama`}
          className="text-[13px] leading-[18px] font-semibold text-on-surface"
        >
          {variant === 'full' ? 'Nama Lengkap / PIC' : 'Nama'}
        </label>
        <input
          id={`${formId}-nama`}
          type="text"
          value={values.nama}
          onChange={(e) => handleFieldChange('nama', e.target.value)}
          placeholder="Contoh: Made Wijaya"
          aria-invalid={Boolean(errors.nama)}
          aria-describedby={errors.nama ? `${formId}-nama-error` : undefined}
          className={`${inputBaseClass} ${
            errors.nama ? 'border-error' : 'border-outline focus:border-primary'
          }`}
        />
        {errors.nama && (
          <p
            id={`${formId}-nama-error`}
            role="alert"
            className="text-[13px] leading-[18px] font-medium text-error"
          >
            {errors.nama}
          </p>
        )}
      </div>

      {variant === 'full' && (
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-wa`}
            className="text-[13px] leading-[18px] font-semibold text-on-surface"
          >
            Nomor WhatsApp Aktif
          </label>
          <input
            id={`${formId}-wa`}
            type="tel"
            inputMode="tel"
            value={values.whatsapp}
            onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
            placeholder="Contoh: 0812-3456-7890"
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={
              errors.whatsapp ? `${formId}-wa-error` : undefined
            }
            className={`${inputBaseClass} tabular-nums ${
              errors.whatsapp
                ? 'border-error'
                : 'border-outline focus:border-primary'
            }`}
          />
          {errors.whatsapp && (
            <p
              id={`${formId}-wa-error`}
              role="alert"
              className="text-[13px] leading-[18px] font-medium text-error"
            >
              {errors.whatsapp}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${formId}-perusahaan`}
          className="text-[13px] leading-[18px] font-semibold text-on-surface"
        >
          Nama Perusahaan / Proyek
        </label>
        <input
          id={`${formId}-perusahaan`}
          type="text"
          value={values.perusahaan}
          onChange={(e) => handleFieldChange('perusahaan', e.target.value)}
          placeholder={
            variant === 'full'
              ? 'Contoh: PT Karya Konstruksi Bali'
              : 'Contoh: PT Karya Konstruksi Bali / Proyek Villa Canggu'
          }
          aria-invalid={Boolean(errors.perusahaan)}
          aria-describedby={
            errors.perusahaan ? `${formId}-perusahaan-error` : undefined
          }
          className={`${inputBaseClass} ${
            errors.perusahaan
              ? 'border-error'
              : 'border-outline focus:border-primary'
          }`}
        />
        {errors.perusahaan && (
          <p
            id={`${formId}-perusahaan-error`}
            role="alert"
            className="text-[13px] leading-[18px] font-medium text-error"
          >
            {errors.perusahaan}
          </p>
        )}
      </div>

      {variant === 'full' && (
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-kategori`}
            className="text-[13px] leading-[18px] font-semibold text-on-surface"
          >
            Kategori Utama Material
          </label>
          <select
            id={`${formId}-kategori`}
            value={values.kategori}
            onChange={(e) => handleFieldChange('kategori', e.target.value)}
            aria-invalid={Boolean(errors.kategori)}
            aria-describedby={
              errors.kategori ? `${formId}-kategori-error` : undefined
            }
            className={`${inputBaseClass} ${
              errors.kategori
                ? 'border-error'
                : 'border-outline focus:border-primary'
            }`}
          >
            {CATALOG_CATEGORIES.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
            <option value={MIXED_CATEGORY_OPTION}>
              {MIXED_CATEGORY_OPTION}
            </option>
          </select>
          {errors.kategori && (
            <p
              id={`${formId}-kategori-error`}
              role="alert"
              className="text-[13px] leading-[18px] font-medium text-error"
            >
              {errors.kategori}
            </p>
          )}
        </div>
      )}

      <div className="md:col-span-2 flex flex-col gap-1.5">
        <label
          htmlFor={`${formId}-material`}
          className="text-[13px] leading-[18px] font-semibold text-on-surface"
        >
          {variant === 'full'
            ? 'Daftar Kebutuhan Material & Volume'
            : 'Kebutuhan Material & Volume'}
        </label>
        <textarea
          ref={materialTextareaRef}
          id={`${formId}-material`}
          rows={variant === 'full' ? 4 : 3}
          value={values.material}
          onChange={(e) => handleFieldChange('material', e.target.value)}
          placeholder={
            variant === 'full'
              ? '- Besi Beton Ulir D13 (12m): 250 batang\n- Besi Polos Ø10 (12m): 300 batang\n- Baja WF 200x100 (12m): 14 batang'
              : 'Contoh: Besi Beton Ulir D13 (150 batang), Besi Polos Ø10 (200 batang), Baja WF 200 (12 batang)'
          }
          aria-invalid={Boolean(errors.material)}
          aria-describedby={
            errors.material ? `${formId}-material-error` : undefined
          }
          className={`w-full rounded-sm border bg-surface text-on-surface placeholder:text-on-surface-variant text-[16px] leading-[24px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent ${
            errors.material
              ? 'border-error'
              : 'border-outline focus:border-primary'
          }`}
        />
        {errors.material && (
          <p
            id={`${formId}-material-error`}
            role="alert"
            className="text-[13px] leading-[18px] font-medium text-error"
          >
            {errors.material}
          </p>
        )}
      </div>

      <div className="md:col-span-2 flex flex-col gap-1.5">
        <label
          htmlFor={`${formId}-lokasi`}
          className="text-[13px] leading-[18px] font-semibold text-on-surface"
        >
          {variant === 'full' ? 'Lokasi Pengiriman Proyek' : 'Lokasi Proyek'}
        </label>
        <div className="relative flex items-center">
          <span
            aria-hidden="true"
            className="absolute left-3 text-on-surface-variant pointer-events-none flex items-center"
          >
            <span className="material-symbols-outlined text-[20px]">
              location_on
            </span>
          </span>
          <input
            id={`${formId}-lokasi`}
            type="text"
            value={values.lokasi}
            onChange={(e) => handleFieldChange('lokasi', e.target.value)}
            placeholder={
              variant === 'full'
                ? 'Contoh: Jl. Pantai Berawa, Tibubeneng, Kuta Utara, Badung'
                : 'Contoh: Jl. Pantai Berawa, Kuta Utara, Badung'
            }
            aria-invalid={Boolean(errors.lokasi)}
            aria-describedby={
              errors.lokasi ? `${formId}-lokasi-error` : undefined
            }
            className={`${inputBaseClass} pl-10 ${
              errors.lokasi
                ? 'border-error'
                : 'border-outline focus:border-primary'
            }`}
          />
        </div>
        {errors.lokasi && (
          <p
            id={`${formId}-lokasi-error`}
            role="alert"
            className="text-[13px] leading-[18px] font-medium text-error"
          >
            {errors.lokasi}
          </p>
        )}
      </div>

      <div className="md:col-span-2 pt-2 flex flex-col gap-4">
        <button
          type="submit"
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-whatsapp text-on-whatsapp hover:bg-whatsapp-hover px-6 py-3 rounded text-[15px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
        >
          <span
            className="material-symbols-outlined text-[20px]"
            aria-hidden="true"
          >
            send
          </span>
          <span>Kirim Permintaan Penawaran ke WhatsApp</span>
        </button>

        {submittedResult && (
          <div
            role="status"
            className="bg-whatsapp-tint text-on-whatsapp border border-whatsapp rounded-sm p-4 flex flex-col gap-3"
          >
            <div className="flex flex-col gap-1">
              <p className="text-[15px] leading-[20px] font-semibold">
                Permintaan penawaran siap dikirim ke WhatsApp ({SITE_INFO.whatsappDisplay}).
              </p>
              <p className="text-[13px] leading-[18px]">
                Jika tab WhatsApp tidak terbuka otomatis, gunakan tombol salin pesan atau tautan cadangan di bawah ini.
              </p>
            </div>
            <pre className="whitespace-pre-wrap break-words bg-surface text-on-surface border border-outline-subtle rounded-sm p-3 text-[13px] leading-[18px] font-body">
              {submittedResult.message}
            </pre>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-surface text-on-surface border border-outline hover:bg-surface-muted px-4 py-2 rounded text-[14px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? 'Pesan Disalin' : 'Salin Pesan'}</span>
              </button>
              <a
                href={submittedResult.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-primary text-on-primary hover:bg-primary-soft px-4 py-2 rounded text-[14px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  open_in_new
                </span>
                <span>Buka WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
