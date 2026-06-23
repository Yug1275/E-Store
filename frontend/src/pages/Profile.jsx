import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../services/axiosInstance';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);
      const response = await axiosInstance.post("/api/user/upload-profile-image", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        }
      });
      
      updateUser(response.data.user);
      alert("Profile image updated successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to update profile image");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="container mt-5 text-center">Loading...</div>;

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow-sm p-4" style={{ width: "400px", borderRadius: "20px" }}>
        <h2 className="text-center mb-4">My Profile</h2>
        
        <div className="d-flex justify-content-center mb-4 position-relative">
          <div style={{ position: "relative", width: "150px", height: "150px" }}>
            <img 
              src={user.profileImage ? user.profileImage : "/profile.svg"} 
              alt="Profile" 
              style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", border: "3px solid #eee" }}
            />
            
            <label 
              htmlFor="profileImageInput" 
              style={{
                position: "absolute",
                bottom: "5px",
                right: "5px",
                background: "#0d6efd",
                color: "white",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
              }}
            >
              {loading ? "..." : "📷"}
            </label>
            <input 
              type="file" 
              id="profileImageInput" 
              style={{ display: "none" }} 
              accept="image/*"
              onChange={handleImageChange}
              disabled={loading}
            />
          </div>
        </div>

        <div className="text-center">
          <h4 className="fw-bold">{user.fullName}</h4>
          <p className="text-muted mb-1">{user.email}</p>
          {user.phoneNumber && <p className="text-muted mb-3">{user.phoneNumber}</p>}
          <span className="badge bg-primary px-3 py-2 text-capitalize">{user.role}</span>
        </div>
      </div>
    </div>
  );
};

export default Profile;
