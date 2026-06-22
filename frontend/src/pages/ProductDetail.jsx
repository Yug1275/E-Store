import React, { useEffect, useState } from "react";
import axiosInstance from "../services/axiosInstance";
import { useParams } from "react-router-dom";

const ProductDetail = () => {

  const { id } = useParams();

  const [product,setProduct] = useState(null);

  const fetchProductDetails = async () => {

      try {

        const response = await axiosInstance.get(`/api/products/product/${id}`);

        setProduct(response.data.productList);

      } catch (error) {

        console.log(error);

      }

  };

  useEffect(() => {fetchProductDetails();}, []);

  return (

    <div className="container mt-5">
      <div className="row">
        <h2>Product Details:</h2>
        <div className="col-md-6">
          <img src={product?.image?.startsWith('http') ? product.image : `${import.meta.env.VITE_API_URL}/upload/${product?.image}`} alt="" className="img-fluid"/>
        </div>

        <div className="col-md-6">
          <h2>{product?.productName}</h2>
          <p>{product?.description}</p>
          <h4>₹ {product?.price}</h4>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
