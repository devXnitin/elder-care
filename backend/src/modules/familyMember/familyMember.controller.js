import FamilyMember from "./familyMember.model.js";

// @desc    Add / Create a FamilyMember
// @route   POST /api/family-members
const createFamilyMember = async (req, res) => {
  try {
    const newMember = await FamilyMember.create({
      family: req.body.family,
      user: req.body.user,
      accessLevel: req.body.accessLevel || "MEMBER",
      status: req.body.status || "ACTIVE",
      invitedBy: req.body.invitedBy,
      joinedAt: req.body.joinedAt || new Date(),
    });

    res.status(201).json({
      message: "Family member added successfully",
      data: newMember,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add family member",
      error: error.message,
    });
  }
};

// @desc    Get all FamilyMembers
// @route   GET /api/family-members
const getAllFamilyMembers = async (req, res) => {
  try {
    const members = await FamilyMember.find()
      .populate("user", "name email role phone")
      .populate("family", "name status")
      .populate("invitedBy", "name email");

    res.status(200).json({
      message: "Family members fetched successfully",
      data: members,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch family members",
      error: error.message,
    });
  }
};

// @desc    Get single FamilyMember by ID
// @route   GET /api/family-members/:id
const getFamilyMemberById = async (req, res) => {
  try {
    const member = await FamilyMember.findById(req.params.id)
      .populate("user", "name email role phone")
      .populate("family", "name status")
      .populate("invitedBy", "name email");

    if (!member) {
      return res.status(404).json({
        message: "Family member not found",
      });
    }

    res.status(200).json({
      message: "Family member fetched successfully",
      data: member,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch family member",
      error: error.message,
    });
  }
};

// @desc    Get all members of a specific Family
// @route   GET /api/family-members/family/:familyId
const getMembersByFamily = async (req, res) => {
  try {
    const members = await FamilyMember.find({ family: req.params.familyId })
      .populate("user", "name email role phone")
      .populate("invitedBy", "name email");

    res.status(200).json({
      message: "Family members retrieved successfully",
      data: members,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch family members",
      error: error.message,
    });
  }
};

// @desc    Update a FamilyMember (access level / status)
// @route   PATCH /api/family-members/:id
const updateFamilyMember = async (req, res) => {
  try {
    const member = await FamilyMember.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!member) {
      return res.status(404).json({
        message: "Family member not found",
      });
    }

    res.status(200).json({
      message: "Family member updated successfully",
      data: member,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update family member",
      error: error.message,
    });
  }
};

// @desc    Remove a FamilyMember
// @route   DELETE /api/family-members/:id
const deleteFamilyMember = async (req, res) => {
  try {
    const member = await FamilyMember.findByIdAndDelete(req.params.id);

    if (!member) {
      return res.status(404).json({
        message: "Family member not found",
      });
    }

    res.status(200).json({
      message: "Family member removed successfully",
      data: member,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to remove family member",
      error: error.message,
    });
  }
};
export default {createFamilyMember ,getAllFamilyMembers ,getFamilyMemberById, getMembersByFamily, deleteFamilyMember,updateFamilyMember}