import { useEffect, useState } from "react";
import API from "../services/api";

const Courses = () => {
  const [courses, setCourses] = useState([]);

  const [form, setForm] = useState({
    coursename: ""
  });

  const [editId, setEditId] = useState(null);

  // ✅ LOAD DATA
  const loadCourses = async () => {
    try {
      const res = await API.get("/courses");

      console.log("COURSES:", res.data);

      // 🔥 IMPORTANT
      setCourses(res.data.data || []);
    } catch (err) {
      console.log("GET ERROR:", err);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  // ✅ HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      coursename: e.target.value
    });
  };

  // ✅ ADD / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.coursename) {
      alert("Course name required ⚠️");
      return;
    }

    try {
      if (editId === null) {
        // ADD
        await API.post("/courses", form);
        alert("Course Added ✅");
      } else {
        // UPDATE
        await API.put(`/courses/${editId}`, form);
        alert("Course Updated ✅");
        setEditId(null);
      }

      resetForm();
      loadCourses();

    } catch (err) {
      console.log("SAVE ERROR:", err);
    }
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    try {
      await API.delete(`/courses/${id}`);
      alert("Deleted ✅");
      loadCourses();
    } catch (err) {
      console.log("DELETE ERROR:", err);
    }
  };

  // ✅ EDIT
  const handleEdit = (course) => {
    setForm({
      coursename: course.coursename
    });

    setEditId(course.id);
  };

  // ✅ RESET
  const resetForm = () => {
    setForm({
      coursename: ""
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Course Management</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Course Name"
          value={form.coursename}
          onChange={handleChange}
        />

        <button type="submit">
          {editId ? "Update Course" : "Add Course"}
        </button>
      </form>

      <br />

      {/* TABLE */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Course Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {courses.length > 0 ? (
            courses.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.coursename}</td>
                <td>
                  <button onClick={() => handleEdit(c)}>Edit</button>
                  <button onClick={() => handleDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No Courses Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Courses;