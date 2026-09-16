import Elder from "./elder.model.js";
// Create Elder
const createElder = async (req, res) => {
  try {
    const newElder = await Elder.create({
      family: req.body.family,
      name: req.body.name,
      age: req.body.age,
    });

    res.status(201).json({
      message: "Elder created successfully",
      data: newElder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create elder",
      error: error.message,
    });
  }
};

// Get all Elders
const getAllElders = async (req, res) => {
  try {
    const elders = await Elder.find().populate("family");

    res.status(200).json({
      message: "Elders fetched successfully",
      data: elders,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch elders",
      error: error.message,
    });
  }
};

// Get Elder by ID
const getElderById = async (req, res) => {
  try {
    const elder = await Elder.findById(req.params.id).populate("family");

    if (!elder) {
      return res.status(404).json({
        message: "Elder not found",
      });
    }

    res.status(200).json({
      message: "Elder fetched successfully",
      data: elder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch elder",
      error: error.message,
    });
  }
};

// Update Elder
const updateElder = async (req, res) => {
  try {
    const elder = await Elder.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!elder) {
      return res.status(404).json({
        message: "Elder not found",
      });
    }

    res.status(200).json({
      message: "Elder updated successfully",
      data: elder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update elder",
      error: error.message,
    });
  }
};

// Delete Elder
const deleteElder = async (req, res) => {
  try {
    const elder = await Elder.findByIdAndDelete(req.params.id);

    if (!elder) {
      return res.status(404).json({
        message: "Elder not found",
      });
    }

    res.status(200).json({
      message: "Elder deleted successfully",
      data: elder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete elder",
      error: error.message,
    });
  }
};

// Default export
export default {
  createElder,
  getAllElders,
  getElderById,
  updateElder,
  deleteElder,
};