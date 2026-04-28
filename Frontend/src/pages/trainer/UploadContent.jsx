import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'


const UploadContent =  () => {
   const userId = localStorage.getItem('id')
  const [data,setData] = useState([])
  const [form,setForm] = useState({
    skillId:'',
    content:'',
    userId:userId
  });
 
  const handleFetch = async()=>{
      const res = await axios.get(`https://e-study-zone-semv.onrender.com/api/getskill/${userId}`)
      console.log(res.data);
      setData(res.data.data)
  }
  useEffect(()=>{
    handleFetch()
  },[])


const handleChange = (e)=>{
    // console.log(e);
    if(e.target.type=="file"){
      setForm(()=>({...form,[e.target.name]:e.target.files[0]}))
    }else{
      setForm(()=>({...form,[e.target.name]:e.target.value}))
    }
    
}
// console.log(form);
const handleSubmit = async(e)=>{
  e.preventDefault();
  const res = await axios.post('https://e-study-zone-semv.onrender.com/api/content/upload',form,{
    headers:{
      'Content-type':'multipart/form-data'
    }
    
  });
  window.alert("File uploaded Successfully")
  
}
console.log(form);

  return (
    <div className="container-fluid mt-5">
  <div className="row">
    <div className="col-12">
      <div className="card shadow">
        <div className="card-header text-center bg-dark text-white">
          Upload Content
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* Text input */}
            <div className="mb-3">
              <label htmlFor="skill" className="form-label">Enter Your Skill Here</label>
              <select name="skillId" onChange={handleChange} className='form-control' id="">
                <option value="">--Select Skill</option>
                {data.map((item,i)=>(
                  <option value={item._id} key={i+1}>{item.skill}</option>
                ))}
              </select>
            </div>

            {/* File input */}
            <div className="mb-3">
              <label htmlFor="profilePic" className="form-label">Select Content</label>
              <input 
                type="file" 
                className="form-control" 
                id="profilePic" 
                name='content'
                onChange={handleChange}
              />
            </div>

            {/* Submit button */}
            <button type="submit" className="btn btn-primary w-100">
              Upload Content
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</div>
  )
}

export default UploadContent