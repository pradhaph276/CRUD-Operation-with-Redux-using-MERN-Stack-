import axios from 'axios';
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addUser, updateUser } from './redux/userSlice';
import { useNavigate, useParams } from 'react-router-dom';

function UpdateUser() {
  const { id } = useParams();
  const users = useSelector(state => state.users.users)

  const user = users.find(u => u.id === id)
  console.log(user)

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [age, setAge] = useState(user.age);

  const dispatch = useDispatch();
  const navigate = useNavigate();




  const handleUpdate = (e) => {
    e.preventDefault()
    axios.put("http://localhost:3001/update/" + id, { name, email, age })
      .then(res => {
        dispatch(
          updateUser({ id, name, email, age }),
        )
        navigate('/')
      })
      .catch(err => { console.log(err) })

  };


  return (
    <div>
      <div className='col-md-4 m-5'>
        <form onSubmit={handleUpdate}>
          <h3>Update User</h3>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              value={name}
              className="form-control"
              placeholder="Enter name"
              onChange={(e) => setName(e.target.value)}

              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              value={email}
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Age */}
          <div className="mb-3">
            <label className="form-label">Age</label>
            <input
              value={age}
              type="number"
              name="age"
              className="form-control"
              placeholder="Enter age"
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-success">
            Save
          </button>
        </form>
      </div>

    </div>
  )
}

export default UpdateUser