
function periksaInformasi(jawaban) {
  const teks = jawaban.toLowerCase()

  const angka = ['20', '25', '15', '30', '35']
  const lengkap = angka.every((n) => teks.includes(n))

  const menyebutData =
    teks.includes('pengunjung') ||
    teks.includes('perpustakaan') ||
    teks.includes('orang')

  return lengkap && menyebutData
}

function periksaKonsep(jawaban) {
  const teks = jawaban.toLowerCase()

  const memilihGaris =
    teks.includes('diagram garis') ||
    teks.includes('garis')

  const memberiAlasan =
    teks.includes('perubahan') ||
    teks.includes('setiap hari') ||
    teks.includes('waktu') ||
    teks.includes('hari')

  return memilihGaris && memberiAlasan
}

function periksaPenerapan(jawaban) {
  const teks = jawaban.toLowerCase()

  return (
    (teks.includes('mendatar') || teks.includes('sumbu x')) &&
    (teks.includes('tegak') || teks.includes('sumbu y')) &&
    (teks.includes('titik') || teks.includes('menandai')) &&
    (teks.includes('menghubungkan') || teks.includes('hubungkan'))
  )
}

function buatPetunjuk(tahap, percobaan) {
  const petunjuk = {
    1: [
      '😊 Jawabanmu belum lengkap. Coba baca kembali informasi dalam soal.',
      '💡 Perhatikan angka-angka jumlah pengunjung pada setiap hari.',
      '🌟 Tuliskan data pengunjung dari hari pertama sampai hari kelima secara berurutan.'
    ],
    2: [
      '😊 Coba pikirkan kembali jenis diagram yang sesuai.',
      '💡 Apakah kamu ingin menunjukkan perubahan jumlah pengunjung dari waktu ke waktu?',
      '🌟 Diagram garis dapat memperlihatkan perubahan data dari hari ke hari. Jelaskan alasanmu.'
    ],
    3: [
      '😊 Langkah penyelesaianmu masih belum lengkap. Coba pikirkan bagian-bagian diagram garis.',
      '💡 Ingat bahwa diagram memiliki sumbu mendatar, sumbu tegak, dan titik-titik data.',
      '🌟 Tuliskan nama hari pada sumbu mendatar, jumlah pengunjung pada sumbu tegak, tandai titik data, lalu hubungkan titik-titik tersebut.'
    ]
  }

  return petunjuk[tahap][Math.min(percobaan - 1, 2)]
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Metode tidak diizinkan'
    })
  }

  const { pesan, tahap, jumlahPercobaan } = req.body || {}

  if (typeof pesan !== 'string' ||
      !Number.isInteger(tahap) ||
      !Number.isInteger(jumlahPercobaan)) {
    return res.status(400).json({
      error: 'Data pesan atau tahap tidak valid.'
    })
  }

  let balasan = ''
  let tahapBerikutnya = tahap
  let lanjutTahap = false

  if (tahap === 0) {
    balasan = '🌱 TAHAP 1 — MEMAHAMI INFORMASI\n\nApa saja data atau informasi yang diketahui dari soal? Coba tuliskan informasi penting yang kamu temukan.'
    tahapBerikutnya = 1
    lanjutTahap = true
  } else if (tahap === 1) {
    if (!periksaInformasi(pesan)) {
      balasan = buatPetunjuk(1, jumlahPercobaan)
    } else {
      balasan = '🧠 TAHAP 2 — MEMBENTUK PEMAHAMAN KONSEP\n\nBagus! Kamu sudah menemukan informasi penting. Menurutmu, konsep statistika apa yang dapat digunakan? Jelaskan alasanmu.'
      tahapBerikutnya = 2
      lanjutTahap = true
    }
  } else if (tahap === 2) {
    if (!periksaKonsep(pesan)) {
      balasan = buatPetunjuk(2, jumlahPercobaan)
    } else {
      balasan = '✏️ TAHAP 3 — MENERAPKAN KONSEP\n\nBagus! Sekarang, bagaimana cara membuat diagram garis? Apa yang ditulis pada sumbu mendatar dan tegak? Bagaimana menghubungkan titik-titik data?'
      tahapBerikutnya = 3
      lanjutTahap = true
    }
  } else if (tahap === 3) {
    if (!periksaPenerapan(pesan)) {
      balasan = buatPetunjuk(3, jumlahPercobaan)
    } else {
      balasan = '🎉 Hebat! Kamu sudah menyelesaikan tiga tahap kegiatan belajar RMT!\n\nKita sudah berlatih memahami informasi, membentuk konsep, dan menerapkan konsep.'
      tahapBerikutnya = 4
      lanjutTahap = true
    }
  } else {
    return res.status(400).json({
      error: 'Tahap pembelajaran tidak valid.'
    })
  }

  return res.status(200).json({
    balasan,
    tahapBerikutnya,
    lanjutTahap
  })
}
