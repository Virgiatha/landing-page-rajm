# Prompt: Landing Page PT Rian Anugrah Jaya Mandiri (RAJM)

> Cara pakai: salin seluruh isi file ini sebagai prompt ke AI coding agent (Claude Code, Cursor, dan sejenisnya) yang bekerja di folder proyek Next.js Anda. Letakkan file logo dan gambar Hero di folder proyek sebelum memulai (lihat bagian 2).

---

## 0. Peran dan Tujuan

Anda adalah senior frontend engineer sekaligus UI designer. Bangun **landing page website perusahaan** dengan desain **modern, profesional, elegan, dan responsif** untuk **PT Rian Anugrah Jaya Mandiri (RAJM)**, perusahaan jasa **hauling pertambangan batu bara** di Kabupaten Tanah Laut, Kalimantan Selatan.

Hasil akhir harus terlihat premium, bersih, punya visual hierarchy yang kuat, benar-benar berjalan (bukan desain statis), dan siap dikembangkan lebih lanjut.

---

## 1. Konteks Perusahaan

### 1.1 Fakta yang sudah pasti (boleh dipakai apa adanya)

| Item | Isi |
|---|---|
| Nama resmi | PT Rian Anugrah Jaya Mandiri (singkatan di logo: **RAJM**) |
| Bentuk usaha | Perseroan Terbatas |
| Bidang usaha | Jasa hauling (pengangkutan) pertambangan batu bara |
| Lokasi kantor | Jl. Ahmad Yani, Kabupaten Tanah Laut, Kalimantan Selatan |

### 1.2 Semua informasi lain = PLACEHOLDER

**Jangan mengarang** nama, alamat lengkap, nomor telepon, email, jumlah armada, tahun berdiri, nama klien, nama proyek, angka statistik, sertifikasi, atau testimoni. Untuk semua data yang belum ada:

- Gunakan placeholder dengan format konsisten: `[ISI: alamat lengkap]`, `[ISI: nomor telepon]`, `[ISI: tahun berdiri]`, dan seterusnya.
- Kumpulkan seluruhnya di **satu file konten** (`src/content/site.ts`, lihat bagian 6) agar mudah diedit tanpa menyentuh komponen.
- Tambahkan script `npm run check:placeholders` yang mencari pola `[ISI:` di seluruh `src/` dan mencetak daftar placeholder yang belum diganti.

### 1.3 Draf layanan (perlu dikonfirmasi pemilik)

Karena bidang usahanya hauling, gunakan draf berikut sebagai isi awal, dan tandai di kode dengan komentar `// TODO: konfirmasi dengan perusahaan`:

1. Hauling dari pit ke ROM/stockpile
2. Hauling dari ROM/stockpile ke pelabuhan atau jetty
3. Penyediaan armada dan operator
4. Dukungan jalan hauling (perawatan jalan, penyiraman debu, rambu, pengawasan lalu lintas unit)

Jangan menambah layanan lain di luar draf ini.

### 1.4 Hasil riset sektor (jadikan acuan struktur dan nada)

Situs perusahaan hauling dan kontraktor tambang di Kalimantan (misalnya Maju Persada Energi, Mutiara Tanjung Lestari, Timur Satria Perkasa, Jasa Baratama Anugerah, Mitra Abadi Mahakam) umumnya menonjolkan:

- Keselamatan kerja (K3) dan target **zero incident** sebagai nilai utama.
- Ketepatan waktu dan kesiapan unit armada.
- Daftar armada, wilayah operasional (site), dan jarak angkut.
- Portofolio proyek atau klien, serta timeline perjalanan perusahaan.
- Form penawaran/kontak yang jelas.
- Tanggung jawab di jalan dan terhadap warga sekitar: muatan sesuai tonase, ditutup terpal, jalan disiram, tenaga kerja lokal.

