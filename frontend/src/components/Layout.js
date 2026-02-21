import { useNavigate } from "react-router-dom";
import "../styles/layout.css";

// Import all icons from assets
import userAvatar from "../assets/user_avatar.svg";
import idmsLogo from "../assets/idms_logo.svg";
import actionIcon from "../assets/action.svg";
import attendanceIcon from "../assets/attendance.svg";
import createIcon from "../assets/create.svg";
import dateIcon from "../assets/date-icon.svg";
import documentsIcon from "../assets/documents.svg";
import dropdownIcon from "../assets/dropdown-custom.svg";
import employeeIcon from "../assets/employee.svg";
import expenseIcon from "../assets/expense.svg";
import holidaysIcon from "../assets/holidays.svg";
import itIcon from "../assets/it_computation.svg";
import leavesIcon from "../assets/leaves.svg";
import noRecordsIcon from "../assets/no_records.svg";
import outdoorIcon from "../assets/outdoor_duty.svg";
import performanceIcon from "../assets/performance.svg";
import photoIcon from "../assets/photo.svg";
import policiesIcon from "../assets/policies.svg";
import reportsIcon from "../assets/reports.svg";
import salaryIcon from "../assets/salary.svg";
import searchIcon from "../assets/search_icon.svg";
import supportIcon from "../assets/support.svg";
import trainingIcon from "../assets/training.svg";

export default function Layout({ children, title }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const menuItems = [
    { label: "Employee", icon: employeeIcon },
    { label: "Leaves", icon: leavesIcon },
    { label: "Holidays", icon: holidaysIcon },
    { label: "Outdoor Duty", icon: outdoorIcon },
    { label: "Expense", icon: expenseIcon },
    { label: "Attendance", icon: attendanceIcon },
    { label: "IT Computation", icon: itIcon },
    { label: "Salary", icon: salaryIcon },
    { label: "Documents", icon: documentsIcon },
    { label: "Training & Dev.", icon: trainingIcon },
    { label: "Performance", icon: performanceIcon },
    { label: "HR Policies", icon: policiesIcon },
    { label: "Reports", icon: reportsIcon },
    { label: "Support", icon: supportIcon },
  ];

  return (
    <div className="layout">
      <header className="header">
        <div className="logo-section">
          <img src={idmsLogo} alt="IDMS" className="logo" />
          <span className="logo-text">IDMS</span>
        </div>
        <img src={userAvatar} alt="avatar" className="avatar" />
      </header>

      <div className="body">
        <aside className="sidebar">
          <div className="sidebar-user">
            <img src={userAvatar} alt="avatar" />
            <span>Admin</span>
          </div>

          <ul className="menu">
            {menuItems.map((item, index) => (
              <li key={index} onClick={() => navigate(`/${item.label.toLowerCase().replace(/ & | /g,"-")}`)}>
                <img src={item.icon} alt={item.label} className="menu-icon" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        </aside>

        <main className="content">
          <div className="page-header">
            <h2>{title}</h2>
            <button
              className="create-btn"
              onClick={() => navigate("/employees/create")}
            >
              <img src={createIcon} alt="create" className="btn-icon" /> Create
            </button>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
};