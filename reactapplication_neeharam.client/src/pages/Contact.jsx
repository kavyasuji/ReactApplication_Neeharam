
import "./Contact.css";

function Contact() {
    return (
        <div className="contact-page">

            {/* =========================
                CONTACT HEADER
            ========================= */}

            <section className="contact-header">

                <p>GET IN TOUCH</p>

                <h1>Contact Us</h1>

                <span>
                    We'd love to hear from you
                </span>

            </section>


            {/* =========================
                CONTACT CONTENT
            ========================= */}

            <section className="contact-content">

                {/* =========================
                    CONTACT INFORMATION
                ========================= */}

                <div className="contact-info">

                    <h2>Let's Connect</h2>

                    <p>
                        Have a question about our jewellery or an order?
                        Feel free to get in touch with us. We are happy to
                        help you with your NEEHARAM shopping experience.
                    </p>


                    <div className="contact-detail">

                        <div>
                            <strong>Email</strong>

                            <span>
                                info@neeharam.com
                            </span>
                        </div>

                    </div>


                    <div className="contact-detail">

                        <div>
                            <strong>Phone</strong>

                            <span>
                                +971 XX XXX XXXX
                            </span>
                        </div>

                    </div>


                    <div className="contact-detail">

                        <div>
                            <strong>Location</strong>

                            <span>
                                Abu Dhabi, UAE
                            </span>
                        </div>

                    </div>

                </div>


                {/* =========================
                    CONTACT FORM
                ========================= */}

                <div className="contact-form">

                    <h2>Send Us a Message</h2>

                    <form>

                        <input
                            type="text"
                            placeholder="Your Name"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                        />

                        <textarea
                            rows="5"
                            placeholder="Your Message"
                        ></textarea>

                        <button type="submit">
                            Send Message
                        </button>

                    </form>

                </div>

            </section>

        </div>
    );
}

export default Contact;

