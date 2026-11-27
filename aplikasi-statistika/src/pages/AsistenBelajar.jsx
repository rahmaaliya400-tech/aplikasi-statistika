
import { useState } from 'react'

function AsistenBelajar() {
  const [pesan, setPesan] = useState('')
  const [tahap, setTahap] = useState(0)
  const [soal, setSoal] = useState('')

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

    const menyebutSumbu =
      teks.includes('sumbu') ||
      teks.includes('mendatar') ||
      teks.includes('tegak')

    const menyebutTitik =
      teks.includes('titik') ||
      teks.includes('menghubungkan') ||
      teks.includes('menghubungkan titik')

    return menyebutSumbu && menyebutTitik
  }

  function kirimPesan(e) {
    e.preventDefault()

    if (!pesan.trim()) return

    const jawaban = pesan.trim()
    let balasan = ''
    let tahapBerikutnya = tahap

    if (tahap === 0) {
      setSoal(jawaban)

      balasan =
        '🌱 TAHAP 1 — MEMAHAMI INFORMASI\n\nTerima kasih sudah mengirimkan soal!\n\nMari kita pahami informasi di dalam soal tersebut.\n\nApa saja data atau informasi yang diketahui dari soal?\n\nCoba tuliskan informasi penting yang kamu temukan.'

      tahapBerikutnya = 1

    } else if (tahap === 1) {
      if (!periksaInformasi(jawaban)) {
        balasan =
          '😊 Jawabanmu belum lengkap.\n\nCoba perhatikan kembali soal yang diberikan.\n\nPetunjuk:\n- Berapa jumlah data pengunjung?\n- Berapa pengunjung pada hari pertama?\n- Berapa pengunjung pada hari berikutnya?\n\nTuliskan kembali informasi penting dari soal, ya!'

      } else {
        balasan =
          '🧠 TAHAP 2 — MEMBENTUK PEMAHAMAN KONSEP\n\nBagus! Kamu sudah menemukan informasi penting dalam soal.\n\nSekarang, apa yang ditanyakan dalam soal tersebut?\n\nMenurutmu, konsep statistika apa yang dapat digunakan? Apakah diagram garis, diagram lingkaran, persentase, atau sudut?\n\nCoba jelaskan alasanmu.'

        tahapBerikutnya = 2
      }

    } else if (tahap === 2) {
      if (!periksaKonsep(jawaban)) {
        balasan =
          '😊 Coba pikirkan kembali konsep yang tepat.\n\nPetunjuk:\nData tersebut menunjukkan jumlah pengunjung pada beberapa hari.\n\nDiagram apa yang dapat menunjukkan perubahan jumlah pengunjung dari hari ke hari?\n\nJelaskan alasanmu, ya!'

      } else {
        balasan =
          '✏️ TAHAP 3 — MENERAPKAN KONSEP\n\nBagus! Kamu sudah memilih diagram garis dan memberikan alasan.\n\nSekarang, bagaimana cara membuat diagram garis dari data tersebut?\n\nPetunjuk:\n- Apa yang dituliskan pada sumbu mendatar?\n- Apa yang dituliskan pada sumbu tegak?\n- Bagaimana cara menghubungkan titik-titik data?\n\nCoba jelaskan langkah penyelesaianmu.'

        tahapBerikutnya = 3
      }

    } else if (tahap === 3) {
      if (!periksaPenerapan(jawaban)) {
        balasan =
          '😊 Langkah penyelesaianmu masih perlu dilengkapi.\n\nPetunjuk:\n1. Tuliskan nama hari pada sumbu mendatar.\n2. Tuliskan jumlah pengunjung pada sumbu tegak.\n3. Tandai dan hubungkan titik-titik data.\n\nCoba jelaskan kembali langkahmu.'

      } else {
        balasan =
          '🎉 Hebat! Kamu sudah menyelesaikan tiga tahap kegiatan belajar RMT!\n\nKita sudah berlatih:\n\n1. Memahami informasi dalam soal.\n2. Membentuk pemahaman konsep.\n3. Menerapkan konsep untuk menyelesaikan masalah.\n\nIngat, periksa kembali ketepatan diagram dan data yang kamu sajikan.\n\nJika ingin belajar soal baru, tekan tombol Mulai Soal Baru!'

        tahapBerikutnya = 4
      }
    }

    setPercakapan((sebelumnya) => [
      ...sebelumnya,
      { pengirim: 'siswa', isi: jawaban },
      { pengirim: 'asisten', isi: balasan }
    ])

    setTahap(tahapBerikutnya)
    setPesan('')
  }

 function mulaiSoalBaru() {
  setTahap(0)
  setSoal('')
  setPesan('')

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
          💡 Belajar melalui tiga tahap: memahami informasi,
          membentuk konsep, dan menerapkan konsep.
        </p>
      </section>
    </div>
  )
}

export default AsistenBelajar
