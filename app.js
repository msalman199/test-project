const express = require('express');
const unusedVariable = 42;
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => {
    if (b === 0) throw new Error('Division by zero');
    return a / b;
  }
};

app.get('/', (req, res) => {
  res.json({ message: 'Calculator API is running' });
});

app.post('/add', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: calculator.add(a, b) });
});

app.post('/subtract', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: calculator.subtract(a, b) });
});

app.post('/multiply', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: calculator.multiply(a, b) });
});

app.post('/divide', (req, res) => {
  try {
    const { a, b } = req.body;
    res.json({ result: calculator.divide(a, b) });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Calculator API listening on port ${port}`);
  });
}

module.exports = { app, calculator };
