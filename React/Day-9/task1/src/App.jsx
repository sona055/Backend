
import React, { useState } from "react";

function Task1() {

  const [users, setUsers] = useState([
    { id: 1, name: "Arun", age: 22, email: "arun@gmail.com" },
    { id: 2, name: "Priya", age: 21, email: "priya@gmail.com" },
    { id: 3, name: "Kumar", age: 23, email: "kumar@gmail.com" }
  ]);

  const [editId, setEditId] = useState(null);

  const [editedUser, setEditedUser] = useState({
    name: "",
    age: "",
    email: ""
  });

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditedUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Edit
  const handleEdit = (user) => {
    setEditId(user.id);
    setEditedUser({ ...user });
  };

  // Add and Save
  const handleSubmit = () => {

    if (!editedUser.name || !editedUser.age || !editedUser.email) {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {

      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === editId
            ? { ...user, ...editedUser }
            : user
        )
      );

      setEditId(null);

    } else {

      setUsers(prevUsers => [
        ...prevUsers,
        {
          ...editedUser,
          id: Date.now()
        }
      ]);

    }

    setEditedUser({
      name: "",
      age: "",
      email: ""
    });
  };

  // Cancel
  const handleCancel = () => {
    setEditId(null);

    setEditedUser({
      name: "",
      age: "",
      email: ""
    });
  };

  // Delete
  const handleDelete = (id) => {
    setUsers(prevUsers =>
      prevUsers.filter(user => user.id !== id)
    );

    if (editId === id) {
      handleCancel();
    }
  };

  return (
    <div>
      <h2>User Management</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={editedUser.name}
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Enter Age"
        value={editedUser.age}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={editedUser.email}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        {editId !== null ? "Update" : "Add User"}
      </button>

      {editId !== null && (
        <button onClick={handleCancel}>
          Cancel
        </button>
      )}


      <h3>User List</h3>

      {users.map(user => (
        <div key={user.id}>

          <h4>{user.name}</h4>
          <p>Age: {user.age}</p>
          <p>Email: {user.email}</p>

          <button onClick={() => handleEdit(user)}>
            Edit
          </button>

          <button onClick={() => handleDelete(user.id)}>
            Delete
          </button>

         
        </div>
      ))}

    </div>
  );
}

export default Task1;
