const { default: mongoose } = require('mongoose');
const UserInfoSchema = require("../schema/UserInfo.schema");
const UserInfoModel = mongoose.model("UserInfo", UserInfoSchema, "User_Info");

module.exports = UserInfoModel;