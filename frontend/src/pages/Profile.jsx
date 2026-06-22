import React from 'react';

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="container mt-4">
      <h1>Profile</h1>
      <h4>Full Name: {user?.fullName}</h4>
      <h4>Email: {user?.email}</h4>
      <h4>Role: {user?.role}</h4>
    </div>
  );
};

export default Profile;
