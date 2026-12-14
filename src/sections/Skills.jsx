
const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    skills: ["Java", "C", "C++", "JavaScript"],
  },
  {
    number: "02",
    title: "Frontend Development",
    skills: ["HTML", "CSS", "React.js", "Responsive Design"],
  },
  {
    number: "03",
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Razorpay Integration",
    ],
  },
  {
    number: "04",
    title: "Database Technologies",
    skills: ["MongoDB", "Mongoose", "DBMS"],
  },
  {
    number: "05",
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    number: "06",
    title: "Core Concepts",
    skills: ["DSA", "OOP", "Problem Solving"],
  },
];

function Skills() {
  return (
    <section className="content-section" id="skills">
      <div className="section-heading">
        <p className="section-eyebrow">WHAT I WORK WITH</p>
        <h2>
          Technical <span>Skills.</span>
        </h2>
        <p>
          Technologies, tools, and concepts I work with
          while building applications and solving problems.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.number}>
            <span className="skill-number">{group.number}</span>
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
