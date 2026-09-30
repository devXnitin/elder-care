import Family from "./family.model.js";
// @desc    Create a new Family
// @route   POST /api/families

// @desc    Create a new Family group
// @route   POST /api/families
// @access  Private (PRIMARY_FAMILY, ADMIN)
const createFamily = async (req, res) => {
  try {
    const newFamily = await Family.create({
      name: req.body.name,
      createdBy: req.user._id, // Set securely from JWT token
      status: req.body.status || "ACTIVE",
    });

    res.status(201).json({
      message: "Family group created successfully",
      data: newFamily,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create family group",
      error: error.message,
    });
  }
};

// @desc    Get all Families
// @route   GET /api/families
// @access  Private
const getAllFamilies = async (req, res) => {
  try {
    const families = await Family.find().populate("createdBy", "name email role");

    res.status(200).json({
      message: "Families fetched successfully",
      data: families,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch families",
      error: error.message,
    });
  }
};

// @desc    Get single Family by ID
// @route   GET /api/families/:id
// @access  Private
const getFamilyById = async (req, res) => {
  try {
    const family = await Family.findById(req.params.id).populate("createdBy", "name email role");

    if (!family) {
      return res.status(404).json({
        message: "Family not found",
      });
    }

    res.status(200).json({
      message: "Family fetched successfully",
      data: family,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch family",
      error: error.message,
    });
  }
};

// @desc    Update Family details
// @route   PATCH /api/families/:id
// @access  Private (PRIMARY_FAMILY, ADMIN)
const updateFamily = async (req, res) => {
  try {
    const family = await Family.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!family) {
      return res.status(404).json({
        message: "Family not found",
      });
    }

    res.status(200).json({
      message: "Family updated successfully",
      data: family,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update family",
      error: error.message,
    });
  }
};

// @desc    Delete Family
// @route   DELETE /api/families/:id
// @access  Private (ADMIN)
const deleteFamily = async (req, res) => {
  try {
    const family = await Family.findByIdAndDelete(req.params.id);

    if (!family) {
      return res.status(404).json({
        message: "Family not found",
      });
    }

    res.status(200).json({
      message: "Family deleted successfully",
      data: { id: req.params.id },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete family",
      error: error.message,
    });
  }
};


// Default export
export default {
    createFamily, getAllFamilies, getFamilyById, updateFamily, deleteFamily
}