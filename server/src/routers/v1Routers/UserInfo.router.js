const express = require('express');
const { getAllUser, getSingleUserInfo, getUserForAdmin, createUserInfo, editUserInfo, deleteUser } = require('../../controller/UserInfo.controller');
const upload = require('../../utils/upload');
const UserInfoRouter = express.Router();

UserInfoRouter.get("/users", getAllUser);
UserInfoRouter.get("/single-user/:id", getSingleUserInfo);
UserInfoRouter.get("/for-admin/:id", getUserForAdmin);
UserInfoRouter.post("/create-user", upload.single("image"), createUserInfo);
UserInfoRouter.put("/edit-user/:id", upload.single("image"), editUserInfo);
UserInfoRouter.delete("/user-trash", deleteUser);

module.exports = UserInfoRouter;