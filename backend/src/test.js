require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Elder = require("./modules/elders/elder.model");

const createTestElder = async () => {
    try {
        await connectDB()
        const elder = await Elder.create({
            name: "Ramesh Kumar",
            age: 72,
        })
        console.log("Elder created successfully:");
        console.log(elder);

    } catch (error) { 
            console.error("Error:", error.message);
    }finally{
        await mongoose.connection.close()
    }
}
createTestElder();