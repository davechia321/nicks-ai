const mongoose = require("mongoose");
require("dotenv").config();

const dbConnect = async () => {
    try {
        const BaseURI = "mongodb://127.0.0.1:27017/"
        await mongoose.connect(BaseURI + process.env.DBNAME, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 30000,
        });
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log(error.message);
    }
}

module.exports = dbConnect;