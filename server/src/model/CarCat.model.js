const { default: mongoose } = require('mongoose');
const CarCategorySchema = require("../schema/CarCat.schema");
const CarCategoryModel = mongoose.model("CarCategory", CarCategorySchema, "Car_Category");

module.exports = CarCategoryModel;