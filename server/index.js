const express = require('express');
const config = require('./src/config');
const cors = require('cors')
const router = require('./src/routers');
const cookieParser = require('cookie-parser');
const connectedMongo = require('./src/database/connectedMongo');
const app = express();

connectedMongo();


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());


app.use(router);
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "src", "uploads")));


app.listen(config.port, ()=> {
    console.log(`Server is running on port ${config.port}`);
})