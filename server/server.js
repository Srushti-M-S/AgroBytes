const express = require("express");
const multer = require("multer");
const cors = require("cors");
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/agrivision")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Health route
app.get("/", (req, res) => {
  res.send("AgriVision Backend Running");
});

// Upload route
app.post("/upload", upload.single("image"), async (req, res) => {
//   try {
//     const form = new FormData();
//     form.append("image", fs.createReadStream(req.file.path));

//     const response = await axios.post(
//       "http://localhost:5000/predict",
//       form,
//       { headers: form.getHeaders() }
//     );

//     res.json(response.data);
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("Error processing image");
//   }
// });
try {
    const form = new FormData();
    form.append("image", fs.createReadStream(req.file.path));

    const response = await axios.post(
      "http://localhost:5000/predict",
      form,
      { headers: form.getHeaders() }
    );

    const result = response.data;

    // ✅ Save to MongoDB
    const newData = new Detection({
      crop: result.crop,
      disease: result.disease,
      confidence: result.confidence,
      advice: result.advice,
      image: req.file.path,
    });

    await newData.save();

    res.json(newData);

  } catch (error) {
    console.error(error);
    res.status(500).send("Error processing image");
  }
});

// Get all detections
app.get("/results", async (req, res) => {
  const data = await Detection.find().sort({ createdAt: -1 });
  res.json(data);
});

// Get latest result
app.get("/result/latest", async (req, res) => {
  const data = await Detection.findOne().sort({ createdAt: -1 });
  res.json(data);
});

app.listen(5001, () => console.log("Server running on port 5001"));