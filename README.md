# E-Store 🛒

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Project-blue?style=for-the-badge&logo=vercel)](https://e-store-internship-project.vercel.app/)

A full-stack, fully functional E-Commerce web application built using the **MERN** stack (MongoDB, Express.js, React, Node.js). 

> **Note:** This project was developed as part of my **Internship Program**, aimed at building a robust, production-ready web application with modern industry standards.

---

## 🌟 Features

### For Users
- **Authentication:** Secure user registration and login using JWT (JSON Web Tokens).
- **Product Browsing:** View detailed product descriptions, categories, and dynamic images.
- **Shopping Cart:** Add/remove items to the cart and easily manage quantities.
- **Secure Checkout:** Integrated with the **Razorpay** payment gateway for processing live online transactions securely.

### For Administrators
- **Admin Dashboard:** Exclusive access for Admin users.
- **Manage Categories:** Add, edit, or delete product categories dynamically.
- **Manage Products:** Full CRUD (Create, Read, Update, Delete) capabilities for all products in the store.
- **Cloud Media Storage:** Uses **Cloudinary** for seamless and persistent cloud-based image hosting.

---

## 🛠️ Technology Stack

- **Frontend:** React.js, Vite, Bootstrap, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **Authentication:** bcrypt (password hashing), JWT (session handling)
- **File Storage:** Cloudinary (via multer-storage-cloudinary)
- **Payment Gateway:** Razorpay
- **Deployment:** Vercel (both Frontend and Serverless Backend)

---

## 🚀 Live Demo

You can view the live project deployed on Vercel here:  
**[https://e-store-internship-project.vercel.app/](https://e-store-internship-project.vercel.app/)**

---

## 💻 Local Setup Instructions

If you wish to run this project locally, follow these steps:

### Prerequisites
- Node.js installed
- MongoDB URI
- Razorpay API Keys
- Cloudinary API Keys

### 1. Clone the repository
```bash
git clone https://github.com/Yug1275/E-Store.git
cd E-Store
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```
Run the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```
Create a `.env` file in the `frontend` folder:
```env
VITE_RAZORPAY_KEY=your_razorpay_key_id
VITE_API_URL=http://localhost:3000
```
Run the frontend development server:
```bash
npm run dev
```

---

## 📜 Acknowledgements

This project was built during my internship to gain hands-on experience with full-stack web development, payment integrations, cloud storage, and serverless deployment architectures.
