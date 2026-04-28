import axios from "axios";
import React, { useState } from "react";

const ChangePassword = () => {
  const userId = localStorage.getItem("id");
  const [data, setData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://e-study-zone-semv.onrender.com/api/user/change-password",
        {
          userId,
          ...data,
        }
      );

      window.alert(res.data.msg);
    } catch (err) {
      console.error(err);
      window.alert("Error changing password");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="card-header bg-primary text-white text-center">
          <h4>Change Password</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* Old Password */}
            <div className="mb-3">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                name="oldPassword"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            {/* New Password */}
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                name="newPassword"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            {/* Confirm New Password */}
            <div className="mb-3">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
