require('dotenv').config();
const jwt = require('jsonwebtoken');

// Prefer the correctly-spelled `SECRET_KEY`. Keep fallback to `SECERET_KEY`
// for backwards compatibility with existing .env files.
const SECRET_KEY = process.env.SECRET_KEY || process.env.SECERET_KEY;

const generateToken = (userId) => {
    const token = jwt.sign({ userId }, SECRET_KEY, { expiresIn: '48h' });
    return token;
}

const getUserIdFromToken = (token) => {
    const decodedToken = jwt.verify(token, SECRET_KEY);
    return decodedToken.userId;
}

module.exports = { generateToken, getUserIdFromToken };