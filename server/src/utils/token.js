const config = require("../config");
const jwt = require('jsonwebtoken');

const generateAccessToken = (data)  => {
    return jwt.sign(data, config.secret, {expiresIn: '1h'})
}

const generateRefreshToken = (data)  => {
    return jwt.sign(data, config.refresh_secret, {expiresIn: '30d'})
}

module.exports = {
    generateAccessToken,
    generateRefreshToken
}