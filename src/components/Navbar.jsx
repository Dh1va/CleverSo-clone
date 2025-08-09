import React, { useEffect, useState } from 'react';
import logo from '../assets/images/logo.webp';
import '../CSS/Navbar.css';
import { FaTimes, FaBars } from 'react-icons/fa'; 
import { Link } from 'react-router-dom';

export default function NavbarWithDropdown() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

    const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    console.log(menuOpen);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${
        scrolled || menuOpen ? 'bg-black  shadow' : 'bg-transparent'
      }`}
    >
      <div className="container">
        <a className="navbar-brand" href="/">
          <img src={logo} alt="Cleverso Logo" height="60" />
        </a>

        <button
          className="navbar-toggler border-0"
          onClick={toggleMenu}
          type="button"
          
        >
          {menuOpen ? <FaTimes size={24} color="#fff" /> : <FaBars size={24} color="#fff" />}
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show slide-menu' : ''}`}  id="mainNavbar">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-4">
            <li className="nav-item">
              <Link className="nav-link text-white" to={"/"}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to={"/our-work"}>Our Work</Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle text-white"
                href="#expertise"
                role="button"
                data-bs-toggle="dropdown"
              >
                Expertise
              </a>
              <ul className="dropdown-menu dropdown-menu-dark">
                <li><a className="dropdown-item" href="#uiux">UI/UX Design</a></li>
                <li><a className="dropdown-item" href="#webdev">Web Development</a></li>
                <li><a className="dropdown-item" href="#branding">Branding</a></li>
              </ul>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to={"/about"}>About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to={"/blog"}>Blog</Link>
            </li>
          </ul>

          <a href="#contact" className="start-project-btn ms-lg-3 d-md-block d-none text-decoration-none rounded-3">
            Start a Project <span className="arrow">→</span>
         </a>

        </div>
      </div>
    </nav>
  );
}
