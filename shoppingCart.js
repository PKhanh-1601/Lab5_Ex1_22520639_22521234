// models/shoppingCart.js
const { DataTypes } = require('sequelize');
const sequelize = require('../orm');
const User = require('./user');
const Product = require('./product');

const ShoppingCart = sequelize.define('ShoppingCart', {
  CartId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  UserId: { type: DataTypes.INTEGER, allowNull: false },
  ProductId: { type: DataTypes.INTEGER, allowNull: false },
  Quantity: { type: DataTypes.INTEGER, allowNull: false },
  CreatedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, {
  tableName: 'ShoppingCarts',
  timestamps: false,
});

User.hasMany(ShoppingCart, { foreignKey: 'UserId' });
Product.hasMany(ShoppingCart, { foreignKey: 'ProductId' });
ShoppingCart.belongsTo(User, { foreignKey: 'UserId' });
ShoppingCart.belongsTo(Product, { foreignKey: 'ProductId' });

module.exports = ShoppingCart;
