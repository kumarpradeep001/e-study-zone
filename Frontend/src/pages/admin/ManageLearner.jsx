import React, { useEffect, useState } from "react";
import axios from "axios";

const ManageLearner = () => {
  const [learners, setLearners] = useState([]);

  //  Get all learners
  const fetchLearners = async () => {
    try {
      const res = await axios.get("https://e-study-zone-semv.onrender.com/api/learners");
      setLearners(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLearners();
  }, []);

  // Delete learner
  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://e-study-zone-semv.onrender.com/api/learners/${id}`);
      alert("Learner deleted successfully");
      fetchLearners(); // refresh list
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Manage Learners</h2>

      <table border="1" cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {learners.map((learner) => (
            <tr key={learner._id}>
              <td>{learner.name}</td>
              <td>{learner.email}</td>
              <td>
                <button
                  onClick={() => handleDelete(learner._id)}
                  style={{ marginRight: "10px", color: "red" }}
                >
                  Delete
                </button>

                <button style={{ color: "blue" }}>
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageLearner;