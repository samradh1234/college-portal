import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [stats, setStats] = useState({ totalStudents: 0 });
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    fetchStats();
    fetchStudents();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Failed to load stats:", err);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students");
      // ensure we always set an array
      const data = Array.isArray(res.data) ? res.data : [];
      setStudents(data);
      console.debug("Fetched students:", data);
    } catch (err) {
      console.error("Failed to load students:", err);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.department) {
      alert("Please fill in all fields");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/students", form);
      console.debug("Add student response:", res.data);
      setForm({ name: "", email: "", department: "" });
      await fetchStudents();
      await fetchStats();
      alert(res.data?.message || "Student added successfully!");
    } catch (err) {
      console.error("Failed to add student:", err);
      const serverMsg = err.response?.data?.message || err.response?.data || err.message;
      alert(`Failed to add student: ${serverMsg}`);
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }
    
    try {
      console.log(`Attempting to delete student with ID: ${id}`);
      const response = await axios.delete(`http://localhost:5000/api/admin/students/${id}`);
      console.log("Delete successful:", response.data);
      
      // Refresh data
      await fetchStudents();
      await fetchStats();
      
      alert("Student deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      console.error("Response status:", error.response?.status);
      console.error("Response data:", error.response?.data);
      alert(`Failed to delete: ${error.response?.data?.message || error.message}`);
    }
  };

  return (
    <div className="page">
      <h1>Admin Dashboard</h1>
      <div className="card">
        <h2>Total Students: {stats.totalStudents}</h2>
      </div>

      <div className="card">
        <h2>Add New Student</h2>
        <form onSubmit={handleAddStudent}>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            required
          />
          <button type="submit">Add Student</button>
        </form>
      </div>

      <div className="card">
        <h2>All Students</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.department}</td>
                <td>
                  <button
                    onClick={() => handleDeleteStudent(student.id)}
                    style={{ background: "#dc3545", color: "white" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