Gunakan temuan ini untuk menentukan **isi dan nada** tiap section (tegas, terpercaya, fokus pada keselamatan dan keandalan), tetapi **struktur section tetap mengikuti bagian 3**. Jangan membuat section tambahan seperti Armada, Timeline, atau Klien. Bila relevan, tampilkan informasinya di dalam section yang sudah ada (misalnya armada dan wilayah kerja sebagai bagian Services atau Why Choose Us).

---

## 2. Aset yang Saya Miliki

Saya memiliki dua aset utama yang **harus digunakan**:

- **1 Logo Perusahaan**: identitas utama website, terutama di Navbar dan Footer. **Jangan mengubah bentuk, warna, proporsi, atau desain asli logo.**
- **1 Gambar Hero**: gambar utama pada Hero Section. **Jangan menggantinya** dengan gambar stok atau gambar hasil generate AI.

### 2.1 Langkah wajib sebelum menulis kode (preflight)

1. Periksa struktur proyek: `package.json`, `next.config.*`, `tsconfig.json`, folder `app/` atau `src/app/`, `public/`, lockfile (untuk mengetahui package manager: npm, pnpm, yarn, atau bun), dan `git status`.
2. Cari dan identifikasi file logo dan gambar Hero (cek `public/`, `assets/`, root proyek, dan folder lain yang relevan). Sebutkan path dan format yang ditemukan.
3. **Buka dan lihat** kedua file tersebut: dimensi, format, isi visual, area kosong dan area penting pada gambar Hero, serta warna logo.
4. Jika proyek sudah berisi kode: **jangan menghapus atau menimpa file yang sudah ada tanpa alasan yang jelas**. Sesuaikan dengan struktur yang ada, dan jelaskan alasan bila harus mengubah file lama.
5. Jika proyek masih kosong: inisialisasi dengan
   `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*"`
   (gunakan package manager yang sesuai dengan lockfile; jika tidak ada, gunakan npm).
6. Jika logo atau gambar Hero tidak ditemukan, **berhenti dan tanyakan** lokasinya. Jangan membuat logo atau gambar pengganti.

### 2.2 Aturan penggunaan logo

- Pakai file asli. Jika tersedia SVG, utamakan SVG. Jika hanya PNG/JPG, pakai `next/image` dengan `width` dan `height` yang benar.
- Jangan di-recolor, di-stretch, diberi filter, atau diberi efek bayangan. Jaga ruang kosong di sekeliling logo.
- Navbar dan Footer **wajib berlatar terang** (putih atau abu-biru sangat muda) agar logo tampil dengan warna aslinya. Jika suatu saat logo harus tampil di latar gelap, letakkan di atas wadah putih.
- Tinggi logo di Navbar sekitar 40–48 px (desktop), dan tetap terbaca di mobile. Beri `alt` yang bermakna ("PT Rian Anugrah Jaya Mandiri") dan link ke `#home`.
- Ekstrak warna dominan logo dari file asli (biru dan merah) untuk dijadikan design token. Perkiraan awal: biru `#0B2A9C`, merah `#C4081A`, teks abu-abu tua `#3A3A3A`. **Verifikasi dengan sampling piksel logo asli** dan sesuaikan.

### 2.3 Aturan penggunaan gambar Hero

- Lihat dulu gambar sebelum merancang layout. Tentukan titik fokus (`object-position`) agar subjek penting tidak terpotong di desktop maupun mobile.
- Pasang dengan `next/image` (`fill` atau dimensi eksplisit), `priority`, `sizes` yang tepat, dan `placeholder="blur"` bila memungkinkan. Pertahankan rasio dan kualitas aslinya.
- Teks tidak boleh menutupi bagian penting gambar. Gunakan overlay gradasi tipis berwarna biru gelap dari brand di sisi teks (bukan hitam pekat) agar kontras teks minimal **4.5:1**, sambil menjaga gambar tetap terlihat jelas.
- `alt` ditulis setelah Anda melihat isi gambar (deskriptif, bukan "hero image").

---

## 3. Struktur Landing Page

Satu halaman (`/`) dengan section berikut, berurutan, masing-masing punya `id` untuk anchor navigasi.

