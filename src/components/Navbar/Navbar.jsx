import { useState } from "react";
import menuIcon from "../../assets/icons/menu.svg";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="logo">Dolapo Aboaba</div>

      {/* OVERLAY */}
      <div
        className={`overlay ${isOpen ? "active" : ""}`}
        onClick={closeMenu}
      ></div>

      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li><a href="#home" onClick={closeMenu}>Home</a></li>
        <li><a href="#about" onClick={closeMenu}>About</a></li>
        <li><a href="#expertise" onClick={closeMenu}>Expertise</a></li>
        <li><a href="#media" onClick={closeMenu}>Media</a></li>
        <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
      </ul>

      <div className="hamburger" onClick={toggleMenu}>
        <img src={menuIcon} alt="Menu" />
      </div>
    </nav>
  );
};

export default Navbar;
