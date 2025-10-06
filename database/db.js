const mongoose = require('mongoose');
require('dotenv').config();


const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_DB_URI);
        console.log("MongoDb connected successfully")
    } catch (error) {
        console.log("DB connection Failed" , error);
        process.exit(1);
    }
}

module.exports = connectDB;