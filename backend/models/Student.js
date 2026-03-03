const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Student = sequelize.define('Student', {
  studentId: { type: DataTypes.STRING(20),  allowNull: false, unique: true },
  name:      { type: DataTypes.STRING(100), allowNull: false },
  age:       { type: DataTypes.INTEGER },
  email:     { type: DataTypes.STRING(150), allowNull: false, unique: true },
  course:    { type: DataTypes.ENUM('CS','IT','BM','ENG','MATH'), allowNull: false },
  year:      { type: DataTypes.ENUM('1','2','3','4'), allowNull: false },
  status:    { type: DataTypes.ENUM('Active','Inactive'), defaultValue: 'Active' },
  phone:     { type: DataTypes.STRING(20) },
  address:   { type: DataTypes.TEXT },
});

module.exports = Student;