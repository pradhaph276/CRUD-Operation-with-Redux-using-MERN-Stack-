import "./App.css";
import CreateUser from "./CreateUser";
import Users from "./Users";
import { Routes, Route } from "react-router-dom";
import React, { useEffect } from "react";
import axios from "axios";
import { getUser } from "./redux/userSlice";
import { useDispatch } from "react-redux";
import UpdateUser from "./UpdateUser";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:3001");
        console.log("API DATA:", response.data);

        // ✅ adjust based on backend
        dispatch(getUser(response.data.users));
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/" element={<Users />} />
      <Route path="/create" element={<CreateUser />} />
      <Route path="/update/:id" element={<UpdateUser />} />

    </Routes>
  );
}

export default App;
