

import React, { useState } from "react";

function App() {
  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    userPassword: ""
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
      <h2>User Registration Form</h2>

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
        type="password"
        name="userPassword"
        placeholder="Enter Password"
        value={userData.userPassword}
        onChange={handleChange}
      />

      <h3>Current User Data</h3>

      <p>Name: {userData.userName}</p>
      <p>Email: {userData.userEmail}</p>

      <button onClick={() => console.log(userData)}>
        Submit
      </button>

    </div>
  );
}

export default App;
