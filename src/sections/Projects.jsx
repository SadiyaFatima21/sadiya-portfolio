
const projects = [
  {
    number: "02",
    category: "COLLABORATIVE PROJECT",
    title: "Airbnb Clone",
    description:
      "A collaborative web development project inspired by Airbnb, built as part of a team. The project provided experience working on a shared application and collaborating throughout development.",
    status: "GROUP PROJECT",
  },
  {
    number: "03",
    category: "ONGOING DEVELOPMENT",
    title: "Fraud Detection System",
    description:
      "An ongoing collaborative project focused on developing a system to identify potentially fraudulent activities. Working with a team to explore and implement the solution.",
    status: "IN PROGRESS",
  },
];

function Projects() {
  return (
    <section className="content-section projects-section" id="projects">
      <div className="section-heading">
        <p className="section-eyebrow">MY RECENT WORK</p>
        <h2>
          Featured <span>Projects.</span>
        </h2>
        <p>
          Applications and collaborative projects reflecting
          my learning and development journey.
        </p>
      </div>

      {/* Featured Project - The Gynae Realm */}
      <article className="featured-project-card">
        <div className="featured-small-logo">
          <img
            src="/images/gynae-realm-logo-preview.png"
            alt="The Gynae Realm logo"
          />
        </div>

        <div className="featured-project-details">
          <div className="featured-project-meta">
            <span className="project-category">
              REAL-WORLD FULL-STACK PROJECT
            </span>
            <span className="featured-live">
              <span className="live-dot"></span>
              LIVE WEBSITE
            </span>
          </div>

          <h3>
            The Gynae <span>Realm.</span>
          </h3>

          <p className="featured-description">
            A real-world doctor consultation platform designed and developed
            to support appointment booking, online payments, patient and
            doctor dashboards, private medical reports and patient-doctor chat.
          </p>

          <div className="featured-technologies">
            {[
              "React",
              "Node.js",
              "Express.js",
              "MongoDB",
              "Razorpay",
            ].map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <div className="featured-project-links">
            <a
              href="https://the-gynae-realm.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Live Website ↗
            </a>

            <a
              href="https://github.com/SadiyaFatima21/the-gynae-realm"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <span className="featured-card-number">01</span>
      </article>

      {/* Other Projects */}
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-card-top">
              <span className="project-number">{project.number}</span>
              <span className="project-status">{project.status}</span>
            </div>

            <p className="project-category">{project.category}</p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
