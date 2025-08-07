const CarCategoryModel = require("../model/CarCat.model");
const CarInfoModel = require("../model/CarInfo.model");

// Create Car Info ...

const createCarInfo = async (req, res) => {
  const { categoryId, brand, model, about, specs: specsRaw, dailyPrice } = req.body;
  const image = req.file;

  try {
    let specs = specsRaw;

    if (typeof specsRaw === 'string') {
      specs = JSON.parse(specsRaw);
    }

    const car = {
      categoryId,
      brand,
      model,
      about,
      specs,
      dailyPrice,
      image: image.path,
    };

    const CarCreated = await CarInfoModel.create(car);
     await CarCategoryModel.findByIdAndUpdate(
      categoryId,
      { $push: { children: CarCreated._id } },
      { new: true, useFindAndModify: false }
    );
    
    res.status(201).json({ message: "Car Info Created Successfully", CarCreated });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to create car info", error: error.message });
  }
};


// Edit Car Info ...

const editCarInfo = async (req, res) => {
  const { id } = req.params;
  const { categoryId, brand, model, about, specs, dailyPrice } = req.body;
  const image = req.file;
  try {
    const car = await CarInfoModel.findById(id);
    if (!car || car.isDelete) {
      return res.status(404).json({ message: "Car Info Not Found" });
    }
    car.categoryId = categoryId || car.categoryId;
    car.brand = brand || car.brand;
    car.model = model || car.model;
    car.about = about || car.about;
    car.specs = specs || car.specs;
    car.dailyPrice = dailyPrice || car.dailyPrice;
    car.image = image ? image.filename : car.image;

    const CarUpdated = await product.save();
    res
      .status(200)
      .json({ message: "Car Info Updated Successfully", CarUpdated });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to edit car info" });
  }
};

// Delete Car Info ...

const deleteCarInfo = async (req, res) => {
  const { id } = req.params;
  try {
    const car = await CarInfoModel.findById(id);
    if (!car || car.isDelete) {
      return res.status(404).json({ message: "Car Info Not Found" });
    }
    const list = new Set();

    //Rekursiv Funksiya
    async function treeFunction(id) {
      list.add(id.toString());
      if (car?.children?.length) {
        for (const chilId of car.children) {
          await treeFunction(chilId);
        }
      }
    }
    await treeFunction(id);

    const carIds = Array.from(list);

    // Delete car info...
    await CarInfoModel.deleteMany({ categoryId: { $in: carIds } });

    res.status(200).json({
      message: "Car Info Deleted Successfully",
      carIds,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to delete product",
      error: error.message,
    });
  }
};

// Get All Car Info ...

const getAllCarInfo = async (req, res) => {
  try {
    const car = await CarInfoModel.find().populate("categoryId", "brand");
    res.status(200).json({
      message: "Car Info Retrieved Successfully",
      car,
      total: car.length,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to get all products",
      error: error.message,
    });
  }
};

// Get Car Info for Admin ...

const getSingleCarAdmin = async (req, res) => {
  const id = req.params.id;
  try {
    const car = await CarInfoModel.findById(id)
      .populate("categoryId", "brand")
      .where({ isDelete: false });

    if (!car) {
      return res.status(404).json({
        message: "Car Info Not Found",
        error: "Car Info Not Found",
      });
    }
    res.status(200).json({
      message: "Car Info Retrieved Successfully",
      car,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to get single product",
      error: error.message,
    });
  }
};

// Get Single Car Info ...

const getSingleCar = async (req, res) => {
  const id = req.params.id;
  try {
    const car = await CarInfoModel.findById(id)
      .populate("categoryId", "brand")
      .where({ isActive: true });

    if (!product) {
      return res.status(404).json({
        message: "Car Info Not Found",
        error: "Car Info Not Found",
      });
    }
    res.status(200).json({
      message: "Car Info Retrieved Successfully",
      car,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to get single product",
      error: error.message,
    });
  }
};

module.exports = {
  createCarInfo,
  editCarInfo,
  deleteCarInfo,
  getAllCarInfo,
  getSingleCarAdmin,
  getSingleCar,
};
