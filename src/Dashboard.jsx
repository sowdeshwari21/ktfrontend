import "./dashboard.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "./services/api";

const Dashboard = () => {

  const [counts, setCounts] = useState({
    students: 0,
    trainers: 0,
    courses: 0,
    enrollments: 0
  });

  const [recent, setRecent] = useState([]);

  // ✅ LOAD DATA
  const loadData = async () => {
    try {
      const [students, trainers, courses, enrollments] = await Promise.all([
        API.get("/students"),
        API.get("/trainers"),
        API.get("/courses"),
        API.get("/enrollments")
      ]);

      setCounts({
        students: students.data.data.length,
        trainers: trainers.data.data.length,
        courses: courses.data.data.length,
        enrollments: enrollments.data.data.length
      });

      // 🔥 latest 5 enrollments
      setRecent(enrollments.data.data.slice(-5).reverse());

    } catch (err) {
      console.log("DASHBOARD ERROR:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="layout">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>EduCare</h2>
        <ul>
          <li><Link to="/employees">Employee</Link></li>
          <li><Link to="/students">Students</Link></li>
          <li><Link to="/trainers">Trainers</Link></li>
          <li><Link to="/courses">Courses</Link></li>
          <li><Link to="/enrollments">Enrollment</Link></li>
          <li><Link to="/payments">Payment</Link></li>
        </ul>
      </div>

      {/* Main */}
      <div className="main">

        {/* Topbar */}
        <div className="topbar">
          <input placeholder="Search..." />
          <div className="profile">Admin</div>
        </div>

        {/* Cards */}
        <div className="cards">
          <div className="card">Students <h2>{counts.students}</h2></div>
          <div className="card">Trainers <h2>{counts.trainers}</h2></div>
          <div className="card">Courses <h2>{counts.courses}</h2></div>
          <div className="card">Enrollments <h2>{counts.enrollments}</h2></div>
        </div>

        {/* Table */}
        <div className="table-section">
          <h3>Recent Enrollments</h3>
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recent.length > 0 ? (
                recent.map((e) => (
                  <tr key={e.enrid}>
                    <td>{e.student?.name}</td>
                    <td>{e.course?.name}</td>
                    <td>{e.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td>No Data</td>
                  <td>-</td>
                  <td>-</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;