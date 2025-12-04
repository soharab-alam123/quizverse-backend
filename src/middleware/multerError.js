const multer = require('multer');

const errorHandler = (err, req, res, next) => {
  // Handle Multer-specific errors
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: err.message });
  }

  // Handle custom file type error
  if (err.message === 'Invalid file type. Only Excel files are allowed.') {
    return res.status(400).json({ error: err.message });
  }

  // Handle other general errors
  return res.status(500).json({
    error: 'Something went wrong',
    details: err.message,
  });
};

module.exports = errorHandler;
