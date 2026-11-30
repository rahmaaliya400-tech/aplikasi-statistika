# Aplikasi Statistika

## Menjalankan aplikasi lokal

Fitur API chatbot berjalan sebagai Vercel Function. Salin `.env.example` menjadi
`.env.local`, lalu isi `AI_API_KEY` dengan kunci OpenRouter yang aktif. Jangan
menyimpan kunci di kode atau membagikan file `.env.local`.

Jalankan aplikasi melalui Vercel CLI (`vercel dev`) agar frontend dan endpoint
`/api` tersedia bersama. `npm run dev` hanya menjalankan Vite dan tidak
menyediakan endpoint serverless.

Untuk deployment, tambahkan `AI_API_KEY`, `AI_API_URL`, dan `AI_MODEL` sebagai
Environment Variables pada pengaturan proyek Vercel. Jangan menambahkan kunci
API ke variabel frontend dengan awalan `VITE_`.

Mode Tanya AI mengirim pesan percakapan ke OpenRouter untuk diproses. Hindari
mengirim nama, kode siswa, atau informasi pribadi.

## Pengembangan

Proyek ini menggunakan React dan Vite.
