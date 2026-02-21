require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const employeeRoutes = require("./routes/employeeRoutes");




const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));


mongoose.connect(
 "mongodb+srv://Komal:abcd123@cluster0.lskm2fr.mongodb.net/employees"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));

app.use("/api", authRoutes);
app.use("/api", employeeRoutes);


app.get("/", (req, res) => {
  res.send("Server Running");
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});


app.get("/api/dashboard", authMiddleware, (req, res) => {
  res.json({
    msg: "Welcome to Dashboard 🔐",
    user: req.user
  });
});
