import jwt from "jsonwebtoken"
import User from "../modules/users/user.model.js"


// Protect routes: verifies token and attaches current user to req.user
const  protect = async (req, res, next) => {
  let token;

  // 1. Check for token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      message: "You are not logged in. Please log in to get access.",
    });
  }

  try {
    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Check if user still exists
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return res.status(401).json({
        message: "The user belonging to this token no longer exists.",
      });
    }

    // 4. Grant access: Attach user to the request object
    req.user = currentUser;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token. Please log in again.",
    });
  }
};

// Restrict routes to specific roles (RBAC)
const restrictTo = (...roles) => {
  return (req, res, next) => {
    // roles is an array, e.g., ['ADMIN', 'PRIMARY_FAMILY']
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "You do not have permission to perform this action.",
      });
    }
    next();
  };
};
export  {protect , restrictTo}