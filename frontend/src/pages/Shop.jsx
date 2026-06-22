import React, { useEffect, useState } from "react";
import axiosInstance from "../services/axiosInstance";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";

const Shop = () => {

  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const handleProductDetail = (item) => {
    navigate(`/shop/${item._id}`);
  };

  const handleAddToCart = async (productId) => {
    try {
      const response = await axiosInstance.post(
        "/api/cart/add-to-cart",
        {
          productId,
          quantity: 1,
        }
      );
      alert(response.data.message);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message);
    }
  };

  const fetchProducts = async () => {
    try {

      const response = await axiosInstance.get(
        "/api/products/list-product"
      );

      setProducts(response.data.products);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container d-flex flex-wrap">

      {
        products.map((item) => (
          <Card
            key={item._id || item.id}
            item={item}
            handleProductDetail={handleProductDetail}
            handleAddToCart={handleAddToCart}
          />
        ))
      }

    </div>
  );
};

export default Shop;
