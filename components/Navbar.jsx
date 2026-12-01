"use client";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-content">

        {/* LOGO */}
        <a href="#home" className="logo">
          KAVIYA<span>.</span>
        </a>

        {/* NAVIGATION LINKS */}
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

      </div>
    </nav>
  );
}