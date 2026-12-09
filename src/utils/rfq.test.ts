import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsUrl,
  buildRfqMessage,
  buildWhatsAppUrl,
  resolveCategoryFromQuery,
  validateRfqForm,
  validateWhatsappNumber,
} from './rfq';

test('validateWhatsappNumber accepts 9 to 13 digits starting with 0, 62, or +62', () => {
  assert.equal(validateWhatsappNumber('0812-3456-7890').valid, true);
  assert.equal(validateWhatsappNumber('081234567').valid, true);
  assert.equal(validateWhatsappNumber('6281337279095').valid, true);
  assert.equal(validateWhatsappNumber('+62 813-3727-9095').valid, true);
});

test('validateWhatsappNumber rejects invalid prefixes, non-digits, and out-of-range lengths', () => {
  assert.equal(validateWhatsappNumber('').valid, false);
  assert.equal(validateWhatsappNumber('123456789').valid, false);
  assert.equal(validateWhatsappNumber('+18123456789').valid, false);
  assert.equal(validateWhatsappNumber('08123456').valid, false);
  assert.equal(validateWhatsappNumber('08123456789012').valid, false);
  assert.equal(validateWhatsappNumber('0812abc6789').valid, false);
});

test('validateRfqForm checks required fields for compact and full variants', () => {
  const emptyValues = {
    nama: '',
    whatsapp: '',
    perusahaan: '',
    kategori: '',
    material: '',
    lokasi: '',
  };

  const compactErrors = validateRfqForm(emptyValues, 'compact');
  assert.ok(compactErrors.nama);
  assert.ok(compactErrors.perusahaan);
  assert.ok(compactErrors.material);
  assert.ok(compactErrors.lokasi);
  assert.equal(compactErrors.whatsapp, undefined);
  assert.equal(compactErrors.kategori, undefined);

  const fullErrors = validateRfqForm(emptyValues, 'full');
  assert.ok(fullErrors.nama);
  assert.ok(fullErrors.whatsapp);
  assert.ok(fullErrors.perusahaan);
  assert.ok(fullErrors.kategori);
  assert.ok(fullErrors.material);
  assert.ok(fullErrors.lokasi);
});

test('buildRfqMessage skips WhatsApp and Kategori lines in compact variant', () => {
  const msg = buildRfqMessage(
    {
      nama: 'Made Wijaya',
      whatsapp: '081234567890',
      perusahaan: 'PT Karya Konstruksi Bali',
      kategori: 'Besi Beton Polos & Ulir',
      material: 'Besi Beton Ulir D13 (150 batang)',
      lokasi: 'Jl. Pantai Berawa, Kuta Utara',
    },
    'compact'
  );

  assert.equal(
    msg,
    [
      'Halo UD Ria Putra Jaya, saya ingin meminta penawaran material proyek.',
      'Nama/PIC: Made Wijaya',
      'Perusahaan/Proyek: PT Karya Konstruksi Bali',
      'Kebutuhan & volume:',
      'Besi Beton Ulir D13 (150 batang)',
      'Lokasi pengiriman: Jl. Pantai Berawa, Kuta Utara',
      'Mohon info ketersediaan stok, harga grosir/borongan, dan estimasi ongkos kirim. Terima kasih.',
    ].join('\n')
  );
});

test('buildRfqMessage includes WhatsApp and Kategori lines in full variant', () => {
  const msg = buildRfqMessage(
    {
      nama: 'Made Wijaya',
      whatsapp: '0812-3456-7890',
      perusahaan: 'PT Karya Konstruksi Bali',
      kategori: 'Baja WF, H-Beam & Kanal C / CNP',
      material: 'Baja WF 200x100 (12m): 14 batang',
      lokasi: 'Jl. Pantai Berawa, Tibubeneng, Kuta Utara, Badung',
    },
    'full'
  );

  assert.ok(msg.includes('WhatsApp: 0812-3456-7890'));
  assert.ok(msg.includes('Kategori: Baja WF, H-Beam & Kanal C / CNP'));
});

test('buildWhatsAppUrl and buildGoogleMapsUrl encode parameters cleanly', () => {
  const waUrl = buildWhatsAppUrl('6281337279095', 'Halo\nTest');
  assert.equal(waUrl, 'https://wa.me/6281337279095?text=Halo%0ATest');

  const mapsUrl = buildGoogleMapsUrl('Jl. Muding Mundeh No.1, Badung');
  assert.equal(
    mapsUrl,
    'https://www.google.com/maps/search/?api=1&query=Jl.%20Muding%20Mundeh%20No.1%2C%20Badung'
  );
});

test('resolveCategoryFromQuery maps ?kategori=<id> to category name', () => {
  assert.equal(
    resolveCategoryFromQuery('?kategori=baja-profil'),
    'Baja WF, H-Beam & Kanal C / CNP'
  );
  assert.equal(
    resolveCategoryFromQuery('?kategori=semen-material'),
    'Semen & Material Bangunan Proyek'
  );
  assert.equal(
    resolveCategoryFromQuery('?kategori=unknown'),
    'Besi Beton Polos & Ulir'
  );
});
