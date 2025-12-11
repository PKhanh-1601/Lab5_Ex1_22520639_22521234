// models/product.js
const { DataTypes } = require('sequelize');
const sequelize = require('../orm');

const Product = sequelize.define('Product', {
  ProductId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  ProductName: { type: DataTypes.STRING(100), allowNull: false },
  Price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  ManufacturingDate: DataTypes.DATEONLY,
}, {
  tableName: 'Products',
  timestamps: false,
});

module.exports = Product;
