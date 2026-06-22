const Product = require('./Product');
const Category = require('./Category');

Category.hasMany(Product, { foreignKey: 'CategoryId' });
Product.belongsTo(Category, { foreignKey: 'CategoryId' });

module.exports = { Product, Category };