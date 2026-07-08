import React from "react";
import { Link } from "react-router-dom";
import logo from "../media/images/logo.svg";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom fixed-top">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img
            src={logo}
            alt="Zerodha Logo"
            style={{ width: "129px" }}
          />
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list fs-3"></i>
        </button>

        {/* Navigation Links */}
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav align-items-center">

            <li className="nav-item">
              <Link className="nav-link" to="/signup">
                Signup
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/product">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/pricing">
                Pricing
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/support">
                Support
              </Link>
            </li>

            {/* Right Menu Icon */}
            <li className="nav-item ms-3 menu-icon d-none d-lg-block">
              <i
                className="bi bi-list"
                style={{
                  fontSize: "24px",
                  color: "#424242",
                  cursor: "pointer",
                }}
              ></i>

              <span className="menu-tooltip">Menu</span>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;