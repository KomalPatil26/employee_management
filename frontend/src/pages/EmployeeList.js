import Layout from "../components/Layout";
import axios from "axios";
import "../styles/employee.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  // Fetch employees from API
  const fetchEmployees = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/api/employees");
      // filter out any empty/null objects
      const validData = data.filter(emp => 
        emp && (emp.fullName || emp.email || emp.phone || emp.gender || emp.dob || emp.department || emp.designation || emp.photo)
      );
      setEmployees(validData);
    } catch (err) {
      console.error(err);
      alert("Cannot fetch employees");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Delete employee by ID
// Delete employee by ID
const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this employee?")) return;
  try {
    const res = await axios.delete(`http://localhost:3000/api/delete-employee/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } // if you use auth token
    });

    if (res.status === 200) {
      // Remove deleted employee from UI instantly
      setEmployees(prev => prev.filter(emp => emp._id !== id));
      alert(res.data.msg); // optional success alert
    } else {
      alert("Failed to delete employee");
    }

  } catch (err) {
    console.error("Delete failed:", err);
    alert("Cannot delete employee");
  }
};

  return (
    <Layout title="Employee Setup">
      <div className="employee-page">
        <table className="emp-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Photo</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp._id}>
                <td>{emp.fullName || '-'}</td>
                <td>{emp.email || '-'}</td>
                <td>{emp.phone || '-'}</td>
                <td>{emp.gender || '-'}</td>
                <td>{emp.dob?.slice(0,10) || '-'}</td>
                <td>{emp.department || '-'}</td>
                <td>{emp.designation || '-'}</td>
                <td>
                  {emp.photo ? (
                    <img
                      src={`http://localhost:3000/uploads/${emp.photo}`}
                      alt="emp"
                      className="emp-photo"
                    />
                  ) : "—"}
                </td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(emp._id)}>Delete</button>
                </td>
              </tr>
            ))}
            {employees.length === 0 && (
              <tr>
                <td colSpan="9" style={{ textAlign: "center", padding: "20px" }}>No employees found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}