const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  department: String,
  designation: String,
  gender: String,
  dob: String,
  photo: String
});

module.exports = mongoose.model("Employee", EmployeeSchema);