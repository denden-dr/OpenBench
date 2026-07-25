export interface TicketLog {
  time: string
  text: string
  done: boolean
}

export interface Ticket {
  id: string
  status: string
  statusColor: string
  phase: string
  phaseDesc: string
  device: string
  eta: string
  progress: number
  logs: TicketLog[]
}

export const mockTickets: Record<string, Ticket> = {
  'TKT-2026-89304': {
    id: 'TKT-2026-89304',
    status: 'Dalam Pengerjaan',
    statusColor: 'raspberry',
    phase: 'Tahap 2: Pengerjaan & Replacement',
    phaseDesc: 'Pemasangan modul layar AMOLED original & seal waterproof oleh teknisi senior.',
    device: 'iPhone 13 Pro Max',
    eta: 'Hari ini, 17:00 WIB',
    progress: 70,
    logs: [
      { time: '10:15 WIB', text: 'Unit terdaftar di sistem OpenBench oleh toko partner', done: true },
      { time: '11:30 WIB', text: 'Diagnosa kapasitas baterai & kelistrikan IC selesai', done: true },
      { time: '14:02 WIB', text: 'Pelepasan baterai kembung & pembersihan korosi selesai', done: true },
      { time: '15:15 WIB', text: 'Pemasangan modul layar AMOLED sedang berlangsung', done: false },
    ],
  },
  'TKT-89302': {
    id: 'TKT-89302',
    status: 'Selesai · Garansi Cloud Aktif',
    statusColor: 'blue',
    phase: 'Tahap 4: Penyerahan & Garansi',
    phaseDesc: 'Perangkat telah diserahkan kembali. Garansi digital cloud 90 hari aktif.',
    device: 'MacBook Pro M2',
    eta: 'Selesai (23 Jul 2026)',
    progress: 100,
    logs: [
      { time: '09:00 WIB', text: 'Unit terdaftar di sistem OpenBench oleh toko partner', done: true },
      { time: '10:30 WIB', text: 'Diagnosa thermal pasting & kipas selesai', done: true },
      { time: '13:00 WIB', text: 'Pembersihan heatsink & re-pasting selesai', done: true },
      { time: '14:30 WIB', text: 'Uji performa QC 12-titik lulus', done: true },
      { time: '15:00 WIB', text: 'Serah terima unit & garansi cloud diaktifkan', done: true },
    ],
  },
}

export const testimonials = [
  {
    quote: 'Bebas dari taktik nakal oknum teknisi! Saya bisa lihat foto log pengerjaan secara transparan — sparepart saya tidak ditukar diam-diam.',
    name: 'Rian Dewantoro',
    role: 'Pemilik Samsung S23 Ultra',
    location: 'Jakarta Selatan',
    rating: 5,
    avatar: 'RD',
  },
  {
    quote: 'Klaim garansi digitalnya juara banget. Nota kertas hilang kena air, tapi cukup tunjukkan ID Tiket dan garansi langsung berlaku!',
    name: 'Siti Nurhaliza',
    role: 'Pemilik Macbook Pro M2',
    location: 'Bandung',
    rating: 5,
    avatar: 'SN',
  },
  {
    quote: 'Sistem transparansi biaya paling lengkap yang pernah saya pakai. Tidak ada biaya siluman — semua terinci sebelum pengerjaan dimulai.',
    name: 'Bagus Pratama',
    role: 'Pemilik iPhone 14 Pro',
    location: 'Surabaya',
    rating: 5,
    avatar: 'BP',
  },
]

export const supportedBrands = [
  'Apple iPhone',
  'Samsung Galaxy',
  'MacBook Pro & Air',
  'Asus ROG & ZenBook',
  'Lenovo ThinkPad',
  'Google Pixel',
  'Xiaomi & POCO',
  'iPad & Tablet',
  'Sony Xperia',
  'Dell XPS & Alienware',
]

export const faqs = [
  {
    q: 'Bagaimana cara melacak status perbaikan perangkat saya?',
    a: 'Cukup masukkan Nomor Tiket yang tertera pada nota transaksi fisik atau pesan WhatsApp resmi dari toko partner OpenBench ke kolom pelacakan di halaman utama.',
  },
  {
    q: 'Apakah saya bisa mengajukan klaim garansi tanpa struk fisik?',
    a: 'Bisa. Seluruh garansi tersimpan secara permanen dalam sistem cloud OpenBench. Cukup sebutkan Nomor Tiket atau nomor HP terdaftar saat berkunjung ke toko mitra.',
  },
  {
    q: 'Berapa lama estimasi perbaikan perangkat?',
    a: 'Estimasi waktu ditentukan secara presisi oleh teknisi setelah pemeriksaan awal. Anda dapat memantau estimasi jam selesai dan log pengerjaan secara real-time.',
  },
  {
    q: 'Apakah data pribadi di dalam smartphone saya aman?',
    a: 'Sangat aman. Mitra toko OpenBench diwajibkan menerapkan Prosedur Keamanan Data Pelanggan dan dilarang mengakses area pribadi tanpa persetujuan Anda.',
  },
]

export const navLinks = [
  ['/home#track', 'Lacak'],
  ['/home#bento', 'Fitur'],
  ['/home#gallery', 'Galeri'],
  ['/home#alur', 'Alur'],
  ['/home#faq', 'FAQ'],
]
