const CarCategoryModel = require("../model/CarCat.model");
const CarInfoModel = require("../model/CarInfo.model");

// Create Car Info ...

const createCarInfo = async (req, res) => {
  const {
    categoryId,
    brand,
    model,
    about,
    specs: specsRaw,
    dailyPrice,
  } = req.body;
  const image = req.file;

  try {
    let specs = specsRaw;

    if (typeof specsRaw === "string") {
      specs = JSON.parse(specsRaw);
    }

    // şəkil URL-i düzəlt
    let imageUrl = "";
    if (image) {
      imageUrl = `/uploads/${image.filename}`;
    }

    const car = {
      categoryId,
      brand,
      model,
      about,
      specs,
      dailyPrice,
      image: imageUrl,
    };

    const CarCreated = await CarInfoModel.create(car);
    await CarCategoryModel.findByIdAndUpdate(
      categoryId,
      { $push: { children: CarCreated._id } },
      { new: true, useFindAndModify: false }
    );

    res
      .status(201)
      .json({ message: "Car Info Created Successfully", CarCreated });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Failed to create car info", error: error.message });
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

    if (image) {
      // Şəkil yolunu düz formatda saxla
      car.image = `/uploads/${image.filename}`;
    }

    const CarUpdated = await car.save();
    res.status(200).json({
      message: "Car Info Updated Successfully",
      CarUpdated,
    });
  } catch (error) {
    console.error(error);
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

const getCars = async (req, res) => {
  try {
    const query = { isDelete: false };

    // brand
    if (req.query.brand) {
      query.brand = req.query.brand;
    }

    // engine
    if (req.query.engine) {
      query["specs.engine"] = req.query.engine;
    }

    // fuel
    if (req.query.fuel) {
      query["specs.fuel"] = req.query.fuel;
    }

    // transmission
    if (req.query.transmission) {
      query["specs.transmission"] = req.query.transmission;
    }

    // price range
    if (req.query.priceMin || req.query.priceMax) {
      query.dailyPrice = {};
      if (req.query.priceMin) {
        query.dailyPrice.$gte = Number(req.query.priceMin);
      }
      if (req.query.priceMax) {
        query.dailyPrice.$lte = Number(req.query.priceMax);
      }
    }

    // year range
    if (req.query.yearMin || req.query.yearMax) {
      query["specs.year"] = {};
      if (req.query.yearMin) {
        query["specs.year"].$gte = Number(req.query.yearMin);
      }
      if (req.query.yearMax) {
        query["specs.year"].$lte = Number(req.query.yearMax);
      }
    }

    // mileage range
    if (req.query.mileageMin || req.query.mileageMax) {
      query["specs.mileage"] = {};
      if (req.query.mileageMin) {
        query["specs.mileage"].$gte = Number(req.query.mileageMin);
      }
      if (req.query.mileageMax) {
        query["specs.mileage"].$lte = Number(req.query.mileageMax);
      }
    }

    // filter-lərlə maşınları gətir
    let cars = await CarInfoModel.find(query).populate("categoryId", "brand");

    // şəkil path-larını düzəltmək
    const formattedCars = cars.map((car) => {
      let imageUrl = car.image;
      if (imageUrl && !imageUrl.startsWith("http")) {
        imageUrl = `http://localhost:2202${imageUrl}`;
      }

      return {
        ...car.toObject(),
        image: imageUrl,
      };
    });

    res.status(200).json({
      message: "Cars retrieved successfully",
      car: formattedCars,
      total: formattedCars.length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Car Info for Admin ...

const getSingleCarAdmin = async (req, res) => {
  const id = req.params.id;
  try {
    const car = await CarModel.findById(req.params.id)
      .populate("categoryId", "name")
      .where({ isDelete: false });

    if (!car) {
      return res.status(404).json({
        message: "Car not found",
        error: "Car not found",
      });
    }

    res.status(200).json({
      message: "Car Info Retrieved Successfully",
      car: car,
    });
  } catch (error) {
    console.error("Error getting single car:", error.message);
    res.status(500).json({ message: "Error getting single car" });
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
      car: car,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to get single product",
      error: error.message,
    });
  }
};

// Get Brand List ...

// const getBrands = async (req, res) => {
//   try {
//     const brands = await Car.distinct("brand", {
//       isDelete: false,
//       isActive: true,
//     });
//     res.json(brands);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

module.exports = {
  createCarInfo,
  editCarInfo,
  deleteCarInfo,
  getCars,
  getSingleCarAdmin,
  getSingleCar,
};
