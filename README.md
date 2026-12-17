# TMP Web — Landing page Token Merah Putih

Landing page publik untuk Token Merah Putih (TMP). Dibangun dengan **Vite + React + TypeScript** dan **Tailwind CSS v4**. Animasi memakai **CSS murni** (keyframes dan transition) yang dipicu **IntersectionObserver**, tanpa library animasi, supaya ringan di perangkat pelan.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
npm run preview  # cek hasil build
```

## Struktur

```
src/
  content/site.ts            # SEMUA teks & angka halaman (sumber konten)
  components/ui/             # Reveal, WordReveal, CountUp, SpotlightCard, ShinyText (CSS + IO)
  hooks/                     # useInView (IntersectionObserver), useCountUp
  components/sections/       # Navbar, Hero, Marquee, Principles, Tokenomics, HowItWorks,
                             # Security, BurnDay, Roadmap, FAQ, Documents, Footer
  App.tsx                    # urutan section (scroll native)
```

## Mengubah isi halaman (sementara, sebelum ada admin)

Edit `src/content/site.ts`. Komponen tampilan tidak menyimpan teks apa pun, semuanya dibaca dari file ini:
status proyek, statistik hero, alokasi token, kalender vesting, jadwal emisi, utilitas, poin keamanan,
roadmap, FAQ, daftar dokumen, tautan sosial, dan alamat kontrak (`contractAddress`, isi setelah deploy).

## Rencana panel admin (tahap berikutnya)

Konten sudah dipisah dari tampilan, jadi langkah berikutnya tinggal mengganti sumber data:

1. Backend ringan (mis. Supabase / Pocketbase / Express + SQLite) dengan tabel `site_settings`, `allocations`,
   `roadmap`, `faq`, `documents`, `announcements`.
2. Endpoint publik `GET /api/content` yang mengembalikan bentuk yang sama dengan `site.ts`.
3. Halaman `/admin` (login) dengan form untuk tiap tabel, plus upload PDF whitepaper.
4. `site.ts` dipakai sebagai nilai awal (seed) dan fallback bila API tidak tersedia.

## Catatan

- Angka dan teks mengacu pada *Rangkuman Progres Smart Contract TMP* (3 Desember 2026) dan Whitepaper Draft v1.0.
- Satuan "M" pada alokasi berarti miliar TMP (pasokan total 300 miliar).
- Animasi otomatis dimatikan bila pengguna mengaktifkan *prefers-reduced-motion*.
- Aturan performa: hanya animasikan `transform` dan `opacity`, tanpa `backdrop-filter`, tanpa filter yang dianimasikan, satu gambar per koin.
