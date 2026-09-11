require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db")
const Elder = require("./modules/elders/elder.model")
const Family = require("./modules/families/family.model")


const createTestElder = async () => {
    try {
        await connectDB()
        const family = await Family.findOne({ name: "Sharma Family" })
        if (!family) { throw new error("family not found") }
        console.log("family found")
        console.log(family)
        const elder = await Elder.create({ name: "sachh", age:15, family: family.id })
        if (!elder) { throw new error("elder not created") }
        console.log("elder created")
        console.log(elder)


    } catch (error) {
        console.error("error ", error.message)
    } finally {
        mongoose.connection.close()
    }
}

createTestElder()