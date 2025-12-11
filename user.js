// models/user.js
const { DataTypes } = require('sequelize');
const sequelize = require('../orm');

const User = sequelize.define('User', {
  UserId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  FullName: { type: DataTypes.STRING(100), allowNull: false },
  Address: DataTypes.STRING(255),
  RegistrationDate: DataTypes.DATEONLY,
}, {
  tableName: 'Users',
  timestamps: false,
});

module.exports = User;
