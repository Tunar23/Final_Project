const { mongo } = require('mongoose');

require('dotenv').config();

const config = {
    port: process.env.PORT,
    node_env: process.env.NODE_ENV,
    secret: process.env.SECRET_KEY,         // ⬅️ dəyişdi
    refresh_secret: process.env.REFRESH_SECRET_KEY, // ⬅️ dəyişdi
    mongoURL: process.env.MONGO_URL,
    password: process.env.Mongo_PASSWORD,
};


module.exports = config;