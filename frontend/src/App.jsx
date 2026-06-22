import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop.jsx'
import Contact from './pages/Contact.jsx'
import About from './pages/About.jsx'
import Navbar from './components/Navbar.jsx'
import Layout from './pages/Layout.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ManageProduct from './pages/ManageProduct.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import ManageCategory from './pages/ManageCategory.jsx'
import AddToCart from './pages/AddToCart.jsx'
import Profile from './pages/Profile.jsx'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ProductDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/add-to-cart" element={<AddToCart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/manage-product" element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageProduct />
            </ProtectedRoute>
          } />
          <Route path="/manage-category" element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageCategory />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
