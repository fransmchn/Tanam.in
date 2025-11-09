# Tanam.In - Solusi Digital Pertanian Modern

## Deskripsi

Tanam.In adalah aplikasi web responsive yang menyediakan solusi digital komprehensif untuk sektor pertanian Indonesia. Aplikasi ini mengintegrasikan berbagai teknologi modern pertanian termasuk sistem monitoring tanaman berbasis IoT, analisis data pertanian menggunakan AI, platform berbagi pengetahuan petani, dan sistem manajemen sumber daya digital.

## Fitur Utama

### 1. Monitoring Tanaman (IoT)
- Monitoring real-time kondisi tanaman menggunakan sensor
- Grafik data sensor (kelembaban tanah, suhu udara, kelembaban udara)
- Rekomendasi otomatis berdasarkan kondisi sensor
- Support untuk multiple kebun/lokasi

### 2. Deteksi Penyakit Tanaman (AI)
- Identifikasi penyakit tanaman menggunakan teknologi AI
- Upload gambar tanaman untuk analisis
- Database penyakit umum dengan informasi lengkap
- Rekomendasi penanganan dan pencegahan

### 3. Komunitas Petani
- Platform berbagi pengetahuan antar petani
- Forum diskusi dengan berbagai kategori
- Tips, pengalaman, dan solusi masalah
- Sistem like dan komentar

### 4. Sumber Daya Pertanian
- Panduan lengkap budidaya tanaman
- Rekomendasi pupuk
- Tips dan trik pertanian
- Artikel edukatif

## Teknologi yang Digunakan

- **HTML5** - Struktur halaman web
- **CSS3** - Styling dan desain responsive
- **JavaScript (Vanilla)** - Functionality dan interaktivitas
- **Chart.js** - Visualisasi data sensor
- **Font Awesome** - Icons

## Struktur Project

```
tanamin/
│
├── index.html          # Halaman beranda
├── monitoring.html     # Halaman monitoring tanaman
├── disease.html        # Halaman deteksi penyakit
├── community.html      # Halaman komunitas
├── resources.html      # Halaman sumber daya
│
├── css/
│   └── style.css      # Stylesheet utama
│
├── js/
│   ├── main.js        # JavaScript utama (navigation, utilities)
│   ├── monitoring.js  # Logic untuk monitoring
│   ├── disease.js     # Logic untuk deteksi penyakit
│   ├── community.js   # Logic untuk komunitas
│   └── resources.js   # Logic untuk sumber daya
│
└── README.md          # Dokumentasi project
```

## Cara Menjalankan

1. Clone atau download project ini
2. Buka file `index.html` di web browser modern
3. Tidak perlu server khusus, aplikasi dapat dijalankan langsung

## Fitur Responsive

Aplikasi didesain untuk bekerja optimal di berbagai perangkat:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## Data Dummy

Aplikasi menggunakan data dummy untuk demonstrasi:
- **Sensor Data**: Data sensor untuk 3 kebun (Padi, Tomat, Cabai)
- **Disease Database**: 6 penyakit tanaman umum
- **Community Posts**: 6 post komunitas contoh
- **Resources**: 12 artikel dan panduan contoh

## Target Pengguna

- Petani muda (usia 20-35 tahun)
- Petani modern (familiar dengan smartphone)
- Manajer kebun/Koordinator pertanian
- Peneliti, konsultan, mahasiswa dan pelajar yang memiliki minat di pertanian/perkebunan

## Batasan Produk

- Platform aplikasi berbasis web yang dapat diakses melalui smartphone
- Integrasi teknologi terbatas pada sistem monitoring tanaman berbasis IoT dengan perangkat tertentu yang kompatibel
- Analisis AI dibatasi pada identifikasi penyakit umum dan rekomendasi pupuk dasar
- Aplikasi tidak mencakup fitur transaksi jual-beli hasil panen atau sarana produksi
- Fokus utama pada peningkatan produktivitas dan pengetahuan

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Tujuan dan Manfaat

### Tujuan
- Memudahkan akses informasi pertanian
- Meningkatkan produktivitas pertanian sebesar 30%
- Meningkatkan kualitas hasil panen
- Membangun komunitas petani digital
- Meningkatkan kesadaran lingkungan
- Mendukung pertanian berkelanjutan

### Manfaat
- Peningkatan pendapatan petani
- Pengurangan biaya produksi
- Optimalisasi sumber daya
- Peningkatan kesejahteraan petani
- Pembentukan komunitas digital
- Peningkatan kapasitas petani
- Pengurangan dampak lingkungan
- Konservasi sumber daya alam
- Pertanian berkelanjutan
- Efisiensi operasional
- Pengambilan keputusan data-driven
- Integrasi teknologi modern

## Lisensi

© 2024 Tanam.In. All rights reserved.

## Kontak

- Email: info@tanam.in
- Phone: +62 812-3456-7890

## Catatan Pengembangan

Aplikasi ini adalah versi prototype dengan data dummy. Untuk implementasi production, diperlukan:
- Backend server untuk penyimpanan data
- Database untuk menyimpan data pengguna, sensor, dan konten
- API untuk integrasi dengan sensor IoT
- Model AI untuk deteksi penyakit yang lebih akurat
- Sistem autentikasi pengguna
- Sistem komentar dan interaksi yang lebih lengkap

