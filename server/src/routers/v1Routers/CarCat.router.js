const express = require("express");
const { getCarCategories, getCarCategoryInfoAdmin, getCarCategory, editCarCategory, createCarCategory, deleteCarCategory } = require("../../controller/CarCat.controller");
const verifyToken = require("../../middleware/token");
const CarCatRouter = express.Router();

CarCatRouter.get("/categories",  getCarCategories);
CarCatRouter.get("/for-admin", verifyToken, getCarCategoryInfoAdmin);
CarCatRouter.get("/single/:id",  getCarCategory);
CarCatRouter.put("/:id", verifyToken, editCarCategory);
CarCatRouter.post("/create-cat", verifyToken, createCarCategory);
CarCatRouter.delete("/:id", verifyToken, deleteCarCategory);

module.exports = CarCatRouter;