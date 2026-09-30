import express from "express"
import familyController from "./family.controller.js";
import { protect ,restrictTo} from "../../middlewares/auth.middleware.js"
const router = express.Router();

// Guard all family routes with authentication
router.use(protect);

router
  .route("/")
  .post(restrictTo("PRIMARY_FAMILY", "ADMIN"), familyController.createFamily)
  .get(familyController.getAllFamilies);

router
  .route("/:id")
  .get(familyController.getFamilyById)
  .patch(restrictTo("PRIMARY_FAMILY", "ADMIN"), familyController.updateFamily)
  .delete(restrictTo("ADMIN"), familyController.deleteFamily);


export default router;