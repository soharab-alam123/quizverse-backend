const express = require('express');
const Joi = require('joi');
const cookieParser = require('cookie-parser');
const app = express();
const errorHandler = require('./src/middleware/multerError');
require('dotenv').config();
const PORT = process.env.PORT || 5000;
const cors = require('cors');

app.use(cookieParser());
app.use(cors("*"));

// db connection
const connectDB = require('./src/db/connection');
connectDB();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(errorHandler);

// Routes
app.use("/api/v1/auth", require('./src/routes/authRoutes'));
app.use("/api/v1/assessment", require('./src/routes/assessmentRoutes'));
app.use('/api/v1/questions', require('./src/routes/questionRoutes'));
app.use('/api/v1/result', require('./src/routes/resultRoutes'));
app.use('/api/v1/students', require('./src/routes/studentsRoutes'));
app.use('/api/v1/student/assessment', require('./src/routes/studentAssessmentRoutes'));
app.use('/api/v1/analytics', require('./src/routes/anylaticsRoutes'));
// app.use('/api/v1/import-export', require('./src/routes/importExportRoutes'));


// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
