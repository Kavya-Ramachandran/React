import React from "react";

function UserDropdown({ username, email, onLogout }) {
  return (
    <div className="user-dropdown">
      <p><strong>{username}</strong></p>
      {email && <p>{email}</p>}
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    </div>
  );
}

export default UserDropdown;
