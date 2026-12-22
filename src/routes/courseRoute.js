import { Router } from 'express'
import {
  addCourse,
  deleteCourse,
  getAllCourses,
  getCourseById,
  getCoursesByCategory,
  updateCourse,
} from '../services/courseService.js'

const router = Router()
const requiredFields = ['category_id', 'tutor_id', 'title', 'short_description', 'price']

router.param('id', (req, res, next, id) => {
  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({ message: 'Id harus berupa angka' })
  }
  next()
})

router.get('/', async (req, res) => {
  const { category_id } = req.query
  const courses = category_id ? await getCoursesByCategory(category_id) : await getAllCourses()
  res.json({ message: 'Berhasil mengambil data kelas', data: courses })
})

router.get('/:id', async (req, res) => {
  const course = await getCourseById(req.params.id)
  if (!course) return res.status(404).json({ message: 'Kelas tidak ditemukan' })
  res.json({ message: 'Berhasil mengambil data kelas', data: course })
})

router.post('/', async (req, res) => {
  const body = req.body ?? {}
  const missing = requiredFields.filter((field) => body[field] == null || body[field] === '')
  if (missing.length > 0) {
    return res.status(400).json({ message: `Wajib diisi: ${missing.join(', ')}` })
  }

  const course = await addCourse(body)
  res.status(201).json({ message: 'Kelas berhasil ditambahkan', data: course })
})

router.patch('/:id', async (req, res) => {
  const course = await updateCourse(req.params.id, req.body ?? {})
  if (!course) return res.status(404).json({ message: 'Kelas tidak ditemukan' })
  res.json({ message: 'Kelas berhasil diubah', data: course })
})

router.delete('/:id', async (req, res) => {
  const deleted = await deleteCourse(req.params.id)
  if (!deleted) return res.status(404).json({ message: 'Kelas tidak ditemukan' })
  res.json({ message: 'Kelas berhasil dihapus' })
})

export default router
