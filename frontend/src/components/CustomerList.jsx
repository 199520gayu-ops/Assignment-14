import API from "../api/api";

export default function CustomerList({ customers, onEdit, refresh }) {
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?")) return;

    await API.delete(`/customers/${id}`);
    refresh();
  };

  return (
    <div className="card">
      <h2>Customer List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th><th>Company</th><th>Actions</th>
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
                <button onClick={() => onEdit(c)} className="edit">Edit</button>
                <button onClick={() => handleDelete(c._id)} className="delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

