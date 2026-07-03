import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png"

const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "Members", href: "#members" },
    { label: "Music", to: "/music" },
    { label: "Contact", href: "#contact" },
];

function Navbar (){

    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo" onClick={closeMenu}>
                <div className="nav-logo">
                    <img src={logo} alt="navbar-logo"></img>
                </div>
            </Link>

            <button
                className={`hamburger ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menu"
                aria-expanded={menuOpen}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
                {NAV_LINKS.map((link) => (
                    <li key={link.to ?? link.href}>
                        {link.to ? (
                            <Link to={link.to} onClick={closeMenu}>
                                {link.label}
                            </Link>
                        ) : (
                            <a href={link.href} onClick={closeMenu}>
                                {link.label}
                            </a>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    )

}


export default Navbar
