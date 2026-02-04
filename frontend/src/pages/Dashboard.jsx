import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  /* ================= FETCH ================= */
  const fetchCustomers = async () => {
    const res = await API.get("/customers");
    setCustomers(res.data);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  /* ================= ADD / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Name & Email required");
      return;
    }

    if (editingId) {
      // 🔵 PUT (EDIT)
      await API.put(`/customers/${editingId}`, form);
    } else {
      // 🟢 POST (ADD)
      await API.post("/customers", form);
    }

    setForm({ name: "", email: "", phone: "", company: "" });
    setEditingId(null);
    fetchCustomers();
  };

  /* ================= EDIT ================= */
  const editCustomer = (customer) => {
    setEditingId(customer._id);
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company,
    });
  };

  /* ================= DELETE ================= */
  const deleteCustomer = async (id) => {
    if (confirm("Delete this customer?")) {
      await API.delete(`/customers/${id}`);
      fetchCustomers();
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* HEADER */}
        <div style={styles.header}>
          <h1>CRM Dashboard</h1>
          <button style={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>

        {/* FORM */}
        <div style={styles.card}>
          <h2>{editingId ? "Edit Customer" : "Add Customer"}</h2>

          <form style={styles.form} onSubmit={handleSubmit}>
            <input
              placeholder="Customer Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Customer Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <input
              placeholder="Company Name"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />

            <button type="submit" style={styles.primaryBtn}>
              {editingId ? "Update Customer" : "Add Customer"}
            </button>
          </form>
        </div>

        {/* TABLE */}
        <div style={styles.card}>
          <h2 style={{ textAlign: "center" }}>Customer List</h2>

          <table style={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((c) => (
                <tr key={c._id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.company}</td>
                  <td>
                    <button
                      style={styles.editBtn}
                      onClick={() => editCustomer(c)}
                    >
                      Edit
                    </button>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => deleteCustomer(c._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


const styles = {
  page: {
    height: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    padding: "40px",
  },

  container: {
    width: "100%",
    maxWidth: "1000px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#fff",
    marginBottom: "30px",
  },

  logoutBtn: {
    padding: "10px 16px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  card: {
    background: "#fff",
    borderRadius: "14px",
    padding: "25px",
    marginBottom: "25px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
  },

  form: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
    marginTop: "15px",
  },

  primaryBtn: {
    gridColumn: "span 2",
    padding: "12px",
    background: "#6366f1",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },

  tableWrapper: {
    overflowX: "auto",
    marginTop: "15px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "center",
  },

  editBtn: {
    padding: "6px 10px",
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    marginRight: "6px",
    cursor: "pointer",
  },

  deleteBtn: {
    padding: "6px 10px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

