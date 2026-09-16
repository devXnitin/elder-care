import express from "express"
import userController from "./user.controller.js"

const router = express.Router();

// Route definitions for /api/users
router
  .route("/")
  .post(userController.createUser)
  .get(userController.getAllUsers);

router
  .route("/:id")
  .get(userController.getUserById)
  .patch(userController.updateUser)
  .delete(userController.deleteUser);

export default router;