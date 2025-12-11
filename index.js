// index.js
const express = require('express');
const app = express();

app.use(express.json()); // để đọc JSON body

app.get('/', (req, res) => {
  res.send('Lab5_Ex1 is running');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});

// index.js
const express = require('express');
const path = require('path');
const sequelize = require('./orm');
const sqlUsers = require('./routes/sqlUsers');
const sqlProducts = require('./routes/sqlProducts');
const sqlCarts = require('./routes/sqlCarts');
const ormUsers = require('./routes/ormUsers');
const ormProducts = require('./routes/ormProducts');
const ormCarts = require('./routes/ormCarts');
const emailRoute = require('./emailRoute');
const imageRoute = require('./imageRoute');
const importRoute = require('./importRoute');

const app = express();
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, 'uploads')));

// Query thuần
app.use('/sql/users', sqlUsers);
app.use('/sql/products', sqlProducts);
app.use('/sql/carts', sqlCarts);

// ORM
app.use('/orm/users', ormUsers);
app.use('/orm/products', ormProducts);
app.use('/orm/carts', ormCarts);

// API khác
app.use('/api', emailRoute);
app.use('/api', imageRoute);
app.use('/api', importRoute);

// test sequelize
sequelize.sync()
  .then(() => console.log('Sequelize synced'))
  .catch(err => console.error('Sync error', err));

const PORT = 3000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
