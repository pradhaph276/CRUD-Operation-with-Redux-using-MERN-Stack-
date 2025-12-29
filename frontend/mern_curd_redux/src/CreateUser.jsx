import axios from 'axios';
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addUser } from './redux/userSlice';
import { useNavigate } from 'react-router-dom';

function CreateUser() {

    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[age,setAge]=useState("");

    const dispatch=useDispatch();
    const navigate=useNavigate();

      const handleSubmit = (e) => {
        e.preventDefault()
        axios.post("http://localhost:3001/create",{name,email,age})
        .then(res=>{
            dispatch(
                addUser(res.data),
                console.log(res.data)
            )
            navigate('/')
        })
        .catch(err=>{console.log(err)})
   
  };
  return (
    <div className='col-md-4 m-5'>
        <form onSubmit={handleSubmit}>
            <h3>Add User</h3>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter name"
              onChange={(e)=> setName(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              onChange={(e)=> setEmail(e.target.value)}
              required
            />
          </div>

          {/* Age */}
          <div className="mb-3">
            <label className="form-label">Age</label>
            <input
              type="number"
              name="age"
              className="form-control"
              placeholder="Enter age"
              onChange={(e)=> setAge(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-success">
            Save
          </button>
        </form>
      </div>
  )
}

export default CreateUser