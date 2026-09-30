import express from "express"
import userController from "./user.controller.js"
import { protect, restrictTo } from "../../middlewares/auth.middleware.js";
const router = express.Router();

// Guard all user management routes
router.use(protect);

router
  .route("/")
  .post(restrictTo("ADMIN"), userController.createUser)
  .get(restrictTo("ADMIN"), userController.getAllUsers);

router
  .route("/:id")
  .get(userController.getUserById)
  .patch(userController.updateUser)
  .delete(restrictTo("ADMIN"), userController.deleteUser);

export default router;