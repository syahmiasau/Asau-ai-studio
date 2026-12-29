# Rancak

Studio video promosi untuk penjual online. Gambar produk dan klip video digabungkan dengan teks, muzik dan suara, terus dalam pelayar.

## Ciri

- Lapan jenis video: promosi, cerita, sebelum dan selepas, 3 sebab, cara guna, tawaran, koleksi, di sebalik tabir
- Banyak video disimpan serentak, dengan salinan dan padam
- Sehingga 20 babak gambar, klip video atau teks sahaja, dengan potongan masa klip
- Tiga gaya, warna jenama, dan saiz 9:16, 4:5 atau 1:1
- Muzik dijana dalam aplikasi, rakaman suara atau audio yang dimuat naik
- Skrip, kapsyen dan prompt klip ditulis AI
- Simpan sebagai video atau poster PNG
- Boleh dipasang pada telefon dan komputer

## Cuba di komputer sendiri

```sh
python3 -m http.server 8000
```

Buka http://localhost:8000 dalam Chrome atau Edge. Tiada langkah binaan.

## Terbitkan

Hos folder ini pada mana-mana hos laman statik HTTPS, seperti Netlify atau GitHub Pages. HTTPS diperlukan untuk memasang aplikasi. Kemudian pilih **Pasang aplikasi** dalam menu Chrome, atau **Tambah ke Skrin Utama** dalam Safari.

## AI

Tekan **Tetapan AI** dan masukkan kunci API Gemini anda. Kunci disimpan dalam pelayar anda sahaja. Jangan letak kunci dalam kod atau repo ini. Pada pelan percuma, Google boleh menggunakan kandungan yang dihantar untuk memperbaiki produknya.

Nama model ditetapkan dalam `mandiri.js`.

## Had

- Klip orang AI dijana di luar aplikasi, contohnya di Google Flow, kemudian ditambah sebagai babak.
- Tiada auto-post ke media sosial.
- Projek disimpan dalam pelayar sahaja, tanpa sandaran.
- Rakaman mengambil masa sepanjang video, dan tab perlu kekal terbuka.
- Format video bergantung pada pelayar: MP4 jika disokong, jika tidak WebM.

## Fail

| Fail | Fungsi |
|---|---|
| `index.html` | Antara muka, lukisan video, muzik dan rakaman |
| `mandiri.js` | Simpan fail, sambungan Gemini dan tetapan |
| `sw.js` | Sokongan luar talian |
| `manifest.webmanifest` | Maklumat pemasangan |
