
import React, { useState } from "react";

function UserForm() {
  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    userAge: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div>
      <h2>User Details Form</h2>

      <input
        type="text"
        name="userName"
        placeholder="Enter Name"
        value={userData.userName}
        onChange={handleChange}
      />

      <input
        type="email"
        name="userEmail"
        placeholder="Enter Email"
        value={userData.userEmail}
        onChange={handleChange}
      />


      <input
        type="number"
        name="userAge"
        placeholder="Enter Age"
        value={userData.userAge}
        onChange={handleChange}
      />

      <h3>User Details</h3>

      <p>Name: {userData.userName}</p>
      <p>Email: {userData.userEmail}</p>
      <p>Age: {userData.userAge}</p>

    </div>
  );
}

export default UserForm;
