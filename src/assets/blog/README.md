# Foto artikel

Simpan foto artikel di folder ini, lalu isi frontmatter tulisan di `src/content/blog/`:

```yaml
heroImage: ../../assets/blog/nama-foto.jpg
heroImageAlt: 'Deskripsi singkat isi foto'
heroImageCaption: 'Keterangan foto (opsional)'
```

- `heroImage` wajib menunjuk berkas di folder ini. Format yang didukung: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`.
- `heroImageAlt` menjelaskan isi foto untuk pembaca layar dan mesin pencari. Jika dikosongkan, judul artikel dipakai sebagai alt.
- `heroImageCaption` tampil sebagai keterangan kecil di bawah foto dan boleh dihapus.
- Foto otomatis dioptimalkan oleh Astro dan ditampilkan dalam hitam-putih agar sesuai dengan tampilan situs.
- Foto hero di bawah judul selalu ditampilkan sebagai potongan persegi 1:1 di tengah, jadi foto lanskap maupun potret akan terpotong otomatis tanpa mengubah berkas aslinya.
- Foto yang sama dipakai sebagai `og:image` saat artikel dibagikan (dipotong otomatis ke 1200x630 JPEG di `/og/<slug>.jpg`). Jika `heroImage` tidak diisi, artikel tampil tanpa foto dan kartu OG teks di `/og/<slug>.png` tetap dipakai.
- Untuk og:image yang benar saat dibagikan, `SITE_URL` harus diisi domain produksi saat build. Default produksi proyek ini `https://rzfan-blogs.netlify.app`; di Vercel, Netlify, dan Cloudflare Pages URL platform juga dibaca otomatis kalau `SITE_URL` tidak diset.
