const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");
const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/authMiddleware");


// ================= ADD EMPLOYEE =================
router.post(
  "/add-employee",
  authMiddleware,
  upload.single("photo"),
  async (req, res) => {
    try {
      const newEmployee = new Employee({
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone,
        department: req.body.department,
        designation: req.body.designation,
        gender: req.body.gender,
        dob: req.body.dob,
        photo: req.file ? req.file.filename : ""
      });

      await newEmployee.save();
      res.json({ msg: "Employee Added Successfully" });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);


// ================= GET ALL =================
router.get("/employees", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ================= UPDATE =================
router.put(
  "/update-employee/:id",
  authMiddleware,
  upload.single("photo"),
  async (req, res) => {
    try {
      const updatedData = { ...req.body };

      if (req.file) {
        updatedData.photo = req.file.filename;
      }

      await Employee.findByIdAndUpdate(req.params.id, updatedData);
      res.json({ msg: "Employee Updated Successfully" });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);


// ================= DELETE =================
// ================= DELETE =================
router.delete("/delete-employee/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    // Check if employee exists
    const emp = await Employee.findById(id);
    if (!emp) return res.status(404).json({ error: "Employee not found" });

    await Employee.findByIdAndDelete(id);
    res.status(200).json({ msg: "Employee Deleted Successfully" });

  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;