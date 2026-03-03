const express = require('express');
const cors    = require('cors');
const bcrypt  = require('bcryptjs');
require('dotenv').config();

const sequelize = require('./config/database');
const Admin     = require('./models/Admin');
const Student   = require('./models/Student');
const app       = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

app.use('/api/auth',     require('./routes/auth'));
app.use('/api/students', require('./routes/students'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running!' });
});

const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }).then(async () => {
  console.log('✅ Database connected and synced!');

  const adminExists = await Admin.findOne();
  if (!adminExists) {
    const hashed = await bcrypt.hash('admin123', 10);
    await Admin.create({
      username: 'admin',
      password: hashed,
      email: 'admin@school.com'
    });
    console.log('✅ Default admin created: admin / admin123');
  }

  const studentCount = await Student.count();
  if (studentCount === 0) {
    await Student.bulkCreate([
      { studentId: 'STU001', name: 'Amal Perera',      age: 21, email: 'amal@edu.lk',   course: 'CS',   year: '2', status: 'Active'   },
      { studentId: 'STU002', name: 'Nimal Silva',      age: 22, email: 'nimal@edu.lk',  course: 'IT',   year: '3', status: 'Active'   },
      { studentId: 'STU003', name: 'Kavya Jayasinghe', age: 20, email: 'kavya@edu.lk',  course: 'BM',   year: '1', status: 'Active'   },
      { studentId: 'STU004', name: 'Dinesh Fernando',  age: 23, email: 'dinesh@edu.lk', course: 'ENG',  year: '4', status: 'Inactive' },
      { studentId: 'STU005', name: 'Sahan Wijeratne',  age: 21, email: 'sahan@edu.lk',  course: 'MATH', year: '2', status: 'Active'   },
    ]);
    console.log('✅ Sample students created!');
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('❌ Database error:', err);
});