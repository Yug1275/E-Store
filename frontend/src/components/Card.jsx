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
    <div className="card m-4 h-100 d-flex flex-column" style={{ width: "14rem" }}>
      {imageUrl && (
        <img
          src={imageUrl}
          className="card-img-top"
          alt=""
          style={{ objectFit: "cover", height: "180px" }}
        />
      )}

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{item.productName || item.title}</h5>

        <p className="card-text text-truncate">
          {item.description || item.brand}
        </p>

        <h6 className="mb-3">₹ {item.price}</h6>

        <div className="mt-auto d-flex gap-2">
          {user?.role !== "admin" && (
            <button
              className="btn btn-primary btn-sm flex-fill"
              onClick={() => handleAddToCart(item._id || item.id)}
            >
              Add To Cart
            </button>
          )}

          <button
            className="btn btn-warning btn-sm flex-fill"
            onClick={() =>
              handleProductDetail(item)
            }
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
