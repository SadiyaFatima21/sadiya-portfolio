
const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Creating modern, functional and user-friendly websites that bring ideas to life.",
    icon: "</>",
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Building clean, interactive and responsive user interfaces using modern frontend technologies.",
    icon: "◈",
  },
  {
    number: "03",
    title: "Backend Development",
    description:
      "Developing server-side functionality, REST APIs and application logic.",
    icon: "{ }",
  },
  {
    number: "04",
    title: "Database Management",
    description:
      "Working with databases to store, organize and manage application data efficiently.",
    icon: "▤",
  },
  {
    number: "05",
    title: "Responsive Design",
    description:
      "Designing websites that provide a smooth experience across desktops, tablets and mobile devices.",
    icon: "▣",
  },
  {
    number: "06",
    title: "Full-Stack Applications",
    description:
      "Developing complete web applications by connecting frontend, backend and database technologies.",
    icon: "⌘",
  },
];

function Services() {
  return (
    <section className="content-section services-section" id="services">

      <div className="section-heading">
        <p className="section-eyebrow">WHAT I CAN DO</p>

        <h2>
          My <span>Services.</span>
        </h2>

        <p>
          Exploring ideas and turning them into practical digital solutions.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.number}>

            <div className="service-card-top">
              <span className="service-number">
                {service.number}
              </span>

              <span className="service-icon">
                {service.icon}
              </span>
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <div className="service-card-line"></div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Services;
