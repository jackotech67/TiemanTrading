import woodworkImage from '../assets/about/about-woodwork-placeholder.webp'
import './About.css'

function About() {
    return (
        <section className='about' id='about'>
            <div className='about-image'>
                <img
                    loading='lazy' 
                    src={woodworkImage} alt="Hands use planer to shape wine barrel timber" 
                />
            </div>

            <div className='about-content'>
                <div className='about-label'>
                    <span>Our story</span>
                </div>

                <h2>Made by Hand, Built to last</h2>

                <p>Every piece of furniture has it's own story</p>

                <p>
                    With a love for woodworking and an eye for creativity, 
                    ordinary materials like aged wine barrels and reclaimed 
                    timber are given a new purpose.
                </p>

                <p>
                    Each piece is handcrafted with care, bringing warmth 
                    and vintage character into your home.
                </p>
            </div>
        </section>
    )
}

export default About