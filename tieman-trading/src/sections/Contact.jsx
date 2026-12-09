import { Mail } from 'lucide-react'
import './Contact.css'

function Contact() {
    return (
        <section className='contact' id='contact'>
            <h2>A Piece That Suits You</h2>

            <p>
                Have a particular size, shape or style in mind?
                Or perhaps you have your 
                own wine barrel that deserves a new lease of life. 
            </p>

            <p>
                Every home and every taste is different. I'm happy to explore ideas and adapt 
                designs around individual requirements, preferences and available spaces. Together, 
                we can look at the possibilities and create something with its own character.
            </p>

            <div className="contact-label">
                <span>Contact</span>
            </div>

            <form className='contact-form'>
                <div className="contact-row">
                    <div className="contact-field">
                        <label htmlFor="name">Your Name</label>
                        <input 
                            type="text"
                            id='name'
                            name='name'
                            placeholder='Enter your name'
                            required 
                        />
                    </div>
                    
                    <div className="contact-field">
                        <label htmlFor="email">Your Email</label>
                        <input 
                            type="email"
                            id='email'
                            name='email'
                            placeholder='Enter your email'
                            required
                        />
                    </div>
                </div>

                <div className="contact-field">
                    <label htmlFor="message">Enquiry Details</label>
                    <textarea 
                        name="message" 
                        id="message"
                        placeholder="Tell us about your project, idea, or the piece you're interested in..."
                        required
                    />
                </div>

                <button type='submit' disabled>
                    <Mail size={26} />
                    Send Enquiry
                </button>
            </form> 
        </section>
    )
}

export default Contact