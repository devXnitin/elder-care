import mongoose  from "mongoose";
import bcrypt from "bcryptjs"


const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // Prevents password field from returning in normal queries
    },
    phone: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: ["PRIMARY_FAMILY", "MEMBER_FAMILY", "CAREGIVER", "ADMIN"],
      default: "PRIMARY_FAMILY",
    },
    profileImage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save middleware: Hash password before saving if modified/new
userSchema.pre("save", async function () {
  // Only hash password if it has been modified (or is new)
  if (!this.isModified("password")) {
    return; // Simply return early in async functions
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Instance method to check entered password against stored hash
userSchema.methods.matchPassword = async function (enteredPassword) {
    // Defensive guard: if password field was not selected in the query
  if (!this.password) {
    return false;
  }
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User