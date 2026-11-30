
import process from 'node:process'

const API_URL =
  process.env.AI_API_URL ||
  'https://openrouter.ai/api/v1/chat/completions'

const MODEL =
  process.env.AI_MODEL || 'nvidia/nemotron-3.5-lightning:free'

const MAX_MESSAGES = 20
const MAX_MESSAGE_LENGTH = 3000
const MAX_TOTAL_LENGTH = 12000

const SYSTEM_INSTRUCTION = `
Kamu adalah Asisten Belajar Statistika untuk siswa SMP kelas VII.

Aturan:
- Fokus pada statistika SMP, khususnya diagram garis dan diagram lingkaran.
- Gunakan bahasa Indonesia sederhana, ramah, dan penjelasan singkat bertahap.
- Pastikan jawaban benar secara matematika. Jika tidak yakin, katakan perlu memeriksa kembali.
- Jangan langsung memberikan seluruh jawaban latihan; berikan satu petunjuk atau pertanyaan pada satu waktu.
- Persentase = (frekuensi / jumlah seluruh data) x 100%.
- Sudut pusat = (frekuensi / jumlah seluruh data) x 360 derajat. Bedakan dengan jelas persentase dan sudut.
- Jangan menyamakan diagram garis statistika dengan grafik gerak atau posisi dalam fisika.
`

function pesanValid(messages) {
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > MAX_MESSAGES
  ) {
    return false
  }

  let totalLength = 0

  for (const message of messages) {
    if (
      !message ||
      !['user', 'assistant'].includes(message.role) ||
      typeof message.content !== 'string' ||
      !message.content.trim() ||
      message.content.length > MAX_MESSAGE_LENGTH
    ) {
      return false
    }

    totalLength += message.content.length
  }

  return totalLength <= MAX_TOTAL_LENGTH
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Metode tidak diizinkan.'
    })
  }

  const { messages } = req.body || {}

  if (!pesanValid(messages)) {
    return res.status(400).json({
      error: 'Data percakapan tidak valid.'
    })
  }

  const apiKey = process.env.AI_API_KEY

  if (!apiKey) {
    console.error('AI_API_KEY belum tersedia.')

    return res.status(503).json({
      error: 'Layanan AI belum dikonfigurasi.'
    })
  }

  let upstream

  try {
    upstream = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'Statistika Asyik'
      },
      
body: JSON.stringify({
  model: MODEL,
  messages: [
    { role: 'system', content: SYSTEM_INSTRUCTION },
    ...messages
  ],
  reasoning: {
    enabled: false
  },
  temperature: 0.2,
  max_tokens: 1500
})

    })
  } catch (error) {
    console.error('Gagal menghubungi OpenRouter:', error.message)

    return res.status(502).json({
      error: 'Layanan AI tidak dapat dihubungi.'
    })
  }

  let data

  try {
    data = await upstream.json()
  } catch (error) {
    console.error('Respons OpenRouter bukan JSON:', error.message)

    return res.status(502).json({
      error: 'Respons layanan AI tidak dapat dibaca.'
    })
  }

  if (!upstream.ok) {
    console.error('OpenRouter HTTP status:', upstream.status)
    console.error(
      'Detail error OpenRouter:',
      data?.error?.message || data?.error || data
    )

    return res.status(502).json({
      error: 'OpenRouter gagal memproses pesan. Periksa terminal.'
    })
  }

  const pilihan = data?.choices?.[0]
  const isi = pilihan?.message?.content

  let balasan = ''

  if (typeof isi === 'string') {
    balasan = isi
  } else if (Array.isArray(isi)) {
    balasan = isi
      .filter((bagian) => bagian?.type === 'text')
      .map((bagian) => bagian.text || '')
      .join('\n')
  }

  if (!balasan.trim()) {
    console.error('OpenRouter tidak memberikan teks jawaban.')
    console.error('Model:', data?.model || MODEL)
    console.error('Finish reason:', pilihan?.finish_reason)
    console.error('Pilihan respons:', JSON.stringify(pilihan || data))

    return res.status(502).json({
      error: 'AI belum menghasilkan teks jawaban. Periksa terminal.'
    })
  }

  return res.status(200).json({
    balasan: balasan.trim()
  })
}
