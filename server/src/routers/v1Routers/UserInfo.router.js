const express = require('express');
const { getAllUser, getSingleUserInfo, getUserForAdmin, createUserInfo, editUserInfo, deleteUser } = require('../../controller/UserInfo.controller');
const upload = require('../../utils/upload');
const verifyToken = require('../../middleware/token');
const UserInfoRouter = express.Router();

UserInfoRouter.get("/users",  getAllUser);
UserInfoRouter.get("/single-user/:id",  getSingleUserInfo);
UserInfoRouter.get("/for-admin/:id", verifyToken, getUserForAdmin);
UserInfoRouter.post("/create-user", verifyToken, upload.single("image"), createUserInfo);
UserInfoRouter.put("/edit-user/:id", verifyToken, upload.single("image"), editUserInfo);
UserInfoRouter.delete("/user-trash", verifyToken, deleteUser);

module.exports = UserInfoRouter;