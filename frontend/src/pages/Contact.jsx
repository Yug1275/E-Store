import React, { useState } from 'react';
import axiosInstance from '../services/axiosInstance';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post(
        "/api/contact",
        formData
      );
      alert(response.data.message);
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="container mt-4">

      <h1 className="mb-4">
        Contact Us
      </h1>

      <div className="d-flex justify-content-between align-items-start">

        <div style={{ flex: '0 0 600px' }}>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.6302453968074!2d72.56554087350808!3d23.03734471578014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9d2ef0e077d7%3A0x893d1817b1493105!2sBrainyBeam%20Technologies%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1782274607913!5m2!1sen!2sin" width="600" height="390" style={{border:0}} allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>

        <div className="ms-5" style={{ flex: '1 1 auto' }}>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Subject</label>
              <input
                type="text"
                className="form-control"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    subject: e.target.value,
                  })
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                className="form-control"
                rows="4"
                value={formData.message}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  })
                }
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Submit
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Contact;