### 3.1 Navbar (`#home` sebagai target logo)
- Logo perusahaan di kiri.
- Menu: **Home, About Us, Services, Projects, Contact** (anchor ke section masing-masing).
- Tombol CTA **"Contact Us"** (anchor ke `#contact`).
- **Sticky** saat scroll. Tambahkan efek halus (bayangan tipis atau perubahan tinggi) setelah halaman di-scroll.
- **Responsif dengan hamburger menu** di mobile/tablet: tombol punya `aria-expanded` dan `aria-controls`, menu menutup saat link diklik atau tombol `Esc` ditekan, dan fokus keyboard tetap rapi.
- Tandai menu yang aktif sesuai section yang sedang terlihat (ringan, via IntersectionObserver).

### 3.2 Hero Section (`#home`)
- Gambar Hero milik saya sebagai visual utama.
- **Headline** utama yang kuat dan profesional, fokus pada hauling batu bara yang aman, tepat waktu, dan andal (tulis dalam Bahasa Indonesia).
- **Deskripsi singkat** perusahaan (2–3 kalimat, hanya memakai fakta di bagian 1.1).
- Dua tombol: **"Explore Our Services"** (primer, ke `#services`) dan **"Contact Us"** (sekunder, ke `#contact`).
- Tata letak modern dan visual menarik. Teks tetap mudah dibaca dan tidak menutupi bagian penting gambar.
- Opsional (ringan): baris 3 highlight singkat, misalnya "Keselamatan kerja", "Ketepatan waktu", "Kesiapan unit". Tanpa angka karangan.

### 3.3 About Us (`#about`)
- **Perkenalan perusahaan** (berbasis fakta 1.1).
- **Sejarah singkat**: placeholder terstruktur (tahun dan peristiwa) yang mudah diganti.
- **Visi dan misi**: berikan draf yang wajar untuk perusahaan hauling, tandai `// TODO: konfirmasi`.
- **Nilai-nilai perusahaan**: draf 4 nilai (misalnya Keselamatan, Integritas, Ketepatan, Kepedulian), tandai `// TODO: konfirmasi`.

### 3.4 Our Services (`#services`)
- Tampilkan layanan dalam bentuk **card** (grid responsif: 1 kolom mobile, 2 kolom tablet, 2–4 kolom desktop).
- **Ikon relevan** per layanan (gunakan `lucide-react`, impor per ikon, misalnya `Truck`, `Route`, `Users`, `Wrench`).
- Setiap card: ikon, judul, deskripsi singkat. Isi dari draf di 1.3.

### 3.5 Our Projects (`#projects`)
- **Layout grid rapi** berisi proyek atau portofolio: gambar, nama proyek, deskripsi singkat.
- Karena data proyek belum ada: sediakan **3–6 kartu placeholder** dengan gambar placeholder netral (file lokal sederhana atau blok warna dengan teks "Foto proyek"), nama `[ISI: nama proyek]`, dan deskripsi `[ISI: deskripsi proyek]`.
- Data proyek ditulis sebagai array di file konten, sehingga menambah proyek cukup dengan menambah satu objek.
- Jangan memakai foto stok atau gambar AI sebagai pengganti foto proyek.

### 3.6 Why Choose Us (`#why-us`)
- Tampilkan keunggulan: **pengalaman, kualitas layanan, profesionalisme, dan kepercayaan**.
- Boleh menambahkan butir khas hauling sebagai draf (K3 dan zero incident, ketepatan rit, kesiapan unit, tanggung jawab di jalan dan terhadap warga sekitar), tandai `// TODO: konfirmasi`.
- Bila menampilkan angka (jumlah armada, tonase, dll.), **semuanya placeholder** `[ISI: ...]`.
- Nama section di navigasi tidak ditambahkan (menu tetap lima item yang diminta), tetapi section ini tetap ada di halaman.

