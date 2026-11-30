import { Mail } from 'lucide-react'
import './Contact.css'

function Contact() {
    return (
        <section className='contact' id='contact'>
            <div className="contact-label">
                <span>Contact</span>
            </div>

            <h2>Interested in a custom design?</h2>

            <p>
                Get in touch to discuss a custom piece, ask a question, 
                or enquire about one of our existing designs.
            </p>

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