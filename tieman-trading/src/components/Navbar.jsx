import logoGreen from '../assets/logos/tt-logo-green.webp'
import './Navbar.css'

function Navbar() {
    return (
        <nav className="navbar">
            <a href="#" className="navbar-logo">
                <img src={logoGreen} alt="logo" className='navbar-logo' />
                Tieman Trading
            </a>

            <ul className="navbar-links">
                <li><a href="#collection">Collection</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="Contact">Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar