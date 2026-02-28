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
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/students", form);
    setForm({ name: "", email: "", department: "" });
    fetchStudents();
  };

  return (
    <div className="p-8 min-h-screen bg-gray-100 dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-6 dark:text-white">
        Student Management
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-6 rounded shadow mb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            className="border p-2 rounded"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="border p-2 rounded"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="border p-2 rounded"
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          />
        </div>

        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Add Student
        </button>
      </form>

      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
        <ul>
          {students.map((student) => (
            <li
              key={student.id}
              className="border-b py-2 dark:text-white"
            >
              {student.name} - {student.department}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StudentPage;