import express from "express";
import elderController from "./elder.controller.js";

const router = express.Router();

router
  .route("/")
  .post(elderController.createElder)
  .get(elderController.getAllElders);

router
  .route("/:id")
  .get(elderController.getElderById)
  .patch(elderController.updateElder)
  .delete(elderController.deleteElder);

export default router;