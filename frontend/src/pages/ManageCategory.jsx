import React, { useState, useEffect, useRef } from 'react';
import axiosInstance from '../services/axiosInstance';

const ManageCategory = () => {
    const [formData, setFormData] = useState({
        categoryName: "",
        image: null,
    });

    const [categories, setCategories] = useState([]);
    const [editId, setEditId] = useState(null);
    const fileInputRef = useRef(null);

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
        fetchCategories();
    }, []);

    const handleEdit = (category) => {
        setEditId(category._id);
        setFormData({
            categoryName: category.categoryName,
            image: null,
        });
        if (fileInputRef.current) {
            fileInputRef.current.value = null;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.categoryName) {
            alert("Category name is required");
            return;
        }

        try {
            const form = new FormData();
            form.append("categoryName", formData.categoryName);
            if (formData.image) {
                form.append("image", formData.image);
            }

            if (editId) {
                const response = await axiosInstance.put(
                    `/api/category/edit-category/${editId}`,
                    form
                );
                alert(response.data.message);
                setEditId(null);
            } else {
                if (!formData.image) {
                    alert("Image is required to add category");
                    return;
                }
                const response = await axiosInstance.post(
                    "/api/category/add-category",
                    form
                );
                alert(response.data.message);
            }

            setFormData({
                categoryName: "",
                image: null,
            });

            if (fileInputRef.current) {
                fileInputRef.current.value = null;
            }

            fetchCategories();
        } catch (error) {
            console.log(error);
            alert("Error saving category");
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await axiosInstance.delete(
                `/api/category/delete-category/${id}`
            );
            alert(response.data.message);
            fetchCategories();
        } catch (error) {
            alert("Error deleting category");
        }
    };

    return (
        <div className="container mt-4">
            <h1 className="mb-4 text-center">Manage Category</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label fw-semibold">Category Name:</label>
                    <input
                        type="text"
                        className="form-control"
                        value={formData.categoryName}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                categoryName: e.target.value,
                            })
                        }
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Image:</label>
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="form-control"
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                image: e.target.files[0],
                            })
                        }
                    />
                </div>

                <button type="submit" className="btn btn-primary mb-4">
                    {editId ? "Update Category" : "Add Category"}
                </button>
            </form>

            <div className="table-responsive">
                <table className="table align-middle">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>category Name</th>
                            <th>Image</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((item, index) => (
                            <tr key={item._id}>
                                <td>{index + 1}</td>
                                <td>{item.categoryName}</td>
                                <td>
                                    <img
                                        src={getImageUrl(item.image)}
                                        style={{ maxHeight: '60px', maxWidth: '80px', objectFit: 'contain' }}
                                        alt={item.categoryName}
                                    />
                                </td>
                                <td>
                                    <button
                                        className="btn btn-warning me-2"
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
    );
};

export default ManageCategory;
