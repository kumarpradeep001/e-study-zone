import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Profile.css';

const Profile = () => {
  const [data, setData] = useState(null);
  const userId = localStorage.getItem('id');

  const handleFetch = async () => {
    try {
      const res = await axios.get(`https://e-study-zone-semv.onrender.com/api/user/getuser/${userId}`);
      setData(res.data.data);
      console.log(res);
    } catch (er) {
      console.error("Error fetching user:", er);
    }
  };

  useEffect(() => {
    handleFetch();
  }, []);

  return (
    <div className="profile-container">
      {/* 1. Top Gradient Banner */}
      <div className="profile-banner"></div>

      <div className="container">
        <div className="profile-content">
          {/* 2. Header Section: Avatar, Name, and Edit Button */}
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div className="d-flex align-items-center">
              <div className="avatar-wrapper">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi9PoZuiGF_Jz8E3t6u38Fzs0aL8fV2-QMhg&s"
                  alt="Profile"
                  className="profile-avatar"
                />
              </div>
              <div className="ms-4">
               <h3 className="profile-name">{data?.name || "Loading..."}</h3>
<p className="profile-email">{data?.email || "Fetching email..."}</p>

<p className="profile-qualification">
  <strong>Qualification: </strong>{data?.qualification || "Fetching qualification..."}
</p>

<p className="profile-role">
  <strong>Role: </strong>{data?.role || "Fetching role..."}
</p>
                 
              
               

              </div>
             
            </div>
           
            <button className="btn btn-primary">Edit</button>
          </div>
          

          {/* 3. Form Section */}
          {/* Add form fields here if needed */}
        </div>
      </div>
    </div>
  );
};

export default Profile;