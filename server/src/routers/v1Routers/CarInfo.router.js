const express = require("express");
const { getSingleCarAdmin, createCarInfo, editCarInfo, deleteCarInfo, getSingleCar, getCars, getBrands} = require("../../controller/CarInfo.controller");
const upload = require("../../utils/upload");
const verifyToken = require("../../middleware/token");
const CarInfoRouter = express.Router();


CarInfoRouter.get("/cars", getCars);
// CarInfoRouter.get("/brands", verifyToken, getBrands);
CarInfoRouter.get("/single-car/:id", getSingleCar);
CarInfoRouter.get("/car-for-admin/:id", verifyToken, getSingleCarAdmin);
CarInfoRouter.post("/create-car", verifyToken, upload.single("image"), createCarInfo);
CarInfoRouter.put("/edit-carInfo/:id", verifyToken, upload.single("image"), editCarInfo);
CarInfoRouter.delete("/carInfo-del/:id", verifyToken, deleteCarInfo);

module.exports = CarInfoRouter;