const  jwt = require("jsonwebtoken");
const dotenv = require('dotenv');
dotenv.config();

// Generate token
const generateToken = (userId, role="student") => {
    var token = jwt.sign({ userId, role }, process.env.JWT_SECRET_KEY, { expiresIn: process.env.JWT_EXPIRY });
    return token;
}

// Verify token
const verifyToken = (token) => {
    var decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    return decoded;
}

module.exports = { generateToken, verifyToken };