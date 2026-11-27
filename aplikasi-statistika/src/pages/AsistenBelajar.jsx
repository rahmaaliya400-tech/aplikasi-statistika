
import { useState } from 'react'

function AsistenBelajar() {
  const [pesan, setPesan] = useState('')
  const [tahap, setTahap] = useState(0)
  const [jumlahPercobaan, setJumlahPercobaan] = useState(0)

  const [percakapan, setPercakapan] = useState([
    {
      pengirim: 'asisten',
      isi: 'Halo! 👋 Aku Asisten Belajar Statistika. Yuk, kita belajar diagram garis dan diagram lingkaran bersama. Tuliskan soal yang ingin kamu pahami!'
    }
  ])

  // Memeriksa informasi pada soal contoh
  function periksaInformasi(jawaban) {
    const teks = jawaban.toLowerCase()

    const dataDitemukan = ['20', '25', '15', '30', '35']
      .every((angka) => teks.includes(angka))

    const menyebutData =
      teks.includes('pengunjung') ||
      teks.includes('perpustakaan') ||
      teks.includes('orang')

    return dataDitemukan && menyebutData
  }

  // Memeriksa pemilihan konsep
  function periksaKonsep(jawaban) {
    const teks = jawaban.toLowerCase()

    const memilihDiagramGaris =
      teks.includes('diagram garis') ||
      teks.includes('garis')

    const memberiAlasan =
      teks.includes('perubahan') ||
      teks.includes('setiap hari') ||
      teks.includes('waktu') ||
      teks.includes('hari')

    return memilihDiagramGaris && memberiAlasan
  }

  // Memeriksa langkah penerapan
  function periksaPenerapan(jawaban) {
    const teks = jawaban.toLowerCase()

    const menyebutSumbuMendatar =
      teks.includes('mendatar') ||
      teks.includes('sumbu x')

    const menyebutSumbuTegak =
      teks.includes('tegak') ||
      teks.includes('sumbu y')

    const menyebutTitik =
      teks.includes('titik') ||
      teks.includes('menandai')

    const menghubungkanTitik =
      teks.includes('menghubungkan') ||
      teks.includes('hubungkan')

    return (
      menyebutSumbuMendatar &&
      menyebutSumbuTegak &&
      menyebutTitik &&
      menghubungkanTitik
    )
  }

  // Memberikan petunjuk sesuai jumlah percobaan
  function buatPetunjuk(tahapAktif, percobaan) {
    const petunjuk = {
      1: [
        '😊 Jawabanmu belum lengkap. Coba baca kembali soal dengan perlahan. Informasi apa saja yang kamu temukan?',
        '💡 Petunjuk tambahan:\n\nPerhatikan angka-angka dalam soal. Coba temukan jumlah pengunjung pada setiap hari.',
        '🌟 Yuk, kita cari bersama! Tuliskan data pengunjung dari hari pertama sampai hari kelima secara berurutan. Periksa kembali angka-angkanya.'
      ],
      2: [
        '😊 Coba pikirkan kembali jenis diagram yang sesuai dengan informasi dalam soal.',
        '💡 Petunjuk tambahan:\n\nData tersebut menunjukkan jumlah pengunjung pada beberapa hari. Apakah kamu ingin menunjukkan perubahan dari waktu ke waktu?',
        '🌟 Ingat kembali fungsi diagram garis. Diagram ini dapat digunakan untuk memperlihatkan perubahan data dari hari ke hari. Coba pilih konsep yang sesuai dan jelaskan alasannya.'
      ],
      3: [
        '😊 Langkah penyelesaianmu masih belum lengkap. Coba pikirkan bagian-bagian diagram garis.',
        '💡 Petunjuk tambahan:\n\nIngat bahwa diagram memiliki sumbu mendatar dan sumbu tegak. Selain itu, terdapat titik-titik data.',
        '🌟 Yuk, susun langkahnya satu per satu:\n1. Tuliskan nama hari pada sumbu mendatar.\n2. Tuliskan jumlah pengunjung pada sumbu tegak.\n3. Tandai setiap titik data.\n4. Hubungkan titik-titik tersebut.'
      ]
    }

    const daftarPetunjuk = petunjuk[tahapAktif]
    return daftarPetunjuk[Math.min(percobaan - 1, 2)]
  }

  function kirimPesan(e) {
    e.preventDefault()

    if (!pesan.trim()) return

    const jawaban = pesan.trim()
    const percobaanBerikutnya = jumlahPercobaan + 1

    let balasan = ''
    let tahapBerikutnya = tahap
    let lanjutTahap = false

    if (tahap === 0) {
      balasan =
        '🌱 TAHAP 1 — MEMAHAMI INFORMASI\n\nTerima kasih sudah mengirimkan soal!\n\nMari kita pahami informasi di dalam soal tersebut.\n\nApa saja data atau informasi yang diketahui dari soal?\n\nCoba tuliskan informasi penting yang kamu temukan.'

      tahapBerikutnya = 1
      lanjutTahap = true

    } else if (tahap === 1) {
      if (!periksaInformasi(jawaban)) {
        balasan = buatPetunjuk(1, percobaanBerikutnya)
      } else {
        balasan =
          '🧠 TAHAP 2 — MEMBENTUK PEMAHAMAN KONSEP\n\nBagus! Kamu sudah menemukan informasi penting dalam soal.\n\nSekarang, apa yang ditanyakan dalam soal tersebut?\n\nMenurutmu, konsep statistika apa yang dapat digunakan? Apakah diagram garis, diagram lingkaran, persentase, atau sudut?\n\nCoba jelaskan alasanmu.'

        tahapBerikutnya = 2
        lanjutTahap = true
      }

    } else if (tahap === 2) {
      if (!periksaKonsep(jawaban)) {
        balasan = buatPetunjuk(2, percobaanBerikutnya)
      } else {
        balasan =
          '✏️ TAHAP 3 — MENERAPKAN KONSEP\n\nBagus! Kamu sudah memilih diagram garis dan memberikan alasan.\n\nSekarang, bagaimana cara membuat diagram garis dari data tersebut?\n\nPetunjuk:\n- Apa yang dituliskan pada sumbu mendatar?\n- Apa yang dituliskan pada sumbu tegak?\n- Bagaimana cara menghubungkan titik-titik data?\n\nCoba jelaskan langkah penyelesaianmu.'

        tahapBerikutnya = 3
        lanjutTahap = true
      }

    } else if (tahap === 3) {
      if (!periksaPenerapan(jawaban)) {
        balasan = buatPetunjuk(3, percobaanBerikutnya)
      } else {
        balasan =
          '🎉 Hebat! Kamu sudah menyelesaikan tiga tahap kegiatan belajar RMT!\n\nKita sudah berlatih:\n\n1. Memahami informasi dalam soal.\n2. Membentuk pemahaman konsep.\n3. Menerapkan konsep untuk menyelesaikan masalah.\n\nIngat, periksa kembali ketepatan diagram dan data yang kamu sajikan.\n\nJika masih ingin belajar, tekan tombol Mulai Soal Baru!'

        tahapBerikutnya = 4
        lanjutTahap = true
      }
    }

    setPercakapan((sebelumnya) => [
      ...sebelumnya,
      { pengirim: 'siswa', isi: jawaban },
      { pengirim: 'asisten', isi: balasan }
    ])

    setTahap(tahapBerikutnya)
    setPesan('')
    setJumlahPercobaan(lanjutTahap ? 0 : percobaanBerikutnya)
  }

  // Memulai pembelajaran dari awal
  function mulaiSoalBaru() {
    setTahap(0)
    setPesan('')
    setJumlahPercobaan(0)

    setPercakapan([
      {
        pengirim: 'asisten',
        isi: 'Halo! 👋 Aku Asisten Belajar Statistika. Yuk, kita belajar diagram garis dan diagram lingkaran bersama. Tuliskan soal yang ingin kamu pahami!'
      }
    ])
  }

  return (
    <div className="container">
      <section className="hero-card">
        <div>
          <span className="hero-label">
            🤖 ASISTEN BELAJAR
          </span>

          <h2>Teman Belajar Statistika!</h2>

          <p>
            Yuk, pahami soal matematika dengan
            petunjuk bertahap berdasarkan RMT.
          </p>
        </div>

        <div className="hero-character">🦊</div>
      </section>

      <section
        className="materi-card"
        style={{ marginTop: '25px' }}
      >
        <h3>💬 Ruang Diskusi</h3>

        <div
          style={{
            padding: '12px',
            background: '#fff7e6',
            borderRadius: '12px',
            marginBottom: '15px',
            fontSize: '13px'
          }}
        >
          <strong>🧠 Cara Belajar Bertahap</strong>
          <p>
            Materi dibagi menjadi langkah-langkah kecil,
            penjelasan dibuat sederhana, dan petunjuk
            diberikan sesuai kesulitan jawabanmu.
          </p>
          <p>
            🌱 Memahami informasi
            <br />
            🧠 Membentuk konsep
            <br />
            ✏️ Menerapkan konsep
          </p>
        </div>

        <div
          style={{
            minHeight: '250px',
            maxHeight: '400px',
            overflowY: 'auto',
            padding: '15px',
            background: '#f8f5ff',
            borderRadius: '15px',
            marginBottom: '15px'
          }}
        >
          {percakapan.map((item, index) => (
            <div
              key={index}
              style={{
                textAlign:
                  item.pengirim === 'siswa'
                    ? 'right'
                    : 'left',
                marginBottom: '15px'
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  maxWidth: '85%',
                  padding: '12px',
                  borderRadius: '12px',
                  background:
                    item.pengirim === 'siswa'
                      ? '#dbeafe'
                      : '#ffffff',
                  whiteSpace: 'pre-line'
                }}
              >
                <strong>
                  {item.pengirim === 'siswa'
                    ? 'Kamu'
                    : '🤖 Asisten'}
                </strong>

                <p>{item.isi}</p>
              </div>
            </div>
          ))}
        </div>

        {tahap === 4 && (
          <button
            type="button"
            onClick={mulaiSoalBaru}
            style={{ marginBottom: '15px' }}
          >
            🔄 Mulai Soal Baru
          </button>
        )}

        {tahap !== 4 && (
          <form
            onSubmit={kirimPesan}
            style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap'
            }}
          >
            <input
              type="text"
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              placeholder="Tuliskan soal atau jawabanmu..."
              style={{
                flex: '1',
                minWidth: '180px',
                padding: '12px',
                borderRadius: '10px',
                border: '1px solid #ccc'
              }}
            />

            <button type="submit">
              Kirim →
            </button>
          </form>
        )}

        <p style={{ marginTop: '15px', fontSize: '13px' }}>
          💡 Asisten memberikan bantuan secara bertahap
          agar kamu dapat memahami konsep dengan lebih baik.
        </p>
      </section>
    </div>
  )
}

export default AsistenBelajar
