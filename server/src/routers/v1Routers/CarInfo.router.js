const express = require("express");
const { getAllCarInfo, getSingleCar, getSingleCarAdmin, createCarInfo, editCarInfo, deleteCarInfo } = require("../../controller/CarInfo.controller");
const upload = require("../../utils/upload");
const CarInfoRouter = express.Router();


CarInfoRouter.get("/cars", getAllCarInfo);
CarInfoRouter.get("/single-car/:id", getSingleCar);
CarInfoRouter.get("/car-for-admin/:id", getSingleCarAdmin);
CarInfoRouter.post("/create-car", upload.single("image"), createCarInfo);
CarInfoRouter.put("/edit-carInfo/:id", upload.single("image"), editCarInfo);
CarInfoRouter.delete("/carInfo-del/:id", deleteCarInfo);

module.exports = CarInfoRouter;