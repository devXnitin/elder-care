import 'dotenv/config';
import express from "express"
import Elder from "./modules/elders/elder.model.js"
import Family from "./modules/families/family.model.js";

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Elder Care Backend is running!");
});


// Create Elder
app.post("/api/elders", async (req, res) => {
  try {
    const newElder = await Elder.create({
      family: req.body.family, // ◄── Pass the Family ObjectId from request body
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
});

// Get All Elders
app.get("/api/elders", async (req, res) => {
  try {
    const elders = await Elder.find();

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
});

// Get One Elder
app.get("/api/elders/:id", async (req, res) => {
  try {
    const elder = await Elder.findById(req.params.id).populate("family");// Chain .populate("family") to expand the referenced document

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
});


// update the elder
app.patch("/api/elders/:id", async (req, res) => {
  try {
    const elder = await Elder.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, //new: true means:Return the updated document instead of the old document. because if we did not add new:true then elder hold the old updated value but db change the updated value
        runValidators: true //runValidators: true means:Apply our Mongoose schema validation during the update.Remember our schema:
        // age: {
        //   type: Number,
        //   required: true,
        //   min: 0
        // }
      }
    )
    if (!elder) { return res.status(404).json({ message: "elder not found" }) }
    res.status(200).json({ message: "elder update succesfully" })
  } catch (error) {
    res.status(500).json({ message: "failed to update elder", error: error.message })
  }
})


//delete the elder

app.delete("/api/elders/:id", async (req, res) => {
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
});

export default app