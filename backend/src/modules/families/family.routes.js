import express from "express"
import familyController from "./family.controller.js";
const router = express.Router();


// Route definitions for /api/families
router
  .route("/")
  .post(familyController.createFamily)
  .get(familyController.getAllFamilies);

router
  .route("/:id")
  .get(familyController.getFamilyById)
  .patch(familyController.updateFamily)
  .delete(familyController.deleteFamily);

export default router;