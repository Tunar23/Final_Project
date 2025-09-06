const express = require('express');
const verifyToken = require('../../middleware/token');
const { register, loginUser } = require('../../controller/auth.controller');
const authRouter = express.Router();


authRouter.post("/login", loginUser);
authRouter.post("/register", register);

module.exports = authRouter;