const path = require('path');
const fs = require('fs');
const { Sequelize } = require('sequelize');

const storage = process.env.DB_STORAGE || 'data/db.sqlite';
const storagePath = path.isAbsolute(storage) ? storage : path.join(__dirname, '..', '..', storage);

if (storagePath !== ':memory:') {
  fs.mkdirSync(path.dirname(storagePath), { recursive: true });
}

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: storagePath,
  logging: false
});

module.exports = sequelize;
