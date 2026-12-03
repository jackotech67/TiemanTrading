import logoCream from '../assets/logos/tt-logo-cream.webp'
import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-logo">
                <div className="footer-emblem">
                    <span></span>
                    <img 
                        loading='lazy'
                        src={logoCream} 
                        alt="logo" 
                    />
                    <span></span>
                </div>
                <h2>Tieman Trading</h2>
                <p>Handcrafted Barrel Furniture</p>
            </div>

            <nav className="footer-links" aria-label='Footer Navigation'>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#collection">Our Furniture</a>
                <a href="#contact">Enquiries</a>
            </nav>

            <div className="footer-copyright">
                <p>
                    © {new Date().getFullYear()} Tieman Trading.
                    All Rights Reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer