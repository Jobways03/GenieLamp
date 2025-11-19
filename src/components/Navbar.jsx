import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img src={logo} className="logo" alt="Genie logo" />
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className={`navbar-toggler ${isOpen ? "" : "collapsed"}`}
          type="button"
          onClick={toggleMenu}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className={`navbar-collapse ${isOpen ? "show" : "collapse"}`}>
          <ul className="navbar-nav mr-auto align-items-lg-center">
            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={toggleMenu}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/services" onClick={toggleMenu}>
                Services
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about" onClick={toggleMenu}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/news" onClick={toggleMenu}>
                News
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/industries" onClick={toggleMenu}>
                Industries
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact" onClick={toggleMenu}>
                Contact
              </Link>
            </li>
          </ul>

          {/* Right Side Email (visible on large screens) */}
          <div className="navbar-email d-none d-lg-block">
            Email: hr@agenielamp.com
          </div>
        </div>
      </div>
    </nav>
  );
}
