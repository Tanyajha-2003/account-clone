import React from "react";

export default function Login({ navigate }) {
  return (
    <div className="page">
      <h2>Signin to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      <form>
        <label>Email Address</label>
        <input type="email" placeholder="Enter email address" />

        <label>Password</label>
        <input type="password" placeholder="Enter password" />

        <button
          type="button"
          className="primary-btn disabled"
          onClick={() => navigate("account")}
        >
          Login
        </button>
      </form>
    </div>
  );
}
