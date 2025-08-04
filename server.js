const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Basic login check (dummy for now)
const loginUser = { username: "husnain", password: "0116" };

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === loginUser.username && password === loginUser.password) {
    res.status(200).json({ success: true, message: 'Login successful' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Get current signal
app.get('/api/signal', (req, res) => {
  const data = fs.readFileSync('signalData.json');
  res.json(JSON.parse(data));
});

// Update signal manually
app.post('/api/signal', (req, res) => {
  const signal = req.body;
  fs.writeFileSync('signalData.json', JSON.stringify(signal));
  res.json({ success: true, message: 'Signal updated successfully' });
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));