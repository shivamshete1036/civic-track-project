// backend/server.js
require('dotenv').config(); // Load .env variables at the very top
const express = require('express');
const app = express();
const port = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('Civic Track Backend API is running!');
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});