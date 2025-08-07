const express =  require('express');
const { getAllUserCat, getSingleUserCat, getUserCatForAdmin, createUserCat, editUserCat, deleteUserCat } = require('../../controller/UserCat.controller');
const UserCatRouter = express.Router();

UserCatRouter.get("/user-categories", getAllUserCat);
UserCatRouter.get("/single-userCat/:id", getSingleUserCat);
UserCatRouter.get("/for-admin/:id", getUserCatForAdmin);
UserCatRouter.post("/create-userCat", createUserCat);
UserCatRouter.put("/edit-userCat", editUserCat);
UserCatRouter.delete("/userCat-del", deleteUserCat);

module.exports = UserCatRouter;