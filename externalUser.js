// models/externalUser.js
const { DataTypes } = require('sequelize');
const sequelize = require('../orm');

const ExternalUser = sequelize.define('ExternalUser', {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  name: DataTypes.STRING,
  username: DataTypes.STRING,
  email: DataTypes.STRING,
  phone: DataTypes.STRING,
  website: DataTypes.STRING,
}, {
  tableName: 'ExternalUsers',
  timestamps: false,
});

module.exports = ExternalUser;
