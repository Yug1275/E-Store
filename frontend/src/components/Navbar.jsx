import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {

    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleSignUp = () => {
        navigate('/register');
    }

    const handleSignIn = () => {
        navigate('/login');
    }

    const handleLogout = () => {
        logout();
        navigate('/login');
    }
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Navbar</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="">Home</Link>
                            </li>
                            {isAuthenticated && user?.role === "admin" && (
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/manage-product">Manage Product</Link>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/manage-category">Manage Category</NavLink>
                                    </li>
                                </>
                            )}
                            {isAuthenticated && user?.role === "user" && (
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/shop">Shop</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/about">About</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/contact">Contact</Link>
                                    </li>
                                </>
                            )}
                        </ul>

                        {
                            isAuthenticated ?
                                <div className="d-flex gap-3 align-items-center">

                                    <Link to="/profile">
                                        <img 
                                            src={user?.profileImage ? user.profileImage : "/profile.svg"} 
                                            alt="Profile" 
                                            style={{ width: "35px", height: "35px", borderRadius: "50%", objectFit: "cover" }} 
                                        />
                                    </Link>
                                    {user?.role !== "admin" && (
                                        <Link to="/add-to-cart">
                                            <img src="/cart.svg" alt="Cart" style={{ width: "35px", height: "35px" }} />
                                        </Link>
                                    )}
                                    
                                    <button className="btn btn-danger" type="submit" onClick={handleLogout}>Log out</button>
                                </div>
                                :
                                <>
                                    <button className="btn btn-outline-success me-2" type="submit" onClick={handleSignUp}>Sign Up</button>
                                    <button className="btn btn-success" type="submit" onClick={handleSignIn}>Sign in</button>
                                </>
                        }

                        
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
