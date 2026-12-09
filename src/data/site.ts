export interface AdvantageItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface CatalogRow {
  item: string;
  spec: string;
  status: 'Ready';
}

export interface CatalogCategory {
  id: 'besi-beton' | 'baja-profil' | 'plat-hollow' | 'semen-material';
  name: string;
  filterLabel: string;
  specSummary: string;
  specFull: string;
  description: string;
  tableHeaders: [string, string, string];
  rows: CatalogRow[];
  image: string;
  imageAlt: string;
  fallbackIcon: string;
}

export const WHATSAPP_NUMBER = '6281337279095';

export const SITE_INFO = {
  name: 'UD Ria Putra Jaya',
  brandHeader: 'UD RIA PUTRA JAYA',
  tagline: 'Distributor Besi & Baja Konstruksi',
  statusBadge: 'Halaman Simulasi Profil Resmi (HTTPS Aman)',
  address:
    'Jl. Muding Mundeh No.1, Kerobokan Kaja, Kec. Kuta Utara, Kabupaten Badung, Bali 80117',
  addressAccessNote:
    'Akses mudah untuk truk engkel, truk CDE/CDD, dan kendaraan proyek di jalur utama Kerobokan Kaja.',
  hoursShort: 'Senin–Sabtu, 08.00–16.00',
  hoursWithZone: 'Senin–Sabtu, 08.00–16.00 WITA',
  hoursHeroBadge: '08.00–16.00',
  hoursClosedNote: 'Minggu & Hari Libur Nasional tutup.',
  hoursPickupNote:
    'Pengambilan barang di gudang dilayani hingga pukul 15.30 WITA. Minggu & Hari Libur Nasional tutup.',
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: '+62 813-3727-9095',
  phoneDisplay: '(0361) 420-8811 (Simulasi)',
  phoneHref: 'tel:+623614208811',
  email: 'penawaran@udriaputrajaya.co.id',
  coverageSummary:
    'Kuta Utara (Kerobokan, Canggu, Dalung, Tibubeneng) • Kabupaten Badung (Seminyak, Kuta, Mengwi, Jimbaran) • Denpasar, Gianyar, Tabanan & Seluruh Bali.',
  priorityZone:
    'Zona prioritas (hari yang sama / H+1): Kerobokan, Canggu, Dalung, Tibubeneng, Seminyak, Kuta Utara & Denpasar.',
  scheduledZone:
    'Zona terjadwal: Mengwi, Jimbaran, Nusa Dua, Ubud, Gianyar, Tabanan, dan seluruh kabupaten di Bali.',
  footerDescription:
    'Distributor besi beton, baja konstruksi, dan bahan bangunan proyek untuk wilayah Kuta Utara, Badung, dan Bali.',
  footerSimulationNote:
    'Halaman Simulasi Profil Resmi (HTTPS Aman). Disusun sebagai simulasi profil bisnis B2B untuk kebutuhan katalog material dan pengajuan penawaran proyek.',
} as const;

