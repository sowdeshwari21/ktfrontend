import { useEffect, useState } from "react";
import API from "../services/api";

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    experience: ""
  });

  // 🔥 LOAD DATA
  const loadTrainers = () => {
    API.get("/trainer")   // ✅ FIXED
      .then((res) => {
        console.log("GET RESPONSE:", res.data);
        setTrainers(res.data.data);
      })
      .catch((err) => console.log("GET ERROR:", err));
  };

  useEffect(() => {
    loadTrainers();
  }, []);

  // 🔥 HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 HANDLE SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("FORM DATA:", form);

    API.post("/trainer", {   // ✅ FIXED
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: form.subject,
      experience: Number(form.experience)
    })
      .then((res) => {
        console.log("POST RESPONSE:", res.data);
        alert("Trainer Saved ✅");

        setForm({
          name: "",
          email: "",
          phone: "",
          subject: "",
          experience: ""
        });

        loadTrainers();
      })
      .catch((err) => {
        console.log("POST ERROR:", err);
        alert("Error while saving ❌");
      });
  };

  // 🔥 DELETE
  const handleDelete = (id) => {
    API.delete(`/trainer/${id}`)   // ✅ FIXED
      .then(() => {
        alert("Deleted ✅");
        loadTrainers();
      })
      .catch((err) => console.log("DELETE ERROR:", err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Trainer Management</h2>

      {/* 🔥 FORM */}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <input
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
        />

        <input
          name="experience"
          placeholder="Experience (years)"
          value={form.experience}
          onChange={handleChange}
        />

        <button type="submit">Add Trainer</button>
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
            <th>Subject</th>
            <th>Experience</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {trainers?.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.name}</td>
              <td>{t.email}</td>
              <td>{t.phone}</td>
              <td>{t.subject}</td>
              <td>{t.experience}</td>
              <td>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Trainers;