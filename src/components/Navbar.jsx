import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="#" className="brand-logo">
          <span className="logo-badge">
            A <span className="logo-x">×</span> T
          </span>
          <span className="logo-text">
            Anoir <span className="logo-sep">×</span>{" "}
            <span className="logo-sub">Tech</span>
          </span>
        </a>
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a href="#process" onClick={() => setMenuOpen(false)}>
            Process
          </a>
          <a
            href="#contacts"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Start a Project
          </a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "X" : "="}
        </button>
      </div>
    </header>
  );
}
export default Navbar;
