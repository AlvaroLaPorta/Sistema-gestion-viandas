const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const routes = require('./routes');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.json({ ok: true, service: 'tp-integrador-backend' });
});

app.use('/api', routes);
app.use(errorHandler);

module.exports = app;