const formatCarImage = (req, car) => {
  return {
    ...car._doc,
    image: car.image
      ? `${req.protocol}://${req.get("host")}${car.image.replace(/\\/g, "/")}`
      : null
  };
};

module.exports =  formatCarImage;