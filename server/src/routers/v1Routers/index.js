const express = require("express");
const CarCatRouter = require("./CarCat.router");
const CarInfoRouter = require("./carInfo.router");
const UserCatRouter = require("./UserCat.router");
const UserInfoRouter = require("./UserInfo.router");
const authRouter = require("./auth.router");
const v1Router = express.Router();

v1Router.use("/auth", authRouter);
v1Router.use("/CarCat", CarCatRouter);
v1Router.use("/CarInfo", CarInfoRouter);
v1Router.use("/UserCat", UserCatRouter);
v1Router.use("/UserInfo", UserInfoRouter);

module.exports = v1Router;