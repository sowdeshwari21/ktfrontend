import { useEffect, useState } from "react";
import API from "../services/api";

const Payments = () => {
  const [payments, setPayments] = useState([]);

  const [form, setForm] = useState({
    amount: "",
    paymentdate: "",
    status: "",
    enrollmentId: ""
  });

  const [editId, setEditId] = useState(null);

  // ✅ LOAD DATA
  const loadPayments = async () => {
    try {
      const res = await API.get("/payments");

      console.log("PAYMENTS:", res.data);

      setPayments(res.data.data || []);
    } catch (err) {
      console.log("GET ERROR:", err);
    }
  };

  useEffect(() => {
    loadPayments();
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

    if (!form.amount || !form.paymentdate || !form.status || !form.enrollmentId) {
      alert("All fields required ⚠️");
      return;
    }

    const data = {
      amount: Number(form.amount),
      paymentdate: form.paymentdate,
      status: form.status,
      enrollment: { enrid: Number(form.enrollmentId) }
    };

    try {
      if (editId === null) {
        await API.post("/payments", data);
        alert("Payment Added ✅");
      } else {
        await API.put(`/payments/${editId}`, data);
        alert("Payment Updated ✅");
        setEditId(null);
      }

      resetForm();
      loadPayments();
    } catch (err) {
      console.log("SAVE ERROR:", err);
    }
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    try {
      await API.delete(`/payments/${id}`);
      alert("Deleted ✅");
      loadPayments();
    } catch (err) {
      console.log("DELETE ERROR:", err);
    }
  };

  // ✅ EDIT
  const handleEdit = (p) => {
    setForm({
      amount: p.amount,
      paymentdate: p.paymentdate,
      status: p.status,
      enrollmentId: p.enrollment?.enrid || ""
    });

    setEditId(p.id);
  };

  // ✅ RESET
  const resetForm = () => {
    setForm({
      amount: "",
      paymentdate: "",
      status: "",
      enrollmentId: ""
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payment Management</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} />
        <input name="paymentdate" placeholder="Payment Date" value={form.paymentdate} onChange={handleChange} />
        <input name="status" placeholder="Status" value={form.status} onChange={handleChange} />
        <input name="enrollmentId" placeholder="Enrollment ID" value={form.enrollmentId} onChange={handleChange} />

        <button type="submit">
          {editId ? "Update Payment" : "Add Payment"}
        </button>
      </form>

      <br />

      {/* TABLE */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
            <th>Enrollment</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {payments.length > 0 ? (
            payments.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.amount}</td>
                <td>{p.paymentdate}</td>
                <td>{p.status}</td>
                <td>{p.enrollment?.enrid}</td>
                <td>
                  <button onClick={() => handleEdit(p)}>Edit</button>
                  <button onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No Payments Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Payments;