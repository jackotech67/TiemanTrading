import { useState } from 'react'
import logoGreen from '../assets/logos/tt-logo-green.webp'
import './Navbar.css'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className="navbar">
            <a href="#" className="navbar-logo">
                <img src={logoGreen} alt="logo" />
                TT Barrel Arts
            </a>

            <button
                className='navbar-toggle'
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label='Toggle navigation'
                aria-expanded={menuOpen}
            >
                {menuOpen ? '×' : '☰'}
            </button>
            <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                <li><a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a></li>
                <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
                <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar