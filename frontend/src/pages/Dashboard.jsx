import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalProducts: 0, totalUsers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axiosInstance.get('/api/admin/dashboard-stats');
        setStats(response.data);
      } catch (error) {
        console.error("Failed to fetch admin stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="container mt-5 text-center">Loading Dashboard...</div>;

  return (
    <div className="container mt-5">
      <h1 className="mb-4 fw-bold">Admin Dashboard</h1>
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm border-0 h-100 p-5 text-center" style={{ backgroundColor: '#f8f9fa', borderRadius: '20px' }}>
            <h3 className="text-primary display-3 fw-bold mb-3">{stats.totalProducts}</h3>
            <p className="fs-5 text-muted mb-4">Total Products</p>
            <Link to="/manage-product" className="btn btn-primary mt-auto px-4 py-2 fs-5" style={{ borderRadius: '10px' }}>Manage Products</Link>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm border-0 h-100 p-5 text-center" style={{ backgroundColor: '#f8f9fa', borderRadius: '20px' }}>
            <h3 className="text-success display-3 fw-bold mb-3">{stats.totalUsers}</h3>
            <p className="fs-5 text-muted mb-4">Total Users</p>
            <button onClick={() => alert("Manage users functionality coming soon!")} className="btn btn-success mt-auto px-4 py-2 fs-5" style={{ borderRadius: '10px' }}>Manage Users</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
