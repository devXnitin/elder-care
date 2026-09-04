const express = require("express");

const app = express();

app.use(express.json());

const elders = [];

// Home route
app.get("/", (req, res) => {
  res.send("Elder Care Backend is running!");
});

// Create Elder
app.post("/api/elders", (req, res) => {
  const newElder = {
    id: elders.length + 1,
    name: req.body.name,
    age: req.body.age,
  };

  elders.push(newElder);

  res.status(201).json({
    message: "Elder created successfully",
    data: newElder,
  });
});

// Get All Elders
app.get("/api/elders", (req, res) => {
  res.status(200).json({
    message: "Elders fetched successfully",
    data: elders,
  });
});

// Get One Elder
app.get("/api/elders/:id", (req, res) => {
  const elderID = Number(req.params.id)
  const elder = elders.find((e) => e.id === elderID)

  if (!elder) {
    return res.status(404).json({
      message: 'elder not found'
    })
  }

  res.status(200).json({
    message: 'elder found',
    data: elder
  })
})



// update the elder
app.patch("/api/elders/:id", (req, res) => {
  console.log(req.body.name)
  const elderID = Number(req.params.id)
  const elder = elders.find((e) => e.id === elderID)
  if (!elder) {
    return res.status(404).json({ message: "elder not found" })
  }

  if (req.body.name !== undefined) {
    elder.name = req.body.name
  }

  if (req.body.age !== undefined) {
    elder.age = req.body.age
  }

  res.status(200).json({
    message: "elder updated sucessfully",
    data: elder
  })
})


//delete the elder

app.delete("/api/elders/:id", (req, res) => {
const id = Number(req.params.id)
const index = elders.findIndex((e)=>e.id === id)
console.log(`this is ${index}`)

if(index === -1){
  return res.status(404).json({"message":"not valid"})
}

const deletedElder = elders.splice(index, 1)[0];

res.status(200).json({
    message: "Elder deleted successfully",
    data: deletedElder
  });

})

module.exports = app;