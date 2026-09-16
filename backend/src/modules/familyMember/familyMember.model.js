import mongoose from "mongoose";
import family from "../families/family.model.js"
import user from "../users/user.model.js"


const familyMemberSchema = new mongoose.Schema(
  {
    family: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Family",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    accessLevel: {
      type: String,
      enum: ["PRIMARY", "MEMBER", "VIEWER"],
      required: true,
      default: "MEMBER",
    },

    status: {
      type: String,
      enum: ["ACTIVE", "INVITED", "REMOVED"],
      default: "ACTIVE",
    },

    invitedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    joinedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const FamilyMember = mongoose.model("FamilyMember",familyMemberSchema);


export default FamilyMember