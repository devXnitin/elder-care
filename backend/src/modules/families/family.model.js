import mongoose from "mongoose"
import user from "../users/user.model.js"
const familySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User",
      required: true,
    },
    
    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
    },
  },
  {
    timestamps: true,
  }
);

const Family = mongoose.model("Family", familySchema);

export default Family