const { default: mongoose } = require("mongoose");
const config = require("../config/index");
const url = config.mongoURL.replace("<db_password>", config.password);

const connectedMongo = async () => {
    try {
        await mongoose.connect(url);
        console.log("MongoDB connected");
    } catch (error) {
        console.log("Error connecting to MongoDB:", error);
    }
}

module.exports = connectedMongo;