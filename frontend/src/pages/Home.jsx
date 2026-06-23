import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Dashboard from './Dashboard';

const Home = () => {

  const [hello, setHello] = useState("");
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const fetchHello = async () => {
    try {
      const response = await axios.get(import.meta.env.VITE_API_URL);
      setHello(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHello();
  }, []);
  
  const handleShopNow = () => {
    if (isAuthenticated) {
      navigate('/shop');
    } else {
      navigate('/login');
    }
  };
  
  if (isAuthenticated && user?.role === "admin") {
    return <Dashboard />;
  }

  return (
    <div className="container-fluid p-0">
    
      <div className="d-flex align-items-center">
        <div className="col-6 align-self-center p-5">
          {hello && <h1>{hello}{user ? ` ${user.fullName}` : ''}</h1>}
          <p>
            Discover the latest trends and elevate your wardrobe with our exclusive collection. From everyday essentials to statement pieces, we offer high-quality clothing and accessories designed to make you look and feel your best. Shop now and define your unique style!
          </p>
          <button className="btn btn-primary" onClick={handleShopNow}>Shop Now</button>
        </div>

        <div className="col-6 d-flex justify-content-center">
          <img
            className="img-fluid"
            src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-f-9.webp"
            alt="Hero Fashion"
            style={{ maxHeight: "75vh", objectFit: "contain" }}
          />
        </div>
      </div>

    </div>
  );
};

export default Home;
