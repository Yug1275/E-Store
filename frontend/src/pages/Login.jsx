import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';
import { useAuth } from '../context/AuthContext';

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    const loginUser = async () => {
      try {

        const response = await axiosInstance.post(
          "/login",
          {
            email,
            password,
          }
        );

        console.log(response.data);

        alert(response.data.message);

        if (response.status === 200) {
            login(response.data.user, response.data.token);
            navigate("/");
        }

      } catch (error) {

        alert(
          error.response?.data?.message || "Login failed"
        );

      }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Email:====>", email);
        console.log("Password:====>", password);

        await loginUser();
    }

    const handleSendOtp = async () => {
        if (!email) {
            alert("Please enter an email address");
            return;
        }
        try {
            const response = await axiosInstance.post("/api/user/forgot-password", { email });
            alert(response.data.message);
            setOtpSent(true);
        } catch (error) {
            alert(error.response?.data?.message || "Failed to send OTP");
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        try {
            const response = await axiosInstance.post("/api/user/reset-password", { email, otp, newPassword });
            alert(response.data.message);
            setForgotPasswordMode(false);
            setOtpSent(false);
            setOtp("");
            setNewPassword("");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to reset password");
        }
    };

    return (
        <>

            <div className="container d-flex justify-content-center align-items-center">

                <div className="col-6 mt-5" style={{
                    border: "1px solid",
                    padding: "60px",
                    borderRadius: "35px"
                }}>
                    <h1 className="text-center">{forgotPasswordMode ? "Forgot Password" : "Login"}</h1>
                    
                    {!forgotPasswordMode ? (
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                                <input type="email" className="form-control" onChange={(e) => setEmail(e.target.value)} value={email} />
                                <div className="form-text">We'll never share your email with anyone else.</div>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                                <input type="password" className="form-control" onChange={(e) => setPassword(e.target.value)} value={password} />
                            </div>
                            <div className="mt-3 mb-3">
                                <a href="#" onClick={(e) => { e.preventDefault(); setForgotPasswordMode(true); }}>Forgot Password?</a>
                            </div>

                            <button type="submit" className="btn btn-primary">Submit</button>
                            
                        </form>
                    ) : (
                        <div>
                            {!otpSent ? (
                                <div>
                                    <div className="mb-3">
                                        <label className="form-label">Email address</label>
                                        <input type="email" className="form-control" onChange={(e) => setEmail(e.target.value)} value={email} />
                                    </div>
                                    <button type="button" className="btn btn-primary" onClick={handleSendOtp}>Send OTP</button>
                                    <div className="mt-3">
                                        <a href="#" onClick={(e) => { e.preventDefault(); setForgotPasswordMode(false); }}>Back to Login</a>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleResetPassword}>
                                    <div className="mb-3">
                                        <label className="form-label">OTP</label>
                                        <input type="text" className="form-control" onChange={(e) => setOtp(e.target.value)} value={otp} required />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">New Password</label>
                                        <input type="password" className="form-control" onChange={(e) => setNewPassword(e.target.value)} value={newPassword} required />
                                    </div>
                                    <button type="submit" className="btn btn-primary">Reset Password</button>
                                    <div className="mt-3">
                                        <a href="#" onClick={(e) => { e.preventDefault(); setForgotPasswordMode(false); setOtpSent(false); }}>Cancel</a>
                                    </div>
                                </form>
                            )}
                        </div>
                    )}

                </div>

            </div>

        </>
    )
}

export default Login
