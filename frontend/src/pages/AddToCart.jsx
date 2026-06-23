import React, { useEffect, useState } from 'react';
import axiosInstance from '../services/axiosInstance';

const AddToCart = () => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
    try {
      const response = await axiosInstance.get("/api/cart/get-cart");
      setCartItems(response.data.cartItems);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId, quantity) => {
    try {
      await axiosInstance.put("/api/cart/update-quantity", {
        productId,
        quantity,
      });
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const removeItem = async (productId) => {
    try {
      await axiosInstance.delete(`/api/cart/remove-item/${productId}`);
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const removeAll = async () => {
    try {
      await axiosInstance.delete("/api/cart/clear-cart");
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const totalAmount = cartItems.reduce(
    (total, item) => total + (item.product.price * item.quantity),
    0
  );

  const payment = async () => {
    try {
      const response = await axiosInstance.post("/api/order/create-order", {
        amount: totalAmount,
      });

      const { orderId, amount, currency } = response.data;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount,
        currency,
        name: "E-Commerce Store",
        order_id: orderId,
        config: {
          display: {
            blocks: {
              upi: {
                name: "Pay via UPI",
                instruments: [
                  {
                    method: "upi"
                  }
                ]
              },
            },
            sequence: ["block.upi"],
            preferences: {
              show_default_blocks: true
            }
          }
        },
        handler: async (response) => {
          await axiosInstance.post("/api/order/verify-order", {
            orderId,
            paymentId: response.razorpay_payment_id,
            amount: totalAmount,
            cartItems,
          });
          alert("Payment Successful");
          await removeAll();
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className='text-center mb-4'>Add To Cart</h1>
      <div className="row">
        <div className="col-md-8">
          {cartItems.map((item) => (
            <div key={item._id} className="card mb-3 p-3 shadow-sm" style={{ borderRadius: "15px", border: "1px solid #777" }}>
              <div className="d-flex align-items-center">
                <img
                  src={item.product.image?.startsWith('http') ? item.product.image : `${import.meta.env.VITE_API_URL}/upload/${item.product.image}`}
                  alt=""
                  style={{ width: "150px", height: "150px", objectFit: "contain", marginRight: "30px" }}
                />
                <div className="flex-grow-1">
                  <p className="mb-2">Product Name: {item.product.productName}</p>
                  <p className="mb-2">Description: {item.product.description}</p>
                  <p className="mb-2">Category: {item.product?.categories?.categoryName}</p>
                  <p className="mb-2">Price: ₹ {item.product.price}</p>
                  <div className="d-flex align-items-center mt-2">
                    <span className="me-2">Quantity:</span>
                    <button className="btn btn-outline-dark btn-sm rounded-0 px-2 py-0" onClick={() => updateQuantity(item.product._id, item.quantity - 1)}>-</button>
                    <span className="mx-3">{item.quantity}</span>
                    <button className="btn btn-outline-dark btn-sm rounded-0 px-2 py-0" onClick={() => updateQuantity(item.product._id, item.quantity + 1)}>+</button>
                  </div>
                  <p className="mb-2 mt-2">Product Total: ₹ {item.product.price * item.quantity}</p>
                  <button
                    style={{ background: "none", border: "none", padding: 0, marginTop: "10px", color: "red", fontWeight: "bold" }}
                    onClick={() => removeItem(item.product._id)}
                  >
                    🗑️ Remove Item
                  </button>
                </div>
              </div>
            </div>
          ))}
          {cartItems.length === 0 && <p>Your cart is empty.</p>}
        </div>
        <div className="col-md-4">
          <div className="card p-4 shadow-sm" style={{ borderRadius: "15px", border: "1px solid #777" }}>
            <h2 className="mb-4">Summary</h2>
            <p className="fs-5">Total Amount: ₹ {totalAmount}</p>
            <button className="btn btn-primary mb-3" onClick={() => payment()}>Pay Now</button>
            <button className="btn btn-danger" onClick={removeAll}>Remove All</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddToCart;