### 3.7 Contact Us (`#contact`)
- **Informasi kontak**: email, nomor telepon, alamat (gunakan fakta 1.1 untuk lokasi, sisanya placeholder), dan **media sosial** (tautan placeholder).
- **Formulir kontak** bergaya modern: nama, perusahaan (opsional), email atau telepon, kebutuhan hauling (pilihan), pesan.
- Formulir harus **benar-benar berfungsi** (lihat bagian 5.5).
- Tidak perlu embed peta (menjaga performa). Cukup tautan "Buka di Google Maps" yang diisi placeholder.

### 3.8 Footer
- Logo perusahaan (berlatar terang, tanpa perubahan).
- Navigasi website (lima menu yang sama).
- Informasi kontak.
- Ikon social media (tautan dari file konten).
- Copyright dengan tahun otomatis.

> Jangan membuat section lain di luar daftar ini.

---

## 4. Design Guidelines

- Pendekatan **Corporate Modern**: premium, bersih, profesional.
- **Warna mengikuti identitas logo**: biru dan merah sebagai warna merek, dengan netral putih dan abu-biru muda sebagai dasar. Hindari tema hitam. Biru dipakai untuk area besar dan judul, merah untuk aksen dan CTA, jangan keduanya dominan sekaligus.
- Definisikan **design token** di `globals.css` memakai `@theme` (Tailwind v4): warna merek, skala netral, radius, bayangan, dan font.
- **Tipografi** modern dan mudah dibaca. Gunakan `next/font/google` (maksimal 2 keluarga: satu untuk judul, satu untuk isi), dengan `display: swap` dan subset `latin`.
- **Whitespace** lapang: padding section sekitar `py-20 md:py-28`, kontainer maksimal ±1200 px.
- **Animasi ringan dan transisi halus**: utamakan CSS (transition Tailwind dan keyframes). Efek *reveal on scroll* memakai CSS `animation-timeline: view()` sebagai progressive enhancement di dalam `@supports`; tanpa dukungan browser, konten langsung tampil. Hormati `prefers-reduced-motion`.
- **Hover effect** pada tombol, link navigasi, dan card (naik tipis, bayangan, atau perubahan warna) serta state `focus-visible` yang jelas.
- **Rounded corners** secukupnya (misalnya `rounded-lg` sampai `rounded-2xl`), konsisten.
- Hindari tampilan ramai, berlebihan, atau seperti template generik: jangan memakai gradient ungu, kartu identik tanpa hierarki, atau dekorasi tanpa fungsi.
- Bahasa antarmuka: label navigasi dan tombol persis seperti yang saya tulis (bahasa Inggris), sedangkan **isi konten dalam Bahasa Indonesia**. Semua teks berada di file konten sehingga mudah diubah atau diterjemahkan.

---

## 5. Technical Requirements

### 5.1 Stack
- **Next.js** (versi stabil terbaru, **App Router**) dan **TypeScript** (strict).
- **Tailwind CSS** untuk seluruh styling.
- Dependensi seminimal mungkin: `lucide-react` untuk ikon. **Jangan** menambah library animasi, UI kit, atau form berat (tanpa framer-motion, tanpa MUI) kecuali ada alasan kuat yang Anda jelaskan.

### 5.2 Efisiensi sesuai tuntunan Next.js
- **Server Components secara default.** Tambahkan `"use client"` hanya pada komponen yang memerlukan interaktivitas: menu mobile atau Navbar (state scroll dan menu aktif) dan form kontak. Section lain tetap server component.
- Halaman dirender **statis (SSG)**; tidak ada fetch data runtime yang tidak perlu.
- **`next/image`** untuk semua gambar (format AVIF dan WebP, `sizes` benar, `priority` hanya untuk gambar Hero dan logo Navbar, lazy-load untuk sisanya). Cegah layout shift dengan dimensi atau `aspect-ratio`.
- **`next/font`** untuk font (self-hosted, tanpa request ke Google saat runtime).
- Navigasi anchor memakai `<a href="#...">` atau `next/link`, dengan `scroll-behavior: smooth` di CSS dan `scroll-mt-*` pada section agar tidak tertutup navbar sticky.
- Hindari `useEffect` untuk hal yang bisa dilakukan CSS atau server. Satu IntersectionObserver kecil untuk menu aktif sudah cukup.
- Impor ikon per nama (`import { Truck } from "lucide-react"`) agar tree-shaking bekerja.
- Konfigurasi `next.config.ts`: `images.formats`, `poweredByHeader: false`.
- Target performa: Lighthouse **≥ 90** untuk Performance, Accessibility, Best Practices, dan SEO di mobile. LCP (gambar Hero) cepat, CLS mendekati 0, JavaScript klien minimal.