export const SITE_IMAGES = {
  hero: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDKM_t2yf1PdyuV2uODAXlakXiTeGCPPUR0ERepDY9T3VxhvoRasfdRwj15F2h3BrO7k1qBxh302W3Gc5_y12nMm98ZFVP9bcHE2CrKgDUD2qg0WWTy0QeFedf5diRy8JW50iGWqtLJeUzsTaDO_7EQHmCl1gyMwarlRxpx6-WmCXVQ9hk8kua5z28KNnlk8g0T-ZdBjJ06TKK_CWLo5m5XySs_FKz7cJ5WRjaeGmDW2euZOVGo_Dx95ehRnlp5',
    alt: 'Gudang distribusi besi beton dan baja konstruksi UD Ria Putra Jaya di Kerobokan Kaja, Badung',
  },
  warehouse: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDKM_t2yf1PdyuV2uODAXlakXiTeGCPPUR0ERepDY9T3VxhvoRasfdRwj15F2h3BrO7k1qBxh302W3Gc5_y12nMm98ZFVP9bcHE2CrKgDUD2qg0WWTy0QeFedf5diRy8JW50iGWqtLJeUzsTaDO_7EQHmCl1gyMwarlRxpx6-WmCXVQ9hk8kua5z28KNnlk8g0T-ZdBjJ06TKK_CWLo5m5XySs_FKz7cJ5WRjaeGmDW2euZOVGo_Dx95ehRnlp5',
    alt: 'Area muat barang dan gudang UD Ria Putra Jaya di Jl. Muding Mundeh No.1',
  },
} as const;

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'stok',
    icon: 'warehouse',
    title: 'Stok Material Proyek',
    description:
      'Ketersediaan besi beton, baja profil, dan bahan bangunan standar SNI untuk kontinuitas pekerjaan proyek.',
  },
  {
    id: 'pengiriman',
    icon: 'local_shipping',
    title: 'Pengiriman Terjadwal',
    description:
      'Pengiriman terkoordinasi sesuai jadwal cor dan konstruksi di area Kuta Utara, Badung, dan Bali.',
  },
  {
    id: 'harga',
    icon: 'request_quote',
    title: 'Harga Grosir & Borongan',
    description:
      'Skema harga kompetitif untuk pembelian partai besar, kebutuhan kontraktor, maupun pengadaan borongan.',
  },
  {
    id: 'respon',
    icon: 'support_agent',
    title: 'Respon Cepat Tim Penjualan',
    description:
      'Konfirmasi ketersediaan stok, estimasi ongkos kirim, dan surat penawaran resmi melalui WhatsApp.',
  },
];

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: 'besi-beton',
    name: 'Besi Beton Polos & Ulir',
    filterLabel: 'Besi Beton',
    specSummary: 'SNI 2052:2017 • Ø 6mm–32mm',
    specFull: 'SNI 2052:2017 • BjTP 280 / BjTS 420B',
    description:
      'Panjang standar 12 meter, mutu BjTP 280 dan BjTS 420B. Tersedia dalam ikatan proyek untuk struktur kolom, balok, dan pelat lantai.',
    tableHeaders: ['Varian', 'Ukuran', 'Status'],
    rows: [
      { item: 'Polos', spec: 'Ø6 – Ø16 mm (12m)', status: 'Ready' },
      { item: 'Ulir', spec: 'D10 – D32 mm (12m)', status: 'Ready' },
      { item: 'Wiremesh', spec: 'M6 – M10 (2.1×5.4m)', status: 'Ready' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC8PwD7XHPfmXTBhNm41-C8i8HuVm5_SejtLmwyR9FjwJyGnG1WCh-xfXIepc4RUP6Xn-8dxCSaQG17DArDa3h_09tWjOMgdcJO1zpzVQMo1GMbRzdNWvbx3gjenCou-BvuzAxjuNK1yHWZSM2XsHpEbnQt7Z9SUDeEnBgBolrDo7mLHHJr0c9jUe8SMfnKhMyDt2-Y1c4ixnO018kCLMTdqKrvadiKdqCqyw8uEM2sY1yp_ehfEbfI',
    imageAlt: 'Tumpukan besi beton polos dan ulir standar SNI di gudang',
    fallbackIcon: 'architecture',
  },
  {
    id: 'baja-profil',
    name: 'Baja WF, H-Beam & Kanal C / CNP',
    filterLabel: 'Baja WF & Kanal',
    specSummary: 'JIS G3101 SS400 • 6m & 12m',
    specFull: 'JIS G3101 SS400 • Panjang 6m & 12m',
    description:
      'Profil Wide Flange (WF), H-Beam untuk struktur utama gudang dan bangunan bertingkat, serta Kanal C / CNP untuk gording rangka atap.',
    tableHeaders: ['Profil', 'Dimensi', 'Status'],
    rows: [
      { item: 'WF Beam', spec: '150 – 400 mm (12m)', status: 'Ready' },
      { item: 'H-Beam', spec: '150 – 350 mm (12m)', status: 'Ready' },
      { item: 'CNP / UNP', spec: '75 – 200 mm (6m)', status: 'Ready' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBN09XTxui4VapBL9X7MdDrdt4Hq3nTe2CMxO45htdb4CvPDxR-CjtHP9tF6PVgE4xg1OHn_nQy5QEJisIuy0tR9wxzMjiRnWpu-NUqX-jnhdZYtp7usZvl8bquHW36lsHhLl7WzZOSICEBF7cTcunAw0q6h21wSPiT2HI9z54b1hRTguRZqQRNB3tJdM82OtIgrvMfhdWLPrEqzVB1FMmtidamS5KyviUlbUzZBAvRP0UaodD4',
    imageAlt: 'Profil baja struktural WF, H-Beam, dan Kanal C CNP',
    fallbackIcon: 'view_column',
  },
  {
    id: 'plat-hollow',
    name: 'Plat Besi & Hollow Konstruksi',
    filterLabel: 'Plat & Hollow',
    specSummary: 'Hitam & Galvanis • Beragam Ketebalan',
    specFull: 'Hitam & Galvanis • Standar Fabrikasi',
    description:
      'Plat eser, plat bordes, serta besi hollow kotak dan persegi panjang untuk kebutuhan rangka kanopi, pagar, dan fabrikasi proyek.',
    tableHeaders: ['Jenis', 'Ketebalan / Ukuran', 'Status'],
    rows: [
      { item: 'Plat Eser', spec: '1.2 – 20 mm (4×8 ft)', status: 'Ready' },
      { item: 'Plat Bordes', spec: '2.0 – 6.0 mm (4×8 ft)', status: 'Ready' },
      { item: 'Hollow', spec: '20×20 – 100×100 (6m)', status: 'Ready' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAvlLsCq2wPb20mWn4NIVgZjNV6T8pZ_BPuWwaCKJOyDvgG2jalV7OHXemB5zW-qypaaKaK-ZIh7JsbVUasCZoc3GXmenElQiHENe7aFwyVCH-5FPTZaOhm5KIm01DOvZ1paMoKj64BPxLogFhpFXvXO-daBNOQow8kZ-qyzlIN76J7DN-b2yJEuDtH9sbBZdlIUNwNJcsZ1aIUFDPOP2pKXUCeEFvR10NB9FeuPXM9k2XQvRIv1H4NCDQ',
    imageAlt: 'Plat besi lembaran dan pipa hollow konstruksi',
    fallbackIcon: 'layers',
  },
  {
    id: 'semen-material',
    name: 'Semen & Material Bangunan Proyek',
    filterLabel: 'Semen & Pendukung',
    specSummary: '40kg / 50kg • Partai Proyek',
    specFull: 'Kemasan Zak & Partai Proyek',
    description:
      'Semen Portland konstruksi, kawat bendrat, paku, wiremesh, dan material pendukung pekerjaan struktur maupun finishing proyek.',
    tableHeaders: ['Material', 'Satuan', 'Status'],
    rows: [
      { item: 'Semen Portland', spec: '40 kg / 50 kg (Palet)', status: 'Ready' },
      { item: 'Kawat Bendrat', spec: 'Rol 20 kg (BWG 21)', status: 'Ready' },
      { item: 'Bondek & Spandek', spec: '0.75 mm / Custom', status: 'Ready' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgW0NQOS4d4Y6JFQMDBRXbDNGAbVJQRPBdgZM2efvNre6r3XJJdp_R3CXIlyhPXgerMlqkNqFy779oa8zhmuHtHZk8TXW0-68_cVwQasrG7n35gSvsfVBjao58hrYM7gHEgtPIoylozocEOUZsg6oGhDLQUwdAmDNl27CREkltxym4SX99om1xF9pgB-VUB6bZ18St94BnaxOlkQFrYfsjPRG5aYLbFptFUGHbQtHwSafjdrSdsUoZAboVvA',
    imageAlt: 'Palet semen dan bahan bangunan proyek siap kirim',
    fallbackIcon: 'inventory_2',
  },
];

export const MIXED_CATEGORY_OPTION = 'Campuran / Paket BOQ Proyek';

export const RFQ_PROCESS_STEPS = [
  {
    icon: 'fact_check',
    text: 'Tim penjualan memverifikasi stok fisik di gudang Muding Mundeh.',
  },
  {
    icon: 'request_quote',
    text: 'Penawaran harga grosir atau borongan dikirimkan beserta estimasi ongkos kirim.',
  },
  {
    icon: 'local_shipping',
    text: 'Armada pengiriman dijadwalkan sesuai kebutuhan proyek Anda di Badung & Bali.',
  },
] as const;
