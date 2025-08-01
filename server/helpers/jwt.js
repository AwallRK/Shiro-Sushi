const jwt = require('jsonwebtoken');
const secretKey = process.env.secretKey

function generateToken(payload) {
    return jwt.sign(payload, secretKey)
}

function convertToken(token){
    return jwt.verify(token, secretKey)
}
module.exports = {generateToken, convertToken}
