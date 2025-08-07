const express = require('express');
const verifyToken = require('../../middleware/token');
const { current_user, login } = require('../../controller/auth.controller');
const authRouter = express.Router();


authRouter.get("/current_user", verifyToken, current_user);
authRouter.post("/login", login);

module.exports = authRouter;