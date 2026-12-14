
import "./Contact.css";

function Contact() {
  return (
    <>
      <section className="contact-section" id="contact">
        <div className="section-heading">
          <span className="section-kicker">LET'S CONNECT</span>
          <h2>Let's build something meaningful.</h2>
          <p>
            I'm always open to connecting with people, exploring new
            opportunities, and collaborating on ideas that make a difference.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-copy">
            <span className="contact-overline">GET IN TOUCH</span>
            <h3>
              Let's create
              <br />
              <span>something meaningful.</span>
            </h3>
            <p>
              Whether it's an internship, a full-time opportunity,
              or a freelance project, I'd love to hear from you.
              Let's connect and explore what we can create together.
            </p>

            <a
              className="contact-email"
              href="mailto:fatimasadiya2312@gmail.com"
            >
              fatimasadiya2312@gmail.com <span>↗</span>
            </a>
          </div>

          
<div className="contact-links">
  <a
    className="contact-link-card"
    href="mailto:fatimasadiya2312@gmail.com"
  >
    <span className="contact-link-icon">✉</span>
    <span className="contact-link-text">
      <small>EMAIL - </small>
      <strong>Get in touch with me</strong>
    </span>
    <span className="contact-link-arrow">↗</span>
  </a>

  <a
    className="contact-link-card"
    href="https://www.linkedin.com/in/sadiya-fatima-212215313/"
    target="_blank"
    rel="noreferrer"
  >
    <span className="contact-link-text">
      <small>LINKEDIN - </small>
      <strong>Let's connect professionally</strong>
    </span>
    <span className="contact-link-arrow">↗</span>
  </a>

  <a
    className="contact-link-card"
    href="https://github.com/SadiyaFatima21"
    target="_blank"
    rel="noreferrer"
  >
    <span className="contact-link-text">
      <small>GITHUB - </small>
      <strong>Explore my projects and code</strong>
    </span>
    <span className="contact-link-arrow">↗</span>
  </a>
</div>

        </div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">
  <span>SADIYA FATIMA</span>
</a>
        <p>Designed & built with care.</p>

        <span className="footer-copyright">
          © {new Date().getFullYear()} Sadiya Fatima
        </span>
      </footer>
    </>
  );
}

export default Contact;
