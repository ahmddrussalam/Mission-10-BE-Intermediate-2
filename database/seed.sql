-- Data awal, jalankan sekali setelah schema.sql
USE edu_course;

INSERT INTO categories (id, name, slug) VALUES
  (1, 'Pemasaran', 'pemasaran'),
  (2, 'Desain', 'desain'),
  (3, 'Pengembangan Diri', 'pengembangan-diri'),
  (4, 'Bisnis', 'bisnis');

INSERT INTO tutors (id, full_name, job_title, company_name) VALUES
  (1, 'Jenna Ortega', 'Senior Accountant', 'Gojek'),
  (2, 'Raka Pratama', 'Product Designer', 'Tokopedia');

INSERT INTO courses
  (category_id, tutor_id, title, slug, short_description, price, discount_price, duration_minutes, is_published)
VALUES
  (4, 1, 'Big 4 Auditor Financial Analyst', 'big-4-auditor-financial-analyst', 'Belajar analisis laporan keuangan dari dasar', 500000, 300000, 180, TRUE),
  (2, 2, 'Dasar UI Design dengan Figma', 'dasar-ui-design-dengan-figma', 'Bikin desain aplikasi pertama kamu di Figma', 300000, NULL, 300, TRUE),
  (1, 1, 'Digital Marketing untuk Pemula', 'digital-marketing-untuk-pemula', 'Kenalan sama iklan, konten, dan cara baca datanya', 250000, 100000, 240, TRUE);
