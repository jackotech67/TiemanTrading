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

                <h2>A Different Way of Seeing Things</h2>

                <p>Every piece of furniture has it's own story</p>

                <p>
                    What others might see as the end of a wine barrel, I see as the beginning 
                    of something new. 
                </p>

                <p>
                    With a bit of imagination, hands-on craftsmanship and a willingness to try something different, 
                    timber and metal find a second life in creations that are anything but ordinary.
                </p>
            </div>
        </section>
    )
}

export default About