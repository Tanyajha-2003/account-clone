import React from "react";

export default function Welcome({ navigate }) {
  return (
    <div className="page welcome-page">
      <div className="welcome-bottom">
        <h2>Welcome to PopX</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

        <button className="primary-btn" onClick={() => navigate("signup")}>
          Create Account
        </button>
        <button className="secondary-btn" onClick={() => navigate("login")}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
