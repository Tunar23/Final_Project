const { default: mongoose } = require('mongoose');
const CarInfoSchema = require("../schema/CarInfo.schema");
const CarInfoModel = mongoose.model("CarInfo", CarInfoSchema, "Car_Info");

module.exports = CarInfoModel;