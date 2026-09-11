require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const FamilyMember = require("./modules/familyMember/familyMember.model")
const User = require("./modules/users/user.model");
const Family = require("./modules/families/family.model");

const connectUserToFamily = async () => {
  try {
    await connectDB();
    const user = await User.findOne({ email: "priya@esadsxample.com" });
    const family = await Family.findOne({ name: "Sharma Family" });
    if (!user) { throw new Error("user not found") }
    if (!family) { throw new Error("user not found") }

    const familyMember = await FamilyMember.create({
      family: family.id,
      user: user.id,
      accessLevel: "PRIMARY",
      joinedAt: new Date(),
    })

    console.log("family member created")
    console.log(familyMember)
  } catch (error) {
    console.error("error", error.message)
  } finally {
    await mongoose.connection.close()
  }
}
connectUserToFamily()