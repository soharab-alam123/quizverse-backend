const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// GET quiz file
router.get('/', (req, res) => {
  const filePath = path.join(__dirname, '../api/fakeApi.json');
  res.sendFile(filePath, (err) => {
    if (err) {
      res.status(500).json({ message: 'Error reading file' });
    }
  });
});

// POST quiz file
router.post('/quiz-file', (req, res) => {
  const quizData = req.body;
  const filePath = path.join(__dirname, '../api/fakeApi.json');

  fs.writeFile(filePath, JSON.stringify(quizData, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to save file' });
    }
    res.status(201).json({ message: 'Quiz saved successfully' });
  });
});

module.exports = router;
