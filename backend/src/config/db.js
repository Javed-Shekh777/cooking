const mongoose = require("mongoose");
const { MONGODB_URL } = require("../constants");

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(MONGODB_URL, {
            serverSelectionTimeoutMS: 30000,
            socketTimeoutMS: 45000,
        });

        console.log(`MongoDB connected: ${connect.connection.name} @ ${connect.connection.host}`);
    } catch (error) {
        console.error(`MONGODB error: ${error.message}`);
        throw error;
    }
};

module.exports = connectDB;
