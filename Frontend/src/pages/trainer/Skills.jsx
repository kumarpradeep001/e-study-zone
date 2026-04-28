import React, { useState, useEffect } from 'react';
import './Skills.css';
import axios from 'axios';

const Skills = () => {
  const userId = localStorage.getItem('id');
  const [data, setData] = useState({
    skill: '',
    description: '',
    userId: userId
  });
  const [skills, setSkills] = useState([]);

  // handle input change
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  // submit new skill
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://e-study-zone-semv.onrender.com/api/skillss", data);
      window.alert(res.data.msg);
      // refresh list after adding
      fetchSkills();
      // reset form
      setData({ skill: '', description: '', userId });
    } catch (err) {
      console.error(err);
      window.alert("Error saving skill");
    }
  };

  // fetch skills from backend
  const fetchSkills = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/skillss");
      setSkills(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // delete skill
  const deleteSkill = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/skillss/${id}`);
      fetchSkills();
     
    } catch (err) {
      console.error(err);
    }
  };

  // load skills on mount
  useEffect(() => {
    fetchSkills();
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        <h1 className="text-primary ms-5 mt-3">Skills</h1>
        <div className="col-sm-8 mx-auto mt-5">
          <div className="card1 mx-auto text-center">
            <form onSubmit={handleSubmit}>
              <div className="d-flex addskill">
                <input
                  type="text"
                  name="skill"
                  placeholder="Add Your Skills"
                  className="mt-5 fs-5"
                  value={data.skill}
                  onChange={handleChange}
                />
              </div>
              <textarea
                name="description"
                className="ps-5 mx-auto mt-4 pt-2 fs-5"
                style={{ height: "200px", maxwidth: "450px",width:"100%", borderRadius: "30px" }}
                id="skilldes"
                placeholder="Enter your Description"
                value={data.description}
                onChange={handleChange}
              ></textarea>
              <br />
              <button className="btn btn-primary fw-bold fs-4 mt-3">
                +Add Skill
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Dynamic table */}
      <div className="row">
        <div className="col-sm-10 mx-auto mt-5">
          <table className="table">
            <thead className='table-dark'>
              <tr>
                <th>Sr.No</th>
                <th>Skills Name</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((s, i) => (
                <tr key={s._id}>
                  <td>{i + 1}</td>
                  <td>{s.skill}</td>
                  <td>{s.description}</td>
                  <td className='text-center'>
                    <button
                      className="btn btn-danger btn-sm me-2"
                      onClick={() => deleteSkill(s._id)}
                    >
                      Delete
                    </button>
                    <button
                      className="btn btn-primary btn-sm "
                      
                    >
                      Edit-Skill
                    </button>
                  </td>
                </tr>
              ))}
              {skills.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center">
                    No skills found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Skills;