import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Admin.css";
import { FaUserGraduate, FaBook, FaFileInvoice, FaBell, FaBars, FaSignOutAlt } from "react-icons/fa";

export default function AdminLayout({ stats = {} }) {
  const [collapsed, setCollapsed] = useState(false);
  const { courses = 6, students = 5, invoices = 13, notices = 3 } = stats;

  return (
    <div className={`admin-container ${collapsed ? "collapsed" : ""}`}>
      <aside className="sidebar" aria-label="Admin sidebar">
        <div className="sidebar-header">
          <h2 className="logo">College Portal</h2>
          <button
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
          >
            <FaBars />
          </button>
        </div>

        <nav>
          <ul>
            <li>
              <NavLink to="/admin" end activeClassName="active">
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/courses" activeClassName="active">
                Courses
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/students" activeClassName="active">
                Students
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/fees" activeClassName="active">
                Fees
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/invoice" activeClassName="active">
                Invoice
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/notice" activeClassName="active">
                Notice
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/reports" activeClassName="active">
                Reports
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn">
            <FaSignOutAlt /> <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <h3>Admin Welcome Dashboard!</h3>
            <div className="search">
              <input aria-label="Search" placeholder="Search students, courses..." />
            </div>
          </div>
          <div className="topbar-right">
            <div className="admin-info">Admin</div>
          </div>
        </header>

        <section className="dashboard-cards" aria-label="Overview cards">
          <article className="card green">
            <FaBook className="icon" />
            <div className="card-body">
              <h4>Total Courses</h4>
              <p className="stat">{courses}</p>
            </div>
          </article>

          <article className="card blue">
            <FaUserGraduate className="icon" />
            <div className="card-body">
              <h4>Total Students</h4>
              <p className="stat">{students}</p>
            </div>
          </article>

          <article className="card yellow">
            <FaFileInvoice className="icon" />
            <div className="card-body">
              <h4>Total Invoices</h4>
              <p className="stat">{invoices}</p>
            </div>
          </article>

          <article className="card cyan">
            <FaBell className="icon" />
            <div className="card-body">
              <h4>Total Notices</h4>
              <p className="stat">{notices}</p>
            </div>
          </article>
        </section>

        <section className="content-area">
          {/* Placeholder for nested routes or page content */}
          <div className="placeholder">Select a section from the sidebar to manage.</div>
        </section>
      </main>
    </div>
  );
}
