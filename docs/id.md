# ValorantCM: panduan pengguna

[Halaman utama](../README.md) · Bahasa Indonesia

ValorantCM menyimpan pengaturan VALORANT kamu sebagai konfigurasi. Kamu menyimpan pengaturan sebuah akun satu kali, lalu menerapkannya lagi ke akun yang sama, memindahkannya ke akun lain milikmu, atau membagikannya ke teman sebagai kode atau file.

## Daftar isi

- [Unduh](#unduh)
- [Sebelum mulai](#sebelum-mulai)
- [Menyimpan pengaturanmu](#menyimpan-pengaturanmu)
- [Melihat dan mengedit konfigurasi](#melihat-dan-mengedit-konfigurasi)
- [Menerapkan konfigurasi](#menerapkan-konfigurasi)
- [Beberapa akun](#beberapa-akun)
- [Berbagi dan mengimpor](#berbagi-dan-mengimpor)
- [Cadangan](#cadangan)
- [Pengaturan aplikasi](#pengaturan-aplikasi)
- [Isi sebuah konfigurasi](#isi-sebuah-konfigurasi)
- [Keamanan](#keamanan)
- [Masalah umum](#masalah-umum)
- [Sanggahan](#sanggahan)

## Unduh

1. Buka [rilis terbaru](https://github.com/ItzRxg3/ValorantCM/releases/latest) dan unduh `ValorantCM.exe`.
2. Jalankan. Tidak ada installer: aplikasinya hanya satu file, dan kamu bisa menyimpannya di folder mana pun.

Aplikasi ini berjalan di Windows 10 dan 11 (64-bit). Aplikasi membutuhkan WebView2 Runtime, yang sudah ada di Windows 11 dan Windows 10 yang mutakhir.

Untuk memastikan file itu resmi, bandingkan hash SHA-256-nya dengan hash di catatan rilis dan di `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Aplikasi juga bisa melakukan pemeriksaan yang sama sendiri: **Tentang** → **Periksa dengan rilis GitHub**.

## Sebelum mulai

- **Riot Client** harus berjalan dan sudah masuk. Kartu di bagian atas bilah samping menampilkan akun yang sedang masuk dan apakah Riot Client terhubung.
- **VALORANT** harus ditutup selama pengaturan diubah: game menulis ulang pengaturannya sendiri saat keluar. Riot Client boleh tetap terbuka.
- Sebuah akun muncul di aplikasi setelah akun itu pernah menjalankan VALORANT di PC ini setidaknya satu kali.

## Menyimpan pengaturanmu

![Menyimpan pengaturan sebagai konfigurasi](screenshots/id/save.webp)

1. Buka **Konfigurasi** lalu tekan **Simpan pengaturan saat ini**.
2. Beri nama pada konfigurasi, atau biarkan kolomnya kosong agar dinamai sesuai akun dan tanggal.
3. Di bawah **Apa yang disimpan**, hapus centang kategori yang tidak ingin kamu masukkan ke konfigurasi.
4. Tekan **Simpan konfigurasi**.

Kamu juga bisa menyimpan pengaturan akun lain di PC ini: **Akun** → **Simpan sebagai konfigurasi**. Untuk akun yang sedang masuk, snapshot-nya diambil dari cloud Riot, sedangkan untuk akun lain diambil dari salinan pengaturan mereka di PC ini (sesuai sesi terakhir mereka di sini).

## Melihat dan mengedit konfigurasi

![Konfigurasi di tab Tanda bidik](screenshots/id/config.webp)

Konfigurasi terbuka di tab yang sama dengan pengaturan game: **Umum**, **Kontrol**, **Tanda bidik**, **Video** dan **Audio**, dengan nilai yang mudah dibaca, bukan angka mentah. Nilai yang berbeda dari bawaan game punya ikon reset di sebelahnya: **Kembali ke bawaan game**.

- Chip di bawah **Dalam konfigurasi ini:** menunjukkan kategori apa saja yang ada di konfigurasi. Hapus centang salah satunya agar pengaturan itu tidak diubah saat konfigurasi diterapkan.
- Ubah nilai apa pun dan konfigurasi masuk ke mode edit. Tekan **Simpan perubahan**, **Simpan sebagai salinan** atau **Buang** di bagian bawah.
- **Tanda bidik**: semua profil tanda bidik dengan pratinjau langsung. **Duplikat** menyalin sebuah profil, **Hapus profil** menghapusnya, **Jadikan tanda bidik yang dipilih** memilih profil yang ditampilkan game. **Gunakan opsi lanjutan** membuka tanda bidik saat membidik lewat sight dan tanda bidik sniper, seperti di game.

![Tab Kontrol](screenshots/id/controls.webp)

- **Kontrol**: sensitivitas dan semua pemetaan tombol, termasuk tombol untuk masing-masing agen. Klik sebuah tombol lalu tekan tombol barunya (tombol mouse atau satu langkah roda juga bisa). Klik kanan sebuah tombol untuk melepas pemetaannya, dan Esc membatalkan.

## Menerapkan konfigurasi

![Dialog penerapan](screenshots/id/apply.webp)

1. Buka konfigurasi lalu tekan **Terapkan**.
2. Dialog menampilkan daftar kategori beserta jumlah nilai yang akan diubah oleh masing-masing. **sudah sama** berarti tidak ada yang perlu diubah.
3. Tekan angka di samping sebuah kategori untuk melihat setiap nilai sebagai “sekarang → sesudah”, lalu hapus centang nilai yang ingin kamu biarkan seperti adanya.
4. Tanda bidik bisa **Ganti tanda bidikku** atau ditambahkan ke milikmu (**Tambahkan ke milikku**, lalu centang profil yang ingin ditambahkan).
5. Tekan **Terapkan**.

Pengaturanmu saat ini dicadangkan lebih dulu. Kalau hasilnya tidak sesuai, tekan **Urungkan** di pesan yang muncul, atau pulihkan cadangannya di tab **Cadangan**. Perubahannya akan terlihat saat kamu menjalankan VALORANT berikutnya.

Perlu diketahui:

- **Layar** (resolusi dan mode jendela) bergantung pada monitor, jadi kategori ini tidak dicentang dari awal bila konfigurasinya berasal dari akun lain.
- **Grafis** dan **Layar** disimpan di PC ini, bukan di cloud Riot. Jika PC ini belum punya file untuk akun tersebut, jalankan VALORANT dengan akun itu satu kali.
- **Kata yang dibisukan** bersifat pribadi. Kata-kata itu tercantum di bawah **Antarmuka & permainan** dan hanya ikut berpindah jika kamu mencentangnya.

## Beberapa akun

![Akun di PC ini](screenshots/id/accounts.webp)

**Akun** menampilkan setiap akun yang pernah bermain VALORANT di PC ini, lengkap dengan tanda bidik dan sensitivitasnya.

Riot hanya mengizinkan pengaturan cloud milik akun yang sedang masuk di Riot Client untuk diubah. Untuk menerapkan sebuah konfigurasi ke beberapa akun sekaligus, buka konfigurasinya lalu tekan **Ke akun…**, kemudian pilih akun dan **Apa yang ditransfer**, lalu tekan **Sinkronkan**:

- akun yang sedang masuk langsung mendapatkan semuanya;
- akun lainnya langsung mendapatkan grafis dan layar, sedangkan sisanya menunggu dalam antrean. Saat kamu masuk ke akun seperti itu di Riot Client, aplikasi (harus sedang berjalan) menerapkan konfigurasinya sendiri.

Sinkronisasi baru untuk sebuah akun menggantikan yang sedang menunggunya. Sinkronisasi dalam antrean bisa dibatalkan di halaman **Akun**.

Ikon tempat sampah di samping akun menghapusnya dari PC ini: aplikasi mencadangkan file pengaturannya dan menghapus folder pengaturan VALORANT miliknya. Pengaturan yang disimpan di Riot (tanda bidik, pemetaan tombol, sensitivitas, dan sebagian besar pengaturan game) tidak berubah.

## Berbagi dan mengimpor

**Bagikan** di halaman sebuah konfigurasi membuat salinan untuk orang lain:

- pilih kategori yang ingin disertakan;
- **Salin kode** menaruh kode `VCM1-…` di clipboard, **Simpan file…** menyimpan file `.vcm`.

Data pribadi tidak pernah ikut: perangkat audio, perjanjian yang sudah disetujui, ID monitor, dan Riot ID kamu. Kata yang dibisukan hanya ikut jika kamu mencentangnya.

Untuk menambahkan konfigurasi milik orang lain, tekan **Impor** di halaman **Konfigurasi** lalu tempel kodenya, atau pilih file `.vcm` (kamu juga bisa menyeret file ke jendela). Konfigurasi yang diimpor masuk ke pustakamu dan tidak ada yang berubah sampai kamu menerapkannya. Aplikasi hanya menyimpan pengaturan yang dikenalnya dari konfigurasi itu, masing-masing di kategorinya sendiri.

## Cadangan

Aplikasi membuat cadangan sebelum setiap penerapan, sinkronisasi, dan pemulihan, dan menyimpan 50 yang terakhir untuk tiap akun. Sebuah cadangan berisi pengaturan cloud akun dan file grafisnya.

**Pulihkan** mengembalikan pengaturan akun ke keadaan di dalam cadangan. Untuk itu akun tersebut harus sudah masuk di Riot Client dan VALORANT harus ditutup, dan aplikasi mencadangkan keadaan saat ini lebih dulu, sehingga pemulihan pun bisa dibatalkan. **Buka folder** menampilkan file cadangan.

## Pengaturan aplikasi

![Pengaturan](screenshots/id/settings.webp)

- **Bahasa**: 26 bahasa, atau bahasa Windows.
- **Tema**: delapan tema, atau **Sistem** yang mengikuti mode terang atau gelap Windows.
- **Animasi**: penuh atau dikurangi. Mode dikurangi dipakai dengan sendirinya saat “Tampilkan animasi” di Windows dimatikan.
- **Buka folder data**: konfigurasi dan cadangan disimpan di `%APPDATA%\ValorantCM`.

**Tentang** menampilkan versi dan SHA-256 dari file yang sedang berjalan, lalu memeriksanya dengan rilis GitHub.

## Isi sebuah konfigurasi

| Kategori | Cakupannya | Disimpan di |
| --- | --- | --- |
| Tanda bidik | semua profil tanda bidik dan yang dipilih | cloud Riot |
| Mouse | sensitivitas | cloud Riot |
| Pemetaan tombol | tombol, termasuk tombol untuk masing-masing agen | cloud Riot |
| Audio | volume, obrolan suara, mikrofon | cloud Riot |
| Antarmuka & permainan | minimap, statistik performa, pengaturan lainnya | cloud Riot |
| Grafis | kualitas, batas FPS, Reflex | PC ini |
| Layar | resolusi dan mode jendela | PC ini |

Tidak pernah dipindahkan: perangkat audio, perjanjian yang sudah disetujui, pilihan monitor, dan Riot ID kamu. Beberapa opsi milik akun Riot kamu, bukan bagian dari pengaturan game (misalnya menyembunyikan Riot ID), jadi opsi itu juga bukan bagian dari konfigurasi.

## Keamanan

- ValorantCM tidak pernah menyentuh proses game atau Riot Vanguard: tanpa handle proses, tanpa membaca memori, tanpa injeksi, tanpa driver, tanpa input simulasi. Untuk mengetahui apakah game sedang berjalan, aplikasi hanya membaca daftar nama proses.
- Pengaturan dibaca dan ditulis dengan cara yang sama seperti yang dilakukan game: lewat koneksi lokal Riot Client dan layanan pengaturan Riot, serta lewat file konfigurasi game di `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Tidak ada yang dikirim ke mana pun selain ke layanan milik Riot sendiri.
- Layanan pengaturan bukan API publik resmi. Riot bisa mengubahnya kapan saja, dan kamu memakai aplikasi ini dengan risiko sendiri.

## Masalah umum

- **“Riot Client harus berjalan dan sudah masuk”**: jalankan Riot Client lalu masuk.
- **“Tutup VALORANT untuk menerapkan”**: keluar dari game. Riot Client boleh tetap terbuka.
- **“tidak ada file di PC ini”** di samping Grafis atau Layar: akun ini belum pernah bermain di PC ini. Jalankan VALORANT dengan akun itu satu kali.
- **Akun tidak ada di daftar**: jalankan VALORANT dengan akun itu satu kali, lalu tekan **Segarkan** di halaman **Akun**.
- **Ada yang salah setelah penerapan**: tekan **Urungkan**, atau pulihkan cadangannya dari tab **Cadangan**.

## Sanggahan

ValorantCM adalah alat gratis tidak resmi yang disediakan “apa adanya”, tanpa jaminan apa pun. Kamu memakainya dengan risiko sendiri.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