### 5.3 Struktur folder (reusable dan mudah dikembangkan)

```
src/
  app/
    layout.tsx            # font, metadata dasar, viewport, struktur HTML
    page.tsx              # menyusun section (server component)
    globals.css           # @import "tailwindcss"; @theme { ...token... }
    actions.ts            # server action formulir kontak
    sitemap.ts
    robots.ts
    opengraph-image.*     # gambar OG (boleh memakai logo di atas latar putih)
    not-found.tsx
  components/
    layout/   Navbar.tsx  MobileMenu.tsx  Footer.tsx
    sections/ Hero.tsx  About.tsx  Services.tsx  Projects.tsx  WhyChooseUs.tsx  Contact.tsx
    ui/       Button.tsx  Container.tsx  SectionHeading.tsx  Card.tsx
    forms/    ContactForm.tsx
  content/
    site.ts               # SATU sumber semua teks, kontak, layanan, proyek, tautan
  lib/
    cn.ts                 # helper gabung className (tanpa dependensi tambahan)
public/
  images/                 # logo, hero, placeholder proyek
scripts/
  check-placeholders.mjs
```

- Komponen UI (`Button`, `Card`, `SectionHeading`, `Container`) dibuat reusable dengan props bertipe jelas dan varian (primary, secondary).
- Tipe data konten (`Service`, `Project`, `ContactInfo`, dan lain-lain) didefinisikan di `site.ts` atau `types.ts`.

### 5.4 SEO dasar, semantic HTML, aksesibilitas
- **Metadata API**: `title` (dengan template), `description`, `metadataBase`, `alternates.canonical`, `openGraph` (title, description, url, siteName, locale `id_ID`, image), `twitter` card, dan `icons` (favicon dari logo atau ikon turunannya tanpa mengubah desain logo).
- `viewport` dan `themeColor` lewat export `viewport`.
- **JSON-LD** `Organization` (nama, alamat yang sudah pasti, logo, URL). Hanya data valid; sisanya dikosongkan, bukan dikarang.
- `sitemap.ts` dan `robots.ts`.
- **Semantic HTML**: `header`, `nav` (dengan `aria-label`), `main`, `section` (dengan `aria-labelledby`), `footer`, satu `h1`, hierarki `h2` dan `h3` berurutan.
- **Aksesibilitas**: tautan "Skip to content", `alt` yang benar, label form terhubung (`label` dan `htmlFor`), pesan error dengan `aria-live`, ukuran target sentuh ≥ 44 px, kontras ≥ 4.5:1, navigasi keyboard penuh, `focus-visible` jelas, dan dukungan `prefers-reduced-motion`.

### 5.5 Formulir kontak yang benar-benar berfungsi
- Gunakan **Server Action** (`actions.ts`) dengan `useActionState`, sehingga form bekerja juga sebelum JavaScript termuat (progressive enhancement).
- Validasi di server (nama, kontak, kebutuhan wajib, panjang pesan dibatasi) dengan fungsi sederhana tanpa library tambahan, dan tampilkan error per field.
- Proteksi spam sederhana: field **honeypot** tersembunyi.
- Pengiriman: baca konfigurasi dari environment variable (`CONTACT_EMAIL_TO` dan kunci penyedia email, misalnya Resend). Sediakan `.env.example`.
- Jika konfigurasi email belum diisi, form **tetap berguna**: tampilkan pesan berhasil tersusun dan tautan **WhatsApp** (`https://wa.me/<nomor>?text=...`) berisi isi form, dengan nomor dari file konten. Jangan menampilkan "terkirim" bila pesan sebenarnya tidak terkirim.
- Tombol menampilkan status "Mengirim..." saat proses berjalan, dan form dikosongkan setelah sukses.

