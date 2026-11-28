# Portofolio Lutvi Abdullah

Portofolio analitik data Lutvi Abdullah dalam bahasa Indonesia dan Inggris. Galeri memuat 25 entri proyek, studi kasus dengan tab sumber, grafik interaktif, dan dashboard simulasi dengan unduhan CSV.

## Jalankan di komputer

Ekstrak ZIP ke folder baru. Buka terminal di folder yang berisi `index.html`, lalu jalankan:

```bash
python3 -m http.server 8000
```

Buka [http://localhost:8000/](http://localhost:8000/) untuk bahasa Indonesia atau [http://localhost:8000/en/](http://localhost:8000/en/) untuk bahasa Inggris. Di Windows, jika perintah `python3` tidak tersedia, gunakan `py -m http.server 8000`.

Situs memakai HTML, CSS, dan JavaScript tanpa tahap build. Gunakan server lokal agar browser dapat memuat modul JavaScript dan fitur interaktif.

## Terbitkan di GitHub Pages

1. Buat repositori GitHub, misalnya `portofolio-data`.
2. Di tab **Code**, pilih **Add file → Upload files** (atau **uploading an existing file** pada repositori kosong). Unggah isi folder hasil ekstrak dan klik **Commit changes**. Pastikan `index.html`, folder `en/`, dan file `.nojekyll` berada langsung di root repositori. Jika `.nojekyll` tersembunyi di Mac, tekan **⌘+Shift+.** di Finder untuk menampilkannya.
3. Di repositori, buka **Settings → Pages**. Pada **Source**, pilih **Deploy from a branch**, lalu pilih branch **main** dan folder **/(root)**. Klik **Save**.
4. Setelah GitHub menyelesaikan deployment, buka alamat yang ditampilkan di **Settings → Pages**. Untuk repositori proyek, pola alamatnya `https://USERNAME.github.io/NAMA-REPO/`. Versi Inggris berada di subfolder `en/`.

Jika membuat repositori kosong, jalankan perintah ini dari folder hasil ekstrak. Ganti `USERNAME` dan `NAMA-REPO` dengan nama akun dan repositori Anda.

```bash
git init -b main
git add .
git commit -m "Add Lutvi Abdullah portfolio"
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

GitHub Pages umumnya menerbitkan situs ke publik. Lampiran Notion dan tautan Databricks atau Google Drive mengikuti izin akses pada layanan asalnya.

[Dokumentasi GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Lokasi kode untuk diedit

| File | Isi |
| --- | --- |
| `index.html`, `en/index.html` | Profil, bagian halaman, dan teks antarmuka statis |
| `notion-portfolio.js` | Katalog proyek, konten Indonesia, keterampilan, dan tautan sumber |
| `portfolio-en.js` | Terjemahan proyek dan label dalam bahasa Inggris |
| `portfolio.js`, `locale.js` | Galeri, grafik, detail proyek, dan perpindahan bahasa |
| `data.js`, `app.js` | Data simulasi, grafik dashboard, tabel, dan ekspor CSV |
| `style.css`, `portfolio.css`, `icon.svg` | Tata letak, palet pastel, dan ikon |
