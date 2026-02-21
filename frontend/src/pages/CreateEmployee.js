import Layout from "../components/Layout";
import "../styles/employee.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CreateEmployee() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    department: "",
    designation: "",
    photo: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo") {
      setFormData({ ...formData, photo: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

const handleSave = async () => {
  try {
    const data = new FormData();
    data.append("fullName", formData.fullName);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("gender", formData.gender);
    data.append("dob", formData.dob); 
    data.append("department", formData.department);
    data.append("designation", formData.designation);
    if (formData.photo) data.append("photo", formData.photo);

    // Get JWT token from localStorage
    const token = localStorage.getItem("token");

    await axios.post("http://localhost:3000/api/add-employee", data, {
      headers: { 
        "Content-Type": "multipart/form-data",
        "Authorization": `Bearer ${token}`   // <-- add this
      },
    });

    navigate("/employees"); 
  } catch (err) {
    console.error(err);
    alert("Failed to save employee");
  }
};


  return (
    <Layout title="Create Employee">
      <form className="emp-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-grid">
          <label>Employee Name</label>
          <input name="fullName" value={formData.fullName} onChange={handleChange} />

          <label>Email</label>
          <input name="email" value={formData.email} onChange={handleChange} />

          <label>Contact</label>
          <input name="phone" value={formData.phone} onChange={handleChange} />

          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
          </select>

          <label>Date of Birth</label>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} />

          <label>Department</label>
          <input name="department" value={formData.department} onChange={handleChange} />

          <label>Designation</label>
          <input name="designation" value={formData.designation} onChange={handleChange} />

          <label>Photo</label>
          <input type="file" name="photo" onChange={handleChange} />
        </div>

        <div className="form-actions">
          <button type="button" className="save-btn" onClick={handleSave}>
            Save
          </button>
        </div>
      </form>
    </Layout>
  );
}