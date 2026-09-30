import express from "express";
import elderController from "./elder.controller.js";
import { protect, restrictTo } from "../../middlewares/auth.middleware.js";

const router = express.Router();


// Guard all elder routes
router.use(protect);

router
  .route("/")
  .post(restrictTo("PRIMARY_FAMILY", "ADMIN"), elderController.createElder)
  .get(elderController.getAllElders);

router
  .route("/:id")
  .get(elderController.getElderById)
  .patch(restrictTo("PRIMARY_FAMILY", "ADMIN", "CAREGIVER"), elderController.updateElder)
  .delete(restrictTo("PRIMARY_FAMILY", "ADMIN"), elderController.deleteElder);

export default router;