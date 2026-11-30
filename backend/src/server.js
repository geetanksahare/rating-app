require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'API is running' }));

app.use('/auth', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));
app.use('/stores', require('./routes/stores'));
app.use('/owner', require('./routes/owner'));

app.use(errorHandler);

app.listen(process.env.PORT, () =>
  console.log(`API running on http://localhost:${process.env.PORT}`)
);