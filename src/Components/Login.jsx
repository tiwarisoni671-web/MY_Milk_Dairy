import React, { useState } from "react";

function LoginForm() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!loginData.email || !loginData.password) {
      alert("Please enter email and password");
      return;
    }

    console.log("Login Data:", loginData);
    alert("Login Successful ✅");
  };

  return (
    <div style={{ maxWidth: "350px", margin: "auto" }}>
      <h2>Login Page</h2>

      <form onSubmit={handleSubmit}>
        
        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={loginData.email}
          onChange={handleChange}
        />
        <br /><br />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={loginData.password}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginForm;