import User from "../users/user.model.js"
import generateToken from "../../utils/generateToken.js";

// @desc    Register a new user & receive a token
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "A user with this email already exists",
      });
    }

    // 2. Create the user (pre-save hook in user.model.js hashes the password)
    const user = await User.create({
      name,
      email,
      password,
      phone,
      role,
    });

    // 3. Generate JWT Token
    const token = generateToken(user._id);

    // 4. Return user data (excluding password) + token
    res.status(201).json({
      message: "User registered successfully",
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};

// @desc    Authenticate user & get token (Login)
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Basic validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide both email and password",
      });
    }

    // 2. Find user by email AND explicitly include the password hash
    const user = await User.findOne({ email }).select("+password");


    // 3. Check user existence and match password
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // 4. Generate JWT Token
    const token = generateToken(user._id);

    // 5. Send response
    res.status(200).json({
      message: "Login successful",
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};

// @access  Private (Requires token)
const getMe = async (req, res) => {
  try {
    // req.user was attached by the protect middleware
    res.status(200).json({
      message: "Current user profile fetched successfully",
      data: req.user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch user profile",
      error: error.message,
    });
  }
};
export default { register, login, getMe }