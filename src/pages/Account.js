import React from "react";

export default function Account() {
  return (
    <div className="account-page">
      {/* Top Header */}
      <div className="account-header">
        <h2>Account Settings</h2>
      </div>

      {/* Content Area */}
      <div className="account-body">
        <div className="profile-card">
          <img
            src="https://randomuser.me/api/portraits/women/50.jpg"
            alt="Profile"
            className="profile-img"
          />
          <div>
            <h3>Marry Doe</h3>
            <p>Marry@Gmail.Com</p>
          </div>
        </div>

        <p className="profile-desc">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}
