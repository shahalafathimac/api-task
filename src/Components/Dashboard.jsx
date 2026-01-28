import React, { useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [deptName, setDeptName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const handleAddDepartment = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "https://employee-react.onrender.com/emp/add-department",
        {
          dept_name: deptName,
          description: description,
        },
        {
          headers: {
            Authorization: token, // ❗ NOT Bearer
          },
        }
      );

      setMessage("Department added successfully");
      setDeptName("");
      setDescription("");

    } catch (error) {
      setMessage("Failed to add department");
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <h3>Add Department</h3>

      <form onSubmit={handleAddDepartment}>
        <div>
          <label>Department Name:</label><br />
          <input
            type="text"
            value={deptName}
            onChange={(e) => setDeptName(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>Description:</label><br />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <br />

        <button type="submit">Add Department</button>
      </form>

      <p>{message}</p>
    </div>
  );
};

export default Dashboard;
