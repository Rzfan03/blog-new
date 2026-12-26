# Aturan Layout Artikel

## Judul wajib sejajar dengan konten

- Judul artikel (`h1`) harus selalu sejajar kiri dengan konten di bawahnya: tanggal, foto hero, dan isi artikel (`.prose`).
- Aturan ini berlaku untuk mobile dan desktop. Jangan hanya menjaga kesejajaran di salah satu breakpoint.
- Bila font judul berubah, ukur ulang left side bearing di `src/lib/optical.ts`. Jangan menebak offset.
- Header artikel dan konten harus berada di kolom yang sama. Di proyek ini kolom tersebut adalah `<main class="mx-auto w-full max-w-[680px] px-5 sm:px-8">` di `src/layouts/BaseLayout.astro`.
- Judul memakai kompensasi optis `opticalTitleStyle(judul)` dari `src/lib/optical.ts`. Fungsi ini mengembalikan `margin-left` negatif dalam `em` sesuai ruang kosong kiri (left side bearing) glyph pertama font Atkinson Hyperlegible Bold, dikurangi sedikit agar tepi huruf tetap di dalam kolom dan tidak menyeberang ke pixel kiri. Offset ikut menskalakan ukuran font di mobile dan desktop. Tanpa kompensasi ini huruf pertama terlihat 1px lebih ke kanan daripada gambar dan paragraf; nilai px tetap seperti `-ml-px` tidak cukup karena bearing huruf berbeda (misalnya `K`/`B` sekitar `-0.0437em`, `T` sekitar `-0.015em`).
- Terapkan `style={opticalTitleStyle(...)}` pada semua `h1` halaman. Jangan menggantinya dengan offset px tetap.
- Jangan memberi `padding-left`, `margin-left`, atau `max-width` tambahan pada `header`, `h1`, atau pembungkus judul yang membuatnya menjorok berbeda dari konten. Satu-satunya offset yang diizinkan adalah kompensasi optis dari `opticalTitleStyle()`.
- Jangan membungkus `h1` dengan container yang lebar atau gutter-nya berbeda dari figure hero dan `.prose`.
- Saat mengubah tipografi judul (ukuran, `line-height`, `letter-spacing`), ubah hanya properti tipografinya. Jangan menambah offset horizontal lain.
- Kalau lebar atau gutter kolom konten diubah, terapkan perubahan yang sama pada header artikel.

## Checklist verifikasi

- Di lebar mobile (sekitar 375px) dan desktop (sekitar 1280px), tepi kiri `h1`, tanggal, foto hero, dan paragraf pertama `.prose` harus tampak berada di garis yang sama.
- Setelah mengubah layout artikel, jalankan `npm run build` dan pastikan tidak ada error.
