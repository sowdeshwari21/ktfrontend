import { useEffect, useState } from "react";
import API from "../services/api";

const Enrollment = () => {
  const [enrollments, setEnrollments] = useState([]);

  const [form, setForm] = useState({
    startdate: "",
    status: "",
    studentId: "",
    courseId: "",
    trainerId: ""
  });

  // ✅ LOAD DATA
  const loadEnrollments = async () => {
    try {
      const res = await API.get("/enrollments");

      console.log("FULL RESPONSE:", res.data);

      // ✅ extract data safely
      const data = res.data?.data;

      if (Array.isArray(data)) {
        setEnrollments(data);
      } else {
        setEnrollments([]);
      }

    } catch (err) {
      console.log("GET ERROR:", err);
    }
  };

  useEffect(() => {
    loadEnrollments();
  }, []);

  // ✅ HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ✅ ADD ENROLLMENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.startdate || !form.status || !form.studentId || !form.courseId || !form.trainerId) {
      alert("All fields required ⚠️");
      return;
    }

    const data = {
      startdate: form.startdate,
      status: form.status,
      student: { id: Number(form.studentId) },
      course: { id: Number(form.courseId) },
      trainer: { id: Number(form.trainerId) }
    };

    try {
      await API.post("/enrollments", data);
      alert("Enrollment Added ✅");
      resetForm();
      loadEnrollments();
    } catch (err) {
      console.log("SAVE ERROR:", err);
    }
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    try {
      await API.delete(`/enrollments/${id}`);
      alert("Deleted ✅");
      loadEnrollments();
    } catch (err) {
      console.log("DELETE ERROR:", err);
    }
  };

  // ✅ RESET
  const resetForm = () => {
    setForm({
      startdate: "",
      status: "",
      studentId: "",
      courseId: "",
      trainerId: ""
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Enrollment Management</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          name="startdate"
          placeholder="Start Date"
          value={form.startdate}
          onChange={handleChange}
        />
        <input
          name="status"
          placeholder="Status"
          value={form.status}
          onChange={handleChange}
        />
        <input
          name="studentId"
          placeholder="Student ID"
          value={form.studentId}
          onChange={handleChange}
        />
        <input
          name="courseId"
          placeholder="Course ID"
          value={form.courseId}
          onChange={handleChange}
        />
        <input
          name="trainerId"
          placeholder="Trainer ID"
          value={form.trainerId}
          onChange={handleChange}
        />

        <button type="submit">Add Enrollment</button>
      </form>

      <br />

      {/* TABLE */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Start Date</th>
            <th>Status</th>
            <th>Student</th>
            <th>Course</th>
            <th>Trainer</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {enrollments && enrollments.length > 0 ? (
            enrollments.map((e) => (
              <tr key={e.enrid}>
                <td>{e.enrid}</td>

                {/* ✅ safe values */}
                <td>{e.startdate || e.startDate || "-"}</td>
                <td>{e.status || "-"}</td>

                {/* ✅ FIXED relational fields */}
                <td>
                  {e.student?.studentname ||
                    e.student?.name ||
                    e.student?.id ||
                    "-"}
                </td>

                <td>
                  {e.course?.coursename ||
                    e.course?.name ||
                    e.course?.id ||
                    "-"}
                </td>

                <td>
                  {e.trainer?.trainername ||
                    e.trainer?.name ||
                    e.trainer?.id ||
                    "-"}
                </td>

                <td>
                  <button onClick={() => handleDelete(e.enrid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No Enrollment Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Enrollment;