const express = require("express");
const { getCarCategories, getCarCategoryInfoAdmin, getCarCategory, editCarCategory, createCarCategory, deleteCarCategory } = require("../../controller/CarCat.controller");
const CarCatRouter = express.Router();

CarCatRouter.get("/categories", getCarCategories);
CarCatRouter.get("/for-admin", getCarCategoryInfoAdmin);
CarCatRouter.get("/single/:id", getCarCategory);
CarCatRouter.put("/:id", editCarCategory);
CarCatRouter.post("/create-cat", createCarCategory);
CarCatRouter.delete("/:id", deleteCarCategory);

module.exports = CarCatRouter;