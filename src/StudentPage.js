import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentPage() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students");
      setStudents(res.data);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/students", form);
      setForm({ name: "", email: "", department: "" });
      fetchStudents();
    } catch (err) {
      console.error("Failed to add student:", err);
    }
  };

  return (
    <div className="page">
      <h1>Student Management</h1>

      <form onSubmit={handleSubmit} className="card">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) => setForm({ ...form, department: e.target.value })}
        />
        <button type="submit">Add Student</button>
      </form>

      <div className="card">
        <h2>Student List</h2>
        <ul>
          {students.map((student) => (
            <li key={student.id}>
              <strong>{student.name}</strong> - {student.email} - {student.department}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StudentPage;
