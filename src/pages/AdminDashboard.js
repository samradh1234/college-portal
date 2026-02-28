import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchStudents();
    fetchStats();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  const fetchStats = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/stats");
    setStats(res.data);
  };

  const deleteStudent = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/admin/students/${id}`
    );
    fetchStudents();
    fetchStats();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Admin Dashboard</h1>

      <h2>Total Students: {stats.totalStudents}</h2>

      <h3>All Students</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>
                <button onClick={() => deleteStudent(student.id)}>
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

export default AdminDashboard;