# 🌈 Aesthetic WhatsApp Bot

Bot WhatsApp modern dan estetik yang dibangun menggunakan library `@whiskeysockets/baileys`. Bot ini memiliki fitur utama pembuatan stiker dari gambar maupun video.

## ✨ Fitur
- [x] **Sticker Maker**: Ubah gambar atau video menjadi stiker secara instan.
- [x] **Aesthetic Menu**: Tampilan menu yang bersih dan menarik.
- [x] **Fast Response**: Dibangun dengan performa tinggi.
- [x] **Simple Setup**: Mudah dijalankan bagi pemula.

## 🚀 Cara Instalasi

### Prasyarat
- [Node.js](https://nodejs.org/) (Versi 16 atau lebih baru)
- [FFmpeg](https://ffmpeg.org/) (Untuk fitur stiker video)

### Langkah-langkah
1. **Clone Repositori**
   ```bash
   git clone https://github.com/USERNAME/aesthetic-wa-bot.git
   cd aesthetic-wa-bot
   ```

2. **Instal Dependensi**
   ```bash
   npm install
   ```

3. **Jalankan Bot**
   ```bash
   node index.js
   ```

4. **Hubungkan WhatsApp**
   - Setelah menjalankan perintah di atas, QR Code akan muncul di terminal.
   - Buka WhatsApp di ponsel Anda.
   - Pergi ke **Perangkat Tertaut** > **Tautkan Perangkat**.
   - Scan QR Code yang muncul di terminal.

## 🛠️ Perintah (Commands)
| Perintah | Deskripsi |
| :--- | :--- |
| `.menu` | Menampilkan menu utama |
| `.sticker` | Membuat stiker dari gambar/video |
| `.ping` | Mengecek status bot |
| `.owner` | Informasi pembuat bot |

## 📝 Catatan
Bot ini menggunakan sistem `session` berbasis file. Jika Anda ingin mengganti akun WhatsApp, hapus folder `session` dan jalankan ulang bot untuk memindai QR Code baru.

---
Dibuat dengan ❤️ oleh [Manus AI](https://manus.im)
