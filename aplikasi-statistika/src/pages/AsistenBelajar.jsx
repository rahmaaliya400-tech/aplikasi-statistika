
import { useState } from 'react'

function AsistenBelajar() {
  const [pesan, setPesan] = useState('')
  const [tahap, setTahap] = useState(0)
  const [jumlahPercobaan, setJumlahPercobaan] = useState(0)
  const [sedangMengirim, setSedangMengirim] = useState(false)

  const [mode, setMode] = useState('rmt')

  const [percakapan, setPercakapan] = useState([
    {
      pengirim: 'asisten',
      isi: 'Halo! Selamat datang di Asisten Belajar Statistika Asyik! 🌟\n\nPilih pembelajaran RMT untuk belajar melalui tiga tahap, atau Tanya AI untuk bertanya bebas tentang statistika.'
    }
  ])

  async function kirimPesan(e) {
    e.preventDefault()

    if (!pesan.trim() || sedangMengirim) return

    const jawaban = pesan.trim()

    setPercakapan((sebelumnya) => [
      ...sebelumnya,
      { pengirim: 'siswa', isi: jawaban }
    ])

    setPesan('')
    setSedangMengirim(true)

    try {
      let balasan = ''

      if (mode === 'rmt') {
        // Pembelajaran RMT selalu menggunakan backend terstruktur.
        const percobaanBerikutnya = jumlahPercobaan + 1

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

        balasan = data.balasan
        setTahap(data.tahapBerikutnya)

        setJumlahPercobaan(
          data.lanjutTahap ? 0 : percobaanBerikutnya
        )
      } else {
        const messages = percakapan
          .slice(-12)
          .map((item) => ({
            role: item.pengirim === 'siswa' ? 'user' : 'assistant',
            content: item.isi
          }))
          .concat({ role: 'user', content: jawaban })

        const response = await fetch('/api/ai-chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ messages })
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Gagal menghubungi layanan AI.')
        }

        balasan = data.balasan
      }

      setPercakapan((sebelumnya) => [
        ...sebelumnya,
        { pengirim: 'asisten', isi: balasan }
      ])
    } catch (error) {
      console.error('Kesalahan chatbot:', error)

      const pesanError = error instanceof Error
        ? error.message
        : 'Periksa koneksi dan coba kembali.'

      setPercakapan((sebelumnya) => [
        ...sebelumnya,
        {
          pengirim: 'asisten',
          isi: `Maaf, ${pesanError}`
        }
      ])
    } finally {
      setSedangMengirim(false)
    }
  }

  function gantiMode(modeBaru) {
    setMode(modeBaru)
    setPesan('')

    const pembuka = modeBaru === 'rmt'
      ? '🌱 Kamu berada di Pembelajaran RMT. Mari belajar melalui tiga tahap secara bertahap!'
      : '🤖 Kamu berada di Tanya AI. Silakan tanyakan hal-hal seputar statistika!'

    setPercakapan((sebelumnya) => [
      ...sebelumnya,
      { pengirim: 'asisten', isi: pembuka }
    ])
  }

  function mulaiSoalBaru() {
    setTahap(0)
    setJumlahPercobaan(0)
    setPesan('')
    setMode('rmt')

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

      <div className="pilihan-mode">
        <button
          type="button"
          onClick={() => gantiMode('rmt')}
          disabled={sedangMengirim}
          className={mode === 'rmt' ? 'mode-aktif' : ''}
        >
          🌱 Pembelajaran RMT
        </button>

        <button
          type="button"
          onClick={() => gantiMode('ai')}
          disabled={sedangMengirim}
          className={mode === 'ai' ? 'mode-aktif' : ''}
        >
          🤖 Tanya AI Bebas
        </button>
      </div>

      {mode === 'ai' && (
        <div className="status-ai">
          <p>
            Tanya AI menggunakan layanan online. Jangan kirim nama, kode siswa,
            atau informasi pribadi.
          </p>
        </div>
      )}

      {mode === 'rmt' && (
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
      )}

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
            <p>Sedang menyiapkan jawaban... ⏳</p>
          </div>
        )}
      </div>

      <form onSubmit={kirimPesan} className="form-chat">
        <input
          type="text"
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder={
            mode === 'rmt'
              ? 'Tuliskan jawaban tahap RMT...'
              : 'Tanyakan sesuatu tentang statistika...'
          }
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
