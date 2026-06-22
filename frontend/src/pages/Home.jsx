import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {

  const [hello, setHello] = useState("");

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

  return (
    <div className="container-fluid p-0">
    
      <div className="d-flex align-items-center">
        <div className="col-6 align-self-center p-5">
          {hello && <h1>{hello}</h1>}
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Vestibulum ante ipsum primis in faucibus.
          </p>
          <button className="btn btn-primary">Shop Now</button>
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
