import { useEffect, useState } from "react";
import API from "../services/api";

const Employees = () => {
  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    experience: ""
  });

  const [editId, setEditId] = useState(null);

  // ✅ LOAD DATA
  const loadEmployees = async () => {
    try {
      const res = await API.get("/employees");

      console.log("FULL RESPONSE:", res.data);
      console.log("EMPLOYEE ARRAY:", res.data.data);

      // ✅ FIXED: correct data extraction
      setEmployees(res.data.data || []);
    } catch (err) {
      console.log("GET ERROR:", err);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  // ✅ HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ✅ ADD / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.role || !form.experience) {
      alert("All fields required ⚠️");
      return;
    }

    const data = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      role: form.role,
      experience: Number(form.experience)
    };

    try {
      if (editId === null) {
        await API.post("/employees", data);
        alert("Employee Added ✅");
      } else {
        await API.put(`/employees/${editId}`, data);
        alert("Employee Updated ✅");
        setEditId(null);
      }

      resetForm();
      loadEmployees();
    } catch (err) {
      console.log("SAVE ERROR:", err);
    }
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    try {
      await API.delete(`/employees/${id}`);
      alert("Deleted ✅");
      loadEmployees();
    } catch (err) {
      console.log("DELETE ERROR:", err);
    }
  };

  // ✅ EDIT
  const handleEdit = (emp) => {
    setForm({
      name: emp.name || "",
      email: emp.email || "",
      phone: emp.phone || "",
      role: emp.role || "",
      experience: emp.experience || ""
    });

    setEditId(emp.id || emp._id);
  };

  // ✅ RESET
  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      role: "",
      experience: ""
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Management</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <input name="role" placeholder="Role" value={form.role} onChange={handleChange} />
        <input name="experience" placeholder="Experience" value={form.experience} onChange={handleChange} />

        <button type="submit">
          {editId ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      <br />

      {/* TABLE */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Experience</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees && employees.length > 0 ? (
            employees.map((e) => (
              <tr key={e.id || e._id}>
                <td>{e.id || e._id}</td>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.phone}</td>
                <td>{e.role}</td>
                <td>{e.experience}</td>
                <td>
                  <button onClick={() => handleEdit(e)}>Edit</button>
                  <button onClick={() => handleDelete(e.id || e._id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No Employees Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Employees;