import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import EmployeeList from "./pages/EmployeeList";
import CreateEmployee from "./pages/CreateEmployee";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/employees/create" element={<CreateEmployee />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import EmployeeList from "./pages/EmployeeList";
// import CreateEmployee from "./pages/CreateEmployee";
// import ProtectedRoute from "./components/ProtectedRoute";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* PUBLIC */}
//         <Route path="/" element={<Login />} />

//         {/* PROTECTED */}
//         <Route
//           path="/employees"
//           element={
//             <ProtectedRoute>
//               <EmployeeList />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/employees/create"
//           element={
//             <ProtectedRoute>
//               <CreateEmployee />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;