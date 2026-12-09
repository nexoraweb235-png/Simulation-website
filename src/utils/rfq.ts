import {
  CATALOG_CATEGORIES,
  MIXED_CATEGORY_OPTION,
  type CatalogCategory,
} from '../data/site';

export type RfqVariant = 'compact' | 'full';

export interface RfqFormValues {
  nama: string;
  whatsapp: string;
  perusahaan: string;
  kategori: string;
  material: string;
  lokasi: string;
}

export type RfqValidationErrors = Partial<Record<keyof RfqFormValues, string>>;

export function validateWhatsappNumber(raw: string): {
  valid: boolean;
  cleaned: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      cleaned: '',
      error: 'Nomor WhatsApp wajib diisi.',
    };
  }

  const stripped = trimmed.replace(/[\s\-().]/g, '');
  const hasPlus = stripped.startsWith('+');
  const digits = hasPlus ? stripped.slice(1) : stripped;

  if (!/^\d+$/.test(digits)) {
    return {
      valid: false,
      cleaned: digits,
      error: 'Nomor WhatsApp hanya boleh berisi angka (boleh diawali 0, 62, atau +62).',
    };
  }

  if (hasPlus && !digits.startsWith('62')) {
    return {
      valid: false,
      cleaned: digits,
      error: 'Nomor WhatsApp dengan tanda + harus diawali +62.',
    };
  }

  if (!digits.startsWith('0') && !digits.startsWith('62')) {
    return {
      valid: false,
      cleaned: digits,
      error: 'Nomor WhatsApp harus diawali 0, 62, atau +62.',
    };
  }

  if (digits.length < 9 || digits.length > 13) {
    return {
      valid: false,
      cleaned: digits,
      error: 'Nomor WhatsApp harus terdiri dari 9 hingga 13 digit.',
    };
  }

  return { valid: true, cleaned: digits };
}

export function validateRfqForm(
  values: RfqFormValues,
  variant: RfqVariant
): RfqValidationErrors {
  const errors: RfqValidationErrors = {};

  if (!values.nama.trim()) {
    errors.nama =
      variant === 'full'
        ? 'Nama lengkap / PIC wajib diisi.'
        : 'Nama wajib diisi.';
  }

  if (variant === 'full') {
    const waResult = validateWhatsappNumber(values.whatsapp);
    if (!waResult.valid && waResult.error) {
      errors.whatsapp = waResult.error;
    }

    if (!values.kategori.trim()) {
      errors.kategori = 'Kategori utama material wajib dipilih.';
    }
  }

  if (!values.perusahaan.trim()) {
    errors.perusahaan = 'Nama perusahaan atau proyek wajib diisi.';
  }

  if (!values.material.trim()) {
    errors.material = 'Daftar kebutuhan material & volume wajib diisi.';
  }

  if (!values.lokasi.trim()) {
    errors.lokasi =
      variant === 'full'
        ? 'Lokasi pengiriman proyek wajib diisi.'
        : 'Lokasi proyek wajib diisi.';
  }

  return errors;
}

export function buildRfqMessage(
  values: RfqFormValues,
  variant: RfqVariant
): string {
  const lines: string[] = [
    'Halo UD Ria Putra Jaya, saya ingin meminta penawaran material proyek.',
    `Nama/PIC: ${values.nama.trim()}`,
  ];

  if (variant === 'full' && values.whatsapp.trim()) {
    lines.push(`WhatsApp: ${values.whatsapp.trim()}`);
  }

  lines.push(`Perusahaan/Proyek: ${values.perusahaan.trim()}`);

  if (variant === 'full' && values.kategori.trim()) {
    lines.push(`Kategori: ${values.kategori.trim()}`);
  }

  lines.push('Kebutuhan & volume:');
  lines.push(values.material.trim());
  lines.push(`Lokasi pengiriman: ${values.lokasi.trim()}`);
  lines.push(
    'Mohon info ketersediaan stok, harga grosir/borongan, dan estimasi ongkos kirim. Terima kasih.'
  );

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  message: string
): string {
  const cleanTarget = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanTarget}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function resolveCategoryFromQuery(
  search: string,
  categories: readonly CatalogCategory[] = CATALOG_CATEGORIES
): string {
  const params = new URLSearchParams(search);
  const categoryId = params.get('kategori');
  if (!categoryId) {
    return categories[0]?.name ?? MIXED_CATEGORY_OPTION;
  }
  const matched = categories.find((cat) => cat.id === categoryId);
  if (matched) {
    return matched.name;
  }
  if (categoryId === 'paket-boq' || categoryId === 'campuran') {
    return MIXED_CATEGORY_OPTION;
  }
  return categories[0]?.name ?? MIXED_CATEGORY_OPTION;
}
