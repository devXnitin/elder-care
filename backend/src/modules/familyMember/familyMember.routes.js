import express from "express"
import familyMemberController  from "./familyMember.controller.js"
const router = express.Router();

// Route definitions for /api/family-members
router
  .route("/")
  .post(familyMemberController.createFamilyMember)
  .get(familyMemberController.getAllFamilyMembers);

// Custom route to fetch members by family ID
router
  .route("/family/:familyId")
  .get(familyMemberController.getMembersByFamily);

router
  .route("/:id")
  .get(familyMemberController.getFamilyMemberById)
  .patch(familyMemberController.updateFamilyMember)
  .delete(familyMemberController.deleteFamilyMember);

export default router;