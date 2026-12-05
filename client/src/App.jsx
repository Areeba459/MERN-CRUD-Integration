import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "https://mern-crud-integration-swart.vercel.app/api/users";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(API);
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, { name, email });
      } else {
        await axios.post(API, { name, email });
      }

      setName("");
      setEmail("");
      setEditId(null);
      fetchUsers();
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchUsers();
    } catch (error) {
      alert("Delete failed!");
    }
  };

  return (
    <div className="container">
      <h1>MERN CRUD Application</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          placeholder="Enter Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          {editId ? "Update User" : "Add User"}
        </button>
      </form>

      <h2>User List</h2>

      {users.map((user) => (
        <div className="user" key={user._id}>
          <span>{user.name} | {user.email}</span>

          <button onClick={() => handleEdit(user)}>Edit</button>

          <button onClick={() => handleDelete(user._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;