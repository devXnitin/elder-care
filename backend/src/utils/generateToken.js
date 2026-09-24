import jwt from "jsonwebtoken"

/**
 * Generates a signed JWT with the user's ID as the payload
 * @param {mongoose.Types.ObjectId|string} id - The user's MongoDB ID
 * @returns {string} - Signed JWT token
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "30d",
  });
};
export default generateToken