import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { deleteUser } from "./redux/userSlice";
function Users() {

  const users = useSelector(state => state.users.users || []);
  const navigate = useNavigate();
  const dispatch=useDispatch();


  const handleDelete = (id) => {
  axios.delete('http://localhost:3001/deleteuser/'+id)
    .then(() => {
      dispatch(deleteUser({id}));
    })
    .catch(console.log);
};


  return (
    <div className="m-3">
      <Link to="/create" className="btn btn-primary mb-3">
        ➕ Add Student
      </Link>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
  {users.map(user => (
    <tr key={user.id}>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.age}</td>
      <td>
       <button
  className="btn btn-success btn-sm me-2"
  onClick={() => navigate(`/update/${user.id}`)}
>
  Update
</button>
        <button
  className="btn btn-danger btn-sm"
  onClick={() => handleDelete(user.id)}
>
  Delete
</button>
      </td>
    </tr>
  ))}
</tbody>

      </table>
    </div>
  );
}

export default Users;
