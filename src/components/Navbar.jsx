import React, { useState } from "react";
import "./Navbar.css";

const NAV_LINKS = [
    { label: "Etusivu", href: "#etusivu" },
    { label: "Musiikki", href: "#musiikki" },
    { label: "Jäsenet", href: "#jasenet" },
    { label: "Yhteystiedot", href: "#yhteystiedot" },
];

function Navbar (){

    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (
        <nav className="navbar">
            <a href="#etusivu" className="navbar-logo" onClick={closeMenu}>
                ESTERIAL
            </a>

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
                    <li key={link.href}>
                        <a href={link.href} onClick={closeMenu}>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )

}


export default Navbar
