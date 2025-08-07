const { default: mongoose } = require('mongoose');
const UserCatSchema = require('../schema/UserCat.schema');
const UserCatModel = mongoose.model("UserCategory", UserCatSchema, "User_Category");

module.exports = UserCatModel;