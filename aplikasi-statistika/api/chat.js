
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Metode tidak diizinkan'
    })
  }

  return res.status(503).json({
    message: 'Layanan AI belum dikonfigurasi. Silakan hubungi pengelola aplikasi.'
  })
}
