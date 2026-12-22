import express from 'express'
import courseRoute from './routes/courseRoute.js'

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use('/course', courseRoute)

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan' })
})

// error dari MySQL yang penyebabnya data kiriman client
const dbErrors = {
  ER_DUP_ENTRY: [409, 'Slug kelas sudah dipakai'],
  ER_ROW_IS_REFERENCED_2: [409, 'Kelas sudah punya order atau peserta, tidak bisa dihapus'],
  ER_NO_REFERENCED_ROW_2: [400, 'category_id atau tutor_id tidak terdaftar'],
  ER_CHECK_CONSTRAINT_VIOLATED: [400, 'Harga tidak valid, discount_price harus di bawah price'],
  ER_BAD_NULL_ERROR: [400, 'Ada kolom wajib yang kosong'],
  ER_DATA_TOO_LONG: [400, 'Ada data yang terlalu panjang'],
  ER_WARN_DATA_OUT_OF_RANGE: [400, 'Ada angka di luar batas'],
  ER_TRUNCATED_WRONG_VALUE_FOR_FIELD: [400, 'Ada tipe data yang salah'],
  WARN_DATA_TRUNCATED: [400, 'Ada tipe data yang salah'],
}

app.use((err, req, res, next) => {
  if (dbErrors[err.code]) {
    const [status, message] = dbErrors[err.code]
    return res.status(status).json({ message })
  }
  if (err.status) return res.status(err.status).json({ message: err.message })

  console.error(err)
  res.status(500).json({ message: 'Terjadi kesalahan di server' })
})

app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`)
})
