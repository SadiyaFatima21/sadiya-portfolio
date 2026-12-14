
function About() {
  return (
    <section className="content-section" id="about">
      <div className="section-heading">
        <p className="section-eyebrow">GET TO KNOW ME</p>
        <h2>About <span>Me.</span></h2>
        <p>A little about my journey, interests and passion for technology.</p>
      </div>

      <div className="about-grid">
        <div className="about-main">
          <h3>Turning ideas into digital experiences.</h3>

          <p>
            I'm Sadiya Fatima, a Computer Science and Engineering
            student and aspiring Full-Stack Developer based in
            Hyderabad, India.
          </p>

          <p>
            I enjoy developing responsive websites and practical
            applications that solve real-world problems. My journey
            involves exploring new technologies, strengthening my
            programming fundamentals and continuously improving
            my development skills.
          </p>

          <p>
            Building The Gynae Realm has given me practical
            experience in developing a real-world full-stack
            application, working with databases, authentication,
            appointment booking and payment integration.
          </p>

          <div className="about-tags">
            <span>Problem Solving</span>
            <span>Web Development</span>
            <span>Continuous Learning</span>
          </div>
        </div>

        <div className="about-stats">
          <div className="stat-card">
            <h3>1000+</h3>
            <p>Coding Problems</p>
          </div>

          <div className="stat-card">
            <h3>01</h3>
            <p>Live Full-Stack Project</p>
          </div>

          <div className="stat-card">
            <h3>04</h3>
            <p>Programming Languages</p>
          </div>

          <div className="stat-card">
            <h3>2027</h3>
            <p>B.Tech Graduation</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
