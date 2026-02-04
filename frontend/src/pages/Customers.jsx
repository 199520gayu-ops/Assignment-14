import { useEffect, useState } from "react";
import API from "../api";
import CustomerForm from "../components/CustomerForm";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Fetch all customers
  const fetchCustomers = async () => {
    const res = await API.get("/customers");
    setCustomers(res.data);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Delete customer
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    await API.delete(`/customers/${id}`);
    fetchCustomers();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>CRM Dashboard</h1>

      <CustomerForm
        selectedCustomer={selectedCustomer}
        setSelectedCustomer={setSelectedCustomer}
        refreshCustomers={fetchCustomers}
      />

      <table border="1" cellPadding="10" width="100%">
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
                <button onClick={() => setSelectedCustomer(c)}>
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(c._id)}
                  style={{ marginLeft: "8px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {customers.length === 0 && (
            <tr>
              <td colSpan="5">No customers found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
