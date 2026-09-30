import express from "express"
import familyMemberController  from "./familyMember.controller.js"
import { protect , restrictTo } from "../../middlewares/auth.middleware.js"; 
const router = express.Router();

// Guard all family-member routes
router.use(protect);

router
  .route("/")
  .post(restrictTo("PRIMARY_FAMILY", "ADMIN"), familyMemberController.createFamilyMember)
  .get(familyMemberController.getAllFamilyMembers);

router
  .route("/family/:familyId")
  .get(familyMemberController.getMembersByFamily);

router
  .route("/:id")
  .get(familyMemberController.getFamilyMemberById)
  .patch(restrictTo("PRIMARY_FAMILY", "ADMIN"), familyMemberController.updateFamilyMember)
  .delete(restrictTo("PRIMARY_FAMILY", "ADMIN"), familyMemberController.deleteFamilyMember);

export default router;