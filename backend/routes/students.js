const router      = require('express').Router();
const { Op }      = require('sequelize');
const Student     = require('../models/Student');
const auth        = require('../middleware/auth');
const multer      = require('multer');
const fs          = require('fs');
const path        = require('path');
const csv         = require('csv-parser');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

// GET all students
router.get('/', auth, async (req, res) => {
  try {
    const { search, course, status, year, sortBy, sortOrder } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { name:      { [Op.like]: `%${search}%` } },
        { studentId: { [Op.like]: `%${search}%` } },
        { email:     { [Op.like]: `%${search}%` } },
      ];
    }
    if (course) where.course = course;
    if (status) where.status = status;
    if (year) where.year = year;

    // Validate and set sort options
    const validSortFields = ['name', 'studentId', 'email', 'course', 'year', 'status', 'age', 'createdAt'];
    const field = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const order = sortOrder === 'ASC' ? 'ASC' : 'DESC';

    const students = await Student.findAll({
      where,
      order: [[field, order]],
    });
    res.json(students);
  } catch {
    res.status(500).json({ error: 'Server error.' });
  }
});

// GET stats
router.get('/stats/summary', auth, async (req, res) => {
  try {
    const total    = await Student.count();
    const active   = await Student.count({ where: { status: 'Active' } });
    const inactive = await Student.count({ where: { status: 'Inactive' } });
    const courses  = await Student.count({ distinct: true, col: 'course' });
    res.json({ total, active, inactive, courses });
  } catch {
    res.status(500).json({ error: 'Server error.' });
  }
});

// GET single student
router.get('/:id', auth, async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student)
      return res.status(404).json({ error: 'Student not found.' });
    res.json(student);
  } catch {
    res.status(500).json({ error: 'Server error.' });
  }
});

// POST create student
router.post('/', auth, async (req, res) => {
  try {
    const { studentId, name, age, email, course, year, status, phone, address } = req.body;

    if (!studentId || !name || !email || !course || !year)
      return res.status(400).json({ error: 'Required: studentId, name, email, course, year.' });

    const dupId = await Student.findOne({ where: { studentId } });
    if (dupId)
      return res.status(409).json({ error: 'Student ID already exists.' });

    const dupEmail = await Student.findOne({ where: { email } });
    if (dupEmail)
      return res.status(409).json({ error: 'Email already registered.' });

    const student = await Student.create({
      studentId, name, age, email, course,
      year, status: status || 'Active', phone, address
    });
    res.status(201).json({ message: 'Student added successfully!', student });
  } catch {
    res.status(500).json({ error: 'Server error.' });
  }
});

// PUT update student
router.put('/:id', auth, async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student)
      return res.status(404).json({ error: 'Student not found.' });

    const { studentId, name, age, email, course, year, status, phone, address } = req.body;

    if (studentId && studentId !== student.studentId) {
      const dup = await Student.findOne({ where: { studentId } });
      if (dup) return res.status(409).json({ error: 'Student ID already exists.' });
    }

    if (email && email !== student.email) {
      const dup = await Student.findOne({ where: { email } });
      if (dup) return res.status(409).json({ error: 'Email already registered.' });
    }

    await student.update({ studentId, name, age, email, course, year, status, phone, address });
    res.json({ message: 'Student updated successfully!', student });
  } catch {
    res.status(500).json({ error: 'Server error.' });
  }
});

// DELETE student
router.delete('/:id', auth, async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student)
      return res.status(404).json({ error: 'Student not found.' });
    await student.destroy();
    res.json({ message: 'Student deleted successfully!' });
  } catch {
    res.status(500).json({ error: 'Server error.' });
  }
});

// POST import CSV
router.post('/import/csv', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });

    const results = [];
    const errors = [];
    let added = 0, skipped = 0;

    const { Readable } = require('stream');
    const readable = Readable.from([req.file.buffer]);

    readable
      .pipe(csv())
      .on('data', (row) => {
        results.push(row);
      })
      .on('end', async () => {
        try {
          for (const row of results) {
            const { studentId, name, age, email, course, year, status, phone, address } = row;

            if (!studentId || !name || !email || !course || !year) {
              errors.push(`Row skipped: Missing required fields (studentId, name, email, course, year).`);
              skipped++;
              continue;
            }

            const dupId = await Student.findOne({ where: { studentId } });
            if (dupId) {
              errors.push(`${studentId} already exists.`);
              skipped++;
              continue;
            }

            const dupEmail = await Student.findOne({ where: { email } });
            if (dupEmail) {
              errors.push(`Email ${email} already registered.`);
              skipped++;
              continue;
            }

            await Student.create({
              studentId, name, age: age || null, email, course,
              year, status: status || 'Active', phone, address
            });
            added++;
          }

          res.json({
            message: `Import completed: ${added} added, ${skipped} skipped.`,
            added,
            skipped,
            errors: errors.length > 0 ? errors : null
          });
        } catch (err) {
          res.status(500).json({ error: 'Error processing CSV: ' + err.message });
        }
      })
      .on('error', (err) => {
        res.status(400).json({ error: 'Invalid CSV format: ' + err.message });
      });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

module.exports = router;