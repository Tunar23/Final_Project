const jwt = require('jsonwebtoken');
const config = require('../config');

const verifyToken = (req, res, next) => {
    try {
        const  { accessToken } = req.cookies;
        if(!accessToken) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const decoded = jwt.verify(accessToken, `${config.secret}`);
        req.user = decoded;
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
}

module.exports = verifyToken;