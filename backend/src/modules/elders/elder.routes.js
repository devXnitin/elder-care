import express from "express"
import router from "express.Router"
import  elderController from "./elder.controller.js"
// Route definitions for /api/elders
router
  .route("/")
  .post(elderController.createElder)
  .get(elderController.getAllElders);

router
  .route("/:id")
  .get(elderController.getElderById)
  .patch(elderController.updateElder)
  .delete(elderController.deleteElder);

module.exports = router;