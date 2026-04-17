import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./Dashboard";
import Trainers from "./pages/Trainers";
import Students from "./pages/Students";
import Employees from "./pages/Employees";

// 🔥 ADD THESE
import Courses from "./pages/Courses";
import Enrollment from "./pages/Enrollment";
import Payments from "./pages/Payment";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Modules */}
        <Route path="/employees" element={<Employees />} />
        <Route path="/students" element={<Students />} />
        <Route path="/trainers" element={<Trainers />} />

        {/* 🔥 NEW ROUTES */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/enrollments" element={<Enrollment />} />


<Route path="/payments" element={<Payments />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;