
function normalisasi(teks) {
  return teks.toLowerCase()
    .replace(/[.,!?;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function mengandungSalahSatu(teks, daftar) {
  return daftar.some((kata) => teks.includes(kata))
}

function memilikiAngka(teks, angka) {
  return new RegExp(`(^|\\D)${angka}(\\D|$)`).test(teks)
}

// TAHAP 1: Memahami informasi
function periksaInformasi(jawaban) {
  const teks = normalisasi(jawaban)

  const angkaBenar = ['20', '25', '15'].every(
    (angka) => memilikiAngka(teks, angka)
  )

  const hariBenar = ['senin', 'selasa', 'rabu'].every(
    (hari) => teks.includes(hari)
  )

  const konteksBenar = mengandungSalahSatu(teks, [
    'pengunjung',
    'perpustakaan',
    'orang',
    'jumlah'
  ])

  return angkaBenar && hariBenar && konteksBenar
}

// TAHAP 2: Membentuk pemahaman konsep
function periksaKonsep(jawaban) {
  const teks = normalisasi(jawaban)

  const memilihDiagram = mengandungSalahSatu(teks, [
    'diagram garis',
    'grafik garis'
  ])

  const alasanBenar = mengandungSalahSatu(teks, [
    'perubahan',
    'setiap hari',
    'dari hari ke hari',
    'waktu',
    'perkembangan',
    'naik turun',
    'meningkat',
    'menurun'
  ])

  return memilihDiagram && alasanBenar
}

// TAHAP 3: Menerapkan konsep
function periksaPenerapan(jawaban) {
  const teks = normalisasi(jawaban)

  const sumbuX = mengandungSalahSatu(teks, [
    'sumbu mendatar',
    'sumbu x',
    'sumbu horizontal'
  ])

  const sumbuY = mengandungSalahSatu(teks, [
    'sumbu tegak',
    'sumbu y',
    'sumbu vertikal'
  ])

  const titikData = mengandungSalahSatu(teks, [
    'titik',
    'menandai',
    'memetakan'
  ])

  const menghubungkanTitik = mengandungSalahSatu(teks, [
    'menghubungkan',
    'hubungkan',
    'dihubungkan',
    'garis penghubung'
  ])

  return sumbuX && sumbuY && titikData && menghubungkanTitik
}

function buatPetunjuk(tahap, percobaan) {
  const petunjuk = {
    1: [
      '😊 Jawabanmu belum lengkap. Perhatikan kembali hari dan jumlah pengunjung pada soal.',
      '💡 Coba tuliskan jumlah pengunjung pada hari Senin, Selasa, dan Rabu.',
      '🌟 Periksa apakah kamu sudah menuliskan ketiga hari beserta jumlah pengunjungnya: 20, 25, dan 15 orang.'
    ],
    2: [
      '😊 Coba pikirkan kembali jenis diagram yang sesuai.',
      '💡 Diagram apa yang dapat menunjukkan perubahan jumlah pengunjung dari hari ke hari?',
      '🌟 Diagram garis dapat memperlihatkan perubahan data dari waktu ke waktu. Jelaskan alasanmu.'
    ],
    3: [
      '😊 Langkah penyelesaianmu masih belum lengkap.',
      '💡 Ingat bahwa diagram memiliki sumbu mendatar, sumbu tegak, dan titik-titik data.',
      '🌟 Tuliskan hari pada sumbu mendatar, jumlah pengunjung pada sumbu tegak, tandai titik data, lalu hubungkan titik-titik tersebut.'
    ]
  }

  const daftar = petunjuk[tahap]
  return daftar[Math.min(percobaan - 1, 2)]
}

function prosesLokal(pesan, tahap, percobaan) {
  let benar = false
  let balasan = ''

  if (tahap === 1) {
    benar = periksaInformasi(pesan)

    balasan = benar
      ? '🧠 TAHAP 2 — MEMBENTUK PEMAHAMAN KONSEP\n\nBagus! Kamu sudah menemukan informasi penting. Menurutmu, konsep statistika apa yang dapat digunakan untuk menyajikan data tersebut? Jelaskan alasanmu.'
      : buatPetunjuk(1, percobaan)
  }

  if (tahap === 2) {
    benar = periksaKonsep(pesan)

    balasan = benar
      ? '✏️ TAHAP 3 — MENERAPKAN KONSEP\n\nBagus! Sekarang, bagaimana cara membuat diagram garis? Apa yang ditulis pada sumbu mendatar dan tegak? Bagaimana menghubungkan titik-titik data?'
      : buatPetunjuk(2, percobaan)
  }

  if (tahap === 3) {
    benar = periksaPenerapan(pesan)

    balasan = benar
      ? '🎉 Hebat! Kamu sudah menyelesaikan tiga tahap kegiatan belajar RMT!\n\nKita sudah berlatih memahami informasi, membentuk konsep, dan menerapkan konsep.'
      : buatPetunjuk(3, percobaan)
  }

  return {
    balasan,
    tahapBerikutnya: benar ? tahap + 1 : tahap,
    lanjutTahap: benar
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Metode tidak diizinkan.'
    })
  }

  const { pesan, tahap, jumlahPercobaan } = req.body || {}

  if (
    typeof pesan !== 'string' ||
    !pesan.trim() ||
    pesan.length > 3000 ||
    !Number.isInteger(tahap) ||
    tahap < 0 ||
    tahap > 3 ||
    !Number.isInteger(jumlahPercobaan) ||
    jumlahPercobaan < 1
  ) {
    return res.status(400).json({
      error: 'Data pesan atau tahap tidak valid.'
    })
  }

  if (tahap === 0) {
    return res.status(200).json({
      balasan:
        '🌱 TAHAP 1 — MEMAHAMI INFORMASI\n\nPerhatikan data jumlah pengunjung perpustakaan berikut:\n\n• Senin: 20 orang\n• Selasa: 25 orang\n• Rabu: 15 orang\n\nApa saja data atau informasi yang diketahui dari soal? Coba tuliskan informasi penting yang kamu temukan.',
      tahapBerikutnya: 1,
      lanjutTahap: true
    })
  }

  return res.status(200).json(
    prosesLokal(pesan, tahap, jumlahPercobaan)
  )
}
