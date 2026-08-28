function Contact() {
  return (
    <section className="section" id="contact">
      <h2>Contact Me</h2>

      <p className="contact-message">
        Interested in collaborating, internship opportunities, freelance work,
        or discussing technology? Feel free to reach out through any of the
        platforms below.
      </p>

      <div className="contact-grid">

        <div className="contact-card">
          <h3>📧 Email</h3>
          <a href="mailto:muhammadsolansajid105@gmail.com">
            muhammadsolansajid105@gmail.com
          </a>
        </div>

        <div className="contact-card">
          <h3>📱 Phone</h3>
            +92 313 5548766 
        </div>

        <div className="contact-card">
          <h3>💻 GitHub</h3>
          <a
            href="https://github.com/Solan-Tech"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub Profile
          </a>
        </div>

        <div className="contact-card">
          <h3>🔗 LinkedIn</h3>
          <a
            href="linkedin.com/in/muhammad-solan-sajid-4a9810413"
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;