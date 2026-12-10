const Contact = () => {
    return (
        <section id="contact" className="section">
            <div className="section-container contact-section-layout">
                <p className="section-subheading">04 - Contact</p>
                <h2 className="section-title">Let's build something together</h2>

                <div className="contact-section-email-group">
                    <a href="mailto:vlamaks1604@gmail.com" className="contact-section-email">
                        Send me an email
                    </a>
                    <p className="contact-section-email-address"> vlamaks1604@gmail.com</p>
                </div>

                <div className="contact-section-links">
                    <a href="https://github.com/Lesstread666" target="_blank" rel="noopener noreferrer" className="button-secondary">
                        GitHub
                    </a>
                    <a href="https://www.linkedin.com/in/vladislav-maksimov-/" target="_blank" rel="noopener noreferrer" className="button-secondary">
                        LinkedIn
                    </a>
                    <a href="/Vladislav_Maksimov_CV_FED.pdf" target="_blank" rel="noopener noreferrer" className="button-secondary">
                        CV
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Contact