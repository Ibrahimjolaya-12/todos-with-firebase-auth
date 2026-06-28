import { Space } from "antd"; // Removed unused Button
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/Auth";

const Navbar = () => {
  
  const {isAuth,handleLogout}= useAuth()
  const navigate = useNavigate()

  return (
    <header>
      <nav className="navbar navbar-expand-lg bg-primary navbar-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            ToDos
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link to="/" className="nav-link active">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                {/* Removed href="#" */}
                <Link to="/about" className="nav-link">
                  About
                </Link>
              </li>
              <li className="nav-item">
                {/* Removed href="#" */}
                <Link to="/contact" className="nav-link">
                  Contact
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Others
                </a>
                <ul className="dropdown-menu">
                  <li>
                    {/* Changed '*' to valid paths */}
                    <Link to="/action-1" className="dropdown-item">
                      Action
                    </Link>
                  </li>
                  <li>
                    <Link to="/action-2" className="dropdown-item">
                      Another action
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <Link to="/action-3" className="dropdown-item">
                      Something else here
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>

            <Space>
              {isAuth ? (
                <>
                  <Link to="/dashboard" className="btn btn-info">
                    Dashboard
                  </Link>
                  <Link
                    to="/"
                    className="btn btn-danger"
                    onClick={handleLogout}
                  >
                    Logout
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/auth/login" className="btn btn-warning">
                    Login
                  </Link>
                  <Link to="/auth/register" className="btn btn-success">
                    Sign Up
                  </Link>
                </>
              )}
            </Space>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;