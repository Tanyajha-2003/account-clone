import React from "react";

export default function Signup({ navigate }) {
  return (
    <div className="page">
      <h2>Create your PopX account</h2>
      <form>
        <label>Full Name*</label>
        <input type="text" placeholder="Enter full name" />

        <label>Phone number*</label>
        <input type="text" placeholder="Enter phone number" />

        <label>Email address*</label>
        <input type="email" placeholder="Enter email address" />

        <label>Password*</label>
        <input type="password" placeholder="Enter password" />

        <label>Company name</label>
        <input type="text" placeholder="Enter company name" />

        <label>Are you an Agency?*</label>
        <div className="radio-group">
          <label>
            <input type="radio" name="agency" defaultChecked /> Yes
          </label>
          <label>
            <input type="radio" name="agency" /> No
          </label>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() => navigate("account")}
        >
          Create Account
        </button>
      </form>
    </div>
  );
}
