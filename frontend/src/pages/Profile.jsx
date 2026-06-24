import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../services/axiosInstance';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);

  const [formData, setFormData] = useState({
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
  });

  const [otpSent, setOtpSent] = useState(false);
  const [passData, setPassData] = useState({
    otp: "",
    newPassword: "",
  });

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append("image", file);

    try {
      setLoading(true);
      const response = await axiosInstance.post("/api/user/upload-profile-image", data, {
        headers: { "Content-Type": "multipart/form-data" }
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

  const removeProfileImage = async () => {
    if (!window.confirm("Are you sure you want to remove your profile image?")) return;
    try {
      setLoading(true);
      const response = await axiosInstance.delete("/api/user/remove-profile-image");
      updateUser(response.data.user);
      alert("Profile image removed successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to remove profile image");
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axiosInstance.put("/api/user/update-profile", formData);
      updateUser(response.data.user);
      setEditMode(false);
      alert("Profile updated successfully");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.post("/api/user/forgot-password", { email: user.email });
      alert(response.data.message);
      setOtpSent(true);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axiosInstance.post("/api/user/reset-password", { 
        email: user.email, 
        otp: passData.otp, 
        newPassword: passData.newPassword 
      });
      alert("Password changed successfully");
      setPasswordMode(false);
      setOtpSent(false);
      setPassData({ otp: "", newPassword: "" });
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="container mt-5 text-center">Loading...</div>;

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow-sm p-4" style={{ width: "450px", borderRadius: "20px" }}>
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
                right: "20px",
                background: "#0d6efd",
                color: "white",
                borderRadius: "50%",
                width: "35px",
                height: "35px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
              }}
              title="Change Image"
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

            {user.profileImage && (
              <button
                onClick={removeProfileImage}
                disabled={loading}
                style={{
                  position: "absolute",
                  bottom: "5px",
                  left: "20px",
                  background: "#dc3545",
                  color: "white",
                  borderRadius: "50%",
                  width: "35px",
                  height: "35px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  border: "none",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
                }}
                title="Remove Image"
              >
                🗑️
              </button>
            )}
          </div>
        </div>

        <div className="text-center mb-3">
          <h4 className="fw-bold">{user.fullName}</h4>
          <span className="badge bg-primary px-3 py-2 text-capitalize mb-3">{user.role}</span>
        </div>

        {!editMode && !passwordMode && (
          <div>
            <p className="text-muted mb-1"><strong>Email:</strong> {user.email}</p>
            {user.phoneNumber && <p className="text-muted mb-3"><strong>Phone:</strong> {user.phoneNumber}</p>}
            
            <div className="d-flex gap-2 justify-content-center mt-4">
              <button className="btn btn-outline-primary" onClick={() => setEditMode(true)}>Edit Details</button>
              <button className="btn btn-outline-secondary" onClick={() => setPasswordMode(true)}>Change Password</button>
            </div>
          </div>
        )}

        {editMode && (
          <form onSubmit={handleProfileUpdate}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input type="text" className="form-control" value={formData.phoneNumber} onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})} required />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary flex-grow-1" disabled={loading}>Save</button>
              <button type="button" className="btn btn-secondary flex-grow-1" onClick={() => setEditMode(false)} disabled={loading}>Cancel</button>
            </div>
          </form>
        )}

        {passwordMode && (
          <div>
            {!otpSent ? (
              <div className="text-center">
                <p>To change your password, we'll send an OTP to your email:<br/><strong>{user.email}</strong></p>
                <div className="d-flex gap-2">
                  <button type="button" className="btn btn-primary flex-grow-1" onClick={handleSendOtp} disabled={loading}>Send OTP</button>
                  <button type="button" className="btn btn-secondary flex-grow-1" onClick={() => setPasswordMode(false)} disabled={loading}>Cancel</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleChangePassword}>
                <div className="mb-3">
                  <label className="form-label">OTP</label>
                  <input type="text" className="form-control" value={passData.otp} onChange={(e) => setPassData({...passData, otp: e.target.value})} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">New Password</label>
                  <input type="password" className="form-control" value={passData.newPassword} onChange={(e) => setPassData({...passData, newPassword: e.target.value})} required />
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary flex-grow-1" disabled={loading}>Update</button>
                  <button type="button" className="btn btn-secondary flex-grow-1" onClick={() => { setPasswordMode(false); setOtpSent(false); }} disabled={loading}>Cancel</button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;
