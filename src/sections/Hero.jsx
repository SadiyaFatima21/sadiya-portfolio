
function Hero() {
  return (
    <section className="hero-section" id="home">

      <div className="hero-background-text">DEVELOPER</div>

      <div className="hero-left">
        <div className="hero-label">
          <span className="label-line"></span>
          COMPUTER SCIENCE ENGINEER
        </div>

        <h1>
          Hi, I'm
          <br />
          <span>Sadiya Fatima.</span>
        </h1>

        <h2>
          Aspiring Full-Stack Developer
          <br />
          <span>Building Digital Experiences.</span>
        </h2>

        <p className="hero-description">
          I'm passionate about turning ideas into meaningful
          digital experiences. I build responsive websites,
          develop practical applications, and enjoy solving
          real-world problems through technology.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View my work <span>↓</span>
          </a>

          <a href="#contact" className="secondary-btn">
            Let's connect <span>↗</span>
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/SadiyaFatima21"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            GH
          </a>

          <a
            href="https://www.linkedin.com/in/sadiya-fatima-212215313/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            in
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="portrait-frame">
          <img
            src="/images/sadiya.jpg"
            alt="Portrait of Sadiya Fatima"
            className="portrait-image"
          />

          <div className="location-badge">
            <span>HYD</span>
            <span>INDIA</span>
          </div>

          <div className="profile-card">
            <div className="profile-card-top">
              <strong>Sadiya Fatima</strong>
              <span className="online-dot"></span>
            </div>
            <p>Building ideas into meaningful experiences.</p>
            <span className="profile-role">Developer · Creator · Learner</span>
          </div>
        </div>

        <div className="portrait-decoration">SF.</div>
      </div>

    </section>
  );
}

export default Hero;
