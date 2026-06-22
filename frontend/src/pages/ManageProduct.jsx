import React, { useState, useEffect, useRef } from 'react';
import axiosInstance from '../services/axiosInstance';

const ManageProduct = () => {
    const [formData, setFormData] = useState({
        productName: "",
        image: null,
        description: "",
        price: "",
        categories: "",
    });

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [editId, setEditId] = useState(null);
    const fileInputRef = useRef(null);

    const handleEdit = (product) => {
        setEditId(product._id);
        setFormData({
            productName: product.productName,
            image: null,
            description: product.description,
            price: product.price,
            categories: product.categories?._id || product.categories || "",
        });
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

    const fetchCategories = async () => {
        try {
            const response = await axiosInstance.get(
                "/api/category/list-category"
            );
            setCategories(response.data.categories);
        } catch (error) {
            console.log(error);
        }
    };

    const getImageUrl = (image) => {
        if (!image) return '';
        if (image.startsWith('http')) return image;
        return image.startsWith('upload')
            ? `${import.meta.env.VITE_API_URL}/${image.replace(/\\/g, '/')}`
            : `${import.meta.env.VITE_API_URL}/upload/${image}`;
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const form = new FormData();
            form.append("productName", formData.productName);
            form.append("image", formData.image);
            form.append("description", formData.description);
            form.append("price", formData.price);
            form.append("categories", formData.categories);

            if (editId) {
                const response = await axiosInstance.put(
                    `/api/products/update-product/${editId}`,
                    form
                );
                alert(response.data.message);
                setEditId(null);
            } else {
                const response = await axiosInstance.post(
                    "/api/products/add-product",
                    form
                );
                alert(response.data.message);
            }

            setFormData({
                productName: "",
                image: null,
                description: "",
                price: "",
                categories: "",
            });

            if (fileInputRef.current) {
                fileInputRef.current.value = null;
            }

            fetchProducts();
        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await axiosInstance.delete(
                `/api/products/delete-product/${id}`
            );
            alert(response.data.message);
            fetchProducts();
        } catch (error) {
            alert(error);
        }
    };

    return (
        <div >
            <div className="row justify-content-center">
                <div className="col-md-10">
                    <div>
                        <div>
                            <h1 className="text-center mb-4 text-primary">Manage Products</h1>
                            <p className="lead text-center text-muted">
                                Welcome to the Admin Product Management Dashboard. Here you can edit, add, or remove products.
                            </p>

                            <div>
                                <form onSubmit={handleSubmit}>
                                    <div>
                                        <label className="form-label fw-semibold">
                                            Product Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={formData.productName}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    productName: e.target.value,
                                                })
                                            }
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Product Image
                                        </label>
                                            <input 
                                                type="file" 
                                                ref={fileInputRef} 
                                                className="form-control" 
                                                onChange={(e) => setFormData({...formData,image: e.target.files[0],})}
                                            />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Description
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={formData.description}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    description: e.target.value,
                                                })
                                            }
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Price
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={formData.price}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    price: e.target.value,
                                                })
                                            }
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Select Category
                                        </label>
                                        <select
                                            className="form-control"
                                            value={formData.categories}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    categories: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="">Select Category</option>
                                            {categories.map((item) => (
                                                <option key={item._id} value={item._id}>
                                                    {item.categoryName}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="text-center mt-4">
                                        <button
                                            className="btn btn-primary"
                                        >
                                            {
                                                editId
                                                    ? "Update Product"
                                                    : "Add Product"
                                            }
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div className="table-responsive mt-5">
                                <table className="table align-middle">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Product Name</th>
                                            <th>Image</th>
                                            <th>Description</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map((item, index) => (
                                            <tr key={item._id}>
                                                <td className="fw-bold">{index + 1}</td>
                                                <td>{item.productName}</td>
                                                <td>
                                                    <img
                                                        src={getImageUrl(item.image)}
                                                        style={{ maxHeight: '60px', maxWidth: '80px', objectFit: 'contain' }}
                                                        alt=""
                                                    />
                                                </td>
                                                <td>{item.description}</td>
                                                <td>{item.categories?.categoryName}</td>
                                                <td>Rs {item.price}</td>
                                                <td>
                                                    <button
                                                        className="btn btn-primary me-2"
                                                        onClick={() => handleEdit(item)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="btn btn-danger"
                                                        onClick={() => handleDelete(item._id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageProduct;


