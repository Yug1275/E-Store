import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';
import { useAuth } from '../context/AuthContext';

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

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
          error.response.data.message
        );

      }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Email:====>", email);
        console.log("Password:====>", password);

        await loginUser();
    }

    return (
        <>

            <div className="container d-flex justify-content-center align-items-center">

                <div className="col-6 mt-5" style={{
                    border: "1px solid",
                    padding: "60px",
                    borderRadius: "35px"
                }}>
                    <h1 className="text-center">Login</h1>
                    <form onSubmit={handleSubmit}>
                        <div class="mb-3">
                            <label for="exampleInputEmail1" class="form-label">Email address</label>
                            <input type="email" class="form-control" onChange={(e) => setEmail(e.target.value)} />
                            <div class="form-text">We'll never share your email with anyone else.</div>
                        </div>
                        <div class="mb-3">
                            <label for="exampleInputPassword1" class="form-label">Password</label>
                            <input type="password" class="form-control" onChange={(e) => setPassword(e.target.value)} />
                        </div>

                        <button type="submit" class="btn btn-primary">Submit</button>
                    </form>

                </div>

            </div>

        </>
    )
}

export default Login
