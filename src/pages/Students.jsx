
import { useEffect, useState } from "react";
import API from "../services/api";

const Students = () => {
  const [students, setStudents] = useState([]);

  // ✅ FULL FORM (matches your entity)
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    branch: "",
    yop: "",
    state: "",
    gender: "",
    cgpa: ""
  });

  // 🔥 LOAD STUDENTS
  const loadStudents = () => {
    API.get("/students")
      .then((res) => {
        console.log("GET:", res.data);
        setStudents(res.data.data);
      })
      .catch((err) => console.log("GET ERROR:", err));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // 🔥 HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 ADD STUDENT
  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (
      !form.name || !form.email || !form.phone ||
      !form.college || !form.branch || !form.yop ||
      !form.state || !form.gender || !form.cgpa
    ) {
      alert("All fields required ⚠️");
      return;
    }

    API.post("/students", form)
      .then((res) => {
        console.log("POST:", res.data);
        alert("Student Added ✅");

        setForm({
          name: "",
          email: "",
          phone: "",
          college: "",
          branch: "",
          yop: "",
          state: "",
          gender: "",
          cgpa: ""
        });

        loadStudents();
      })
      .catch((err) => {
        console.log("POST ERROR:", err);
        alert("Error saving student ❌");
      });
  };

  // 🔥 DELETE
  const handleDelete = (id) => {
    API.delete(`/students/${id}`)
      .then(() => {
        alert("Deleted ✅");
        loadStudents();
      })
      .catch((err) => console.log("DELETE ERROR:", err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Management</h2>

      {/* 🔥 FORM */}
      <form onSubmit={handleSubmit}>

        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <input name="college" placeholder="College" value={form.college} onChange={handleChange} />
        <input name="branch" placeholder="Branch" value={form.branch} onChange={handleChange} />
        <input name="yop" placeholder="Year of Passing" value={form.yop} onChange={handleChange} />
        <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
        <input name="gender" placeholder="Gender" value={form.gender} onChange={handleChange} />
        <input name="cgpa" placeholder="CGPA" value={form.cgpa} onChange={handleChange} />

        <button type="submit">Add Student</button>
      </form>

      <br />

      {/* 🔥 TABLE */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>College</th>
            <th>Branch</th>
            <th>YOP</th>
            <th>State</th>
            <th>Gender</th>
            <th>CGPA</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students?.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>{s.college}</td>
              <td>{s.branch}</td>
              <td>{s.yop}</td>
              <td>{s.state}</td>
              <td>{s.gender}</td>
              <td>{s.cgpa}</td>
              <td>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Students;