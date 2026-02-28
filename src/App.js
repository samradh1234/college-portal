import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import StudentPage from "./StudentPage";
import AdminDashboard from "./AdminDashboard";

function Home() {
  return (
    <div className="page">
      <h1>Welcome to Our College</h1>
      <p>Providing quality education and building bright futures.</p>
    </div>
  );
}

function Departments() {
  return (
    <div className="page">
      <h1>Departments</h1>
      <ul>
        <li>Computer Science</li>
        <li>Mechanical Engineering</li>
        <li>Business Administration</li>
        <li>Electronics & Communication</li>
      </ul>
    </div>
  );
}

function Admission() {
  return (
    <div className="page">
      <h1>Admission</h1>
      <p>Admissions are open for 2025 batch. Apply now!</p>
    </div>
  );
}

function Events() {
  return (
    <div className="page">
      <h1>Events</h1>
      <p>Annual Fest, Tech Symposium, Sports Meet & more.</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      © 2025 College Portal | All Rights Reserved
    </footer>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.body.classList.add("dark");
    }
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    if (darkMode) {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  return (
    <Router>
      <header className="header">
        <div className="logo">🎓 College Portal</div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/departments">Departments</Link>
          <Link to="/admission">Admission</Link>
          <Link to="/events">Events</Link>
          <Link to="/admin">Admin</Link>
          <button className="theme-btn" onClick={toggleTheme}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </nav>
      </header>

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/students" element={<StudentPage />} />
        </Routes>
      </div>

      <footer className="footer">© 2025 College Portal | All Rights Reserved</footer>
    </Router>
  );
}

export default App;