---

## 6. Aturan Konten (`src/content/site.ts`)

Satu objek bertipe yang memuat: `company` (nama, singkatan, tagline), `nav`, `hero`, `about` (perkenalan, sejarah, visi, misi, nilai), `services`, `projects`, `whyUs`, `contact` (email, telepon, WhatsApp, alamat, jam kerja, social), dan `seo`. Semua nilai yang belum diketahui berupa `[ISI: ...]`. Komponen **tidak boleh** menyimpan teks bisnis di dalam JSX selain label UI umum.

---

## 7. Important Instructions (wajib dipatuhi)

- **Jangan membuat logo baru.** Gunakan logo yang saya sediakan.
- **Jangan mengganti gambar Hero** yang saya berikan.
- **Jangan mengarang** nama, alamat, layanan, atau informasi spesifik perusahaan. Gunakan placeholder yang mudah diedit.
- **Jangan membuat section yang tidak diperlukan** (hanya 8 bagian di bagian 3).
- Pastikan **seluruh tombol dan navigasi berfungsi** (anchor, hamburger menu, CTA, form, tautan social).
- **Jangan hanya membuat desain statis**: implementasikan landing page yang benar-benar berjalan dan bisa dijalankan dengan `npm run dev`.
- Jangan menghapus atau menimpa file proyek yang sudah ada tanpa alasan yang jelas.
- Jangan menambah dependensi yang tidak perlu.

---

## 8. Alur Kerja yang Diharapkan

1. Preflight (bagian 2.1), lalu laporkan temuan singkat: path logo, path Hero, dimensi, warna merek hasil sampling, dan struktur proyek.
2. Rancang design token dan file konten.
3. Bangun komponen UI dasar, lalu layout (Navbar dan Footer), lalu section satu per satu.
4. Implementasikan formulir kontak, metadata SEO, `sitemap`, `robots`, dan JSON-LD.
5. Uji dan rapikan: responsif (360, 768, 1024, 1440 px), keyboard, kontras, dan performa.
6. Jalankan `npm run lint`, `npx tsc --noEmit`, dan `npm run build`. Perbaiki semua error dan peringatan.

---

## 9. Kriteria Selesai (checklist)

- [ ] Logo asli dipakai di Navbar dan Footer tanpa modifikasi, tampil di latar terang.
- [ ] Gambar Hero asli dipakai, teks terbaca, bagian penting gambar tidak tertutup.
- [ ] Navbar sticky, menu desktop dan hamburger mobile berfungsi, CTA "Contact Us" mengarah ke `#contact`.
- [ ] Ketujuh section konten dan Footer ada, urutan sesuai, tanpa section tambahan.
- [ ] Warna konsisten dengan logo, tanpa tema hitam, whitespace lapang, hover dan transisi halus.
- [ ] Tidak ada data karangan; semua placeholder berformat `[ISI: ...]` dan terdaftar oleh `npm run check:placeholders`.
- [ ] Formulir kontak berjalan (validasi, honeypot, fallback WhatsApp).
- [ ] Metadata, Open Graph, JSON-LD, sitemap, robots tersedia.
- [ ] `"use client"` hanya pada komponen yang memang perlu; semua gambar lewat `next/image`; font lewat `next/font`.
- [ ] Lint, type-check, dan build lulus. Lighthouse mobile ≥ 90 di semua kategori.
- [ ] Responsif di desktop, tablet, dan mobile tanpa scroll horizontal.

---

## 10. Laporan Akhir dari Agen

Setelah selesai, berikan ringkasan singkat: file yang dibuat atau diubah, cara menjalankan proyek, daftar placeholder yang masih perlu diisi (hasil `check:placeholders`), asumsi yang diambil, dan saran pengembangan berikutnya.
