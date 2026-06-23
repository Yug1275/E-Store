import React from 'react';
import { useAuth } from '../context/AuthContext';

const Card = ({ item, handleProductDetail, handleAddToCart }) => {
  const { user } = useAuth();
  const imageUrl = item.image
    ? (item.image.startsWith('http')
        ? item.image
        : item.image.startsWith('upload')
        ? `${import.meta.env.VITE_API_URL}/${item.image.replace(/\\/g, '/')}`
        : `${import.meta.env.VITE_API_URL}/upload/${item.image}`
      )
    : (item.images && item.images[0] ? item.images[0] : '');

  return (
    <div className="card m-4" style={{ width: "12rem" }}>
      {imageUrl && (
        <img
          src={imageUrl}
          className="card-img-top"
          alt=""
        />
      )}

      <div className="card-body">
        <h5 className="card-title">{item.productName || item.title}</h5>

        <p className="card-text">
          {item.description || item.brand}
        </p>

        <h6>₹ {item.price}</h6>

        {user?.role !== "admin" && (
          <button
            className="btn btn-primary"
            onClick={() => handleAddToCart(item._id || item.id)}
          >
            Add To Cart
          </button>
        )}

        <button
          className="btn btn-warning ms-2"
          onClick={() =>
            handleProductDetail(item)
          }
        >
          View
        </button>
      </div>
    </div>
  );
};

export default Card;
