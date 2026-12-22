import pool from '../config/database.js'

// kolom yang boleh diisi dari payload
const columns = [
  'category_id',
  'tutor_id',
  'title',
  'slug',
  'short_description',
  'description',
  'thumbnail_url',
  'price',
  'discount_price',
  'language',
  'level',
  'duration_minutes',
  'is_published',
]

const pickColumns = (data) => columns.filter((column) => data[column] !== undefined)

const makeSlug = (title) =>
  String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const getAllCourses = async () => {
  const [rows] = await pool.query('SELECT * FROM courses')
  return rows
}

export const getCoursesByCategory = async (categoryId) => {
  const [rows] = await pool.execute('SELECT * FROM courses WHERE category_id = ?', [categoryId])
  return rows
}

export const getCourseById = async (id) => {
  const [rows] = await pool.execute('SELECT * FROM courses WHERE id = ?', [id])
  return rows[0]
}

export const addCourse = async (data) => {
  const course = { ...data, slug: data.slug || makeSlug(data.title) }
  const fields = pickColumns(course)
  const marks = fields.map(() => '?').join(', ')

  const [result] = await pool.execute(
    `INSERT INTO courses (${fields.join(', ')}) VALUES (${marks})`,
    fields.map((field) => course[field]),
  )
  return getCourseById(result.insertId)
}

export const updateCourse = async (id, data) => {
  const fields = pickColumns(data)
  if (fields.length === 0) {
    const error = new Error('Tidak ada data yang diubah')
    error.status = 400
    throw error
  }

  const changes = fields.map((field) => `${field} = ?`).join(', ')
  await pool.execute(`UPDATE courses SET ${changes} WHERE id = ?`, [
    ...fields.map((field) => data[field]),
    id,
  ])
  return getCourseById(id)
}

export const deleteCourse = async (id) => {
  const [result] = await pool.execute('DELETE FROM courses WHERE id = ?', [id])
  return result.affectedRows > 0
}
