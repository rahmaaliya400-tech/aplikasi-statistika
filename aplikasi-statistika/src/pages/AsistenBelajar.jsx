
import { useState } from 'react'

function AsistenBelajar() {
  const [pesan, setPesan] = useState('')
  const [tahap, setTahap] = useState(0)
  const [jumlahPercobaan, setJumlahPercobaan] = useState(0)
  const [sedangMengirim, setSedangMengirim] = useState(false)

  const [percakapan, setPercakapan] = useState([
    {
      pengirim: 'asisten',
      isi: 'Halo! Selamat datang di Asisten Belajar Statistika Asyik! 🌟\n\nSaya akan membantumu belajar statistika melalui tiga tahap RMT. Yuk, kita belajar bersama secara perlahan!'
    }
  ])

  // Mengirim jawaban siswa ke backend
  async function kirimPesan(e) {
    e.preventDefault()

    if (!pesan.trim() || sedangMengirim) return

    const jawaban = pesan.trim()
    const percobaanBerikutnya = jumlahPercobaan + 1

    setPercakapan((sebelumnya) => [
      ...sebelumnya,
      {
        pengirim: 'siswa',
        isi: jawaban
      }
    ])

    setPesan('')
    setSedangMengirim(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          pesan: jawaban,
          tahap,
          jumlahPercobaan: percobaanBerikutnya
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error || 'Gagal menghubungi asisten belajar.'
        )
      }

      setPercakapan((sebelumnya) => [
        ...sebelumnya,
        {
          pengirim: 'asisten',
          isi: data.balasan
        }
      ])

      setTahap(data.tahapBerikutnya)

      setJumlahPercobaan(
        data.lanjutTahap ? 0 : percobaanBerikutnya
      )
    } catch (error) {
      console.error('Kesalahan chatbot:', error)

      setPercakapan((sebelumnya) => [
        ...sebelumnya,
        {
          pengirim: 'asisten',
          isi: 'Maaf, asisten belajar belum dapat dihubungi. Silakan coba kembali.'
        }
      ])
    } finally {
      setSedangMengirim(false)
    }
  }

  // Memulai pembelajaran dari awal
  function mulaiSoalBaru() {
    setTahap(0)
    setJumlahPercobaan(0)
    setPesan('')

    setPercakapan([
      {
        pengirim: 'asisten',
        isi: '🌱 Mari mulai pembelajaran baru!\n\nSaya akan membimbingmu melalui tiga tahap RMT. Yuk, kita mulai!'
      }
    ])
  }

  return (
    <div className="asisten-belajar">
      <div className="asisten-header">
        <h2>🤖 Asisten Belajar Statistika</h2>
        <p>
          Belajar statistika dengan tiga tahap
          Rigorous Mathematical Thinking (RMT).
        </p>
      </div>

      <div className="rmt-tahapan">
        <div className={tahap >= 1 ? 'rmt-aktif' : ''}>
          🌱 Tahap 1
          <small>Memahami Informasi</small>
        </div>

        <div className={tahap >= 2 ? 'rmt-aktif' : ''}>
          🧠 Tahap 2
          <small>Memahami Konsep</small>
        </div>

        <div className={tahap >= 3 ? 'rmt-aktif' : ''}>
          ✏️ Tahap 3
          <small>Menerapkan Konsep</small>
        </div>
      </div>

      <div className="percakapan">
        {percakapan.map((item, index) => (
          <div
            key={index}
            className={
              item.pengirim === 'siswa'
                ? 'pesan-siswa'
                : 'pesan-asisten'
            }
          >
            <strong>
              {item.pengirim === 'siswa'
                ? 'Kamu'
                : 'Asisten Belajar'}
            </strong>

            <p>{item.isi}</p>
          </div>
        ))}

        {sedangMengirim && (
          <div className="pesan-asisten">
            <strong>Asisten Belajar</strong>
            <p>Sedang memeriksa jawabanmu... ⏳</p>
          </div>
        )}
      </div>

      <form onSubmit={kirimPesan} className="form-chat">
        <input
          type="text"
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Tuliskan jawabanmu di sini..."
          disabled={sedangMengirim}
        />

        <button
          type="submit"
          disabled={sedangMengirim || !pesan.trim()}
        >
          {sedangMengirim ? 'Mengirim...' : 'Kirim'}
        </button>
      </form>

      <button
        type="button"
        className="tombol-soal-baru"
        onClick={mulaiSoalBaru}
        disabled={sedangMengirim}
      >
        🔄 Mulai Pembelajaran Baru
      </button>
    </div>
  )
}

export default AsistenBelajar
