import { useEffect, useState } from "react";
import API from "../api/api";

export default function CustomerForm({ selectedCustomer, refresh }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedCustomer) {
      setFormData(selectedCustomer);
    }
  }, [selectedCustomer]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      if (selectedCustomer?._id) {
        await API.put(`/customers/${selectedCustomer._id}`, formData);
      } else {
        await API.post("/customers", formData);
      }

      setFormData({ name: "", email: "", phone: "", company: "" });
      refresh();
    } catch (err) {
      setError("Failed to save customer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>{selectedCustomer ? "Edit Customer" : "Add New Customer"}</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="grid">
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
        <input name="company" placeholder="Company" value={formData.company} onChange={handleChange} />

        <button disabled={loading}>
          {loading ? "Saving..." : selectedCustomer ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
}


const styles = {
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
  },
  form: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
  },
  error: {
    background: "#fee2e2",
    color: "#991b1b",
    padding: "10px",
    marginBottom: "10px",
  },
  success: {
    background: "#dcfce7",
    color: "#166534",
    padding: "10px",
    marginBottom: "10px",
  },
};
