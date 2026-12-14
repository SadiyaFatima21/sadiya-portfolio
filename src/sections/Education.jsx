
const education = [
  {
    period: "2024 – 2027",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    institution: "BVRIT Hyderabad College of Engineering for Women",
    
  },
  {
    period: "2021 – 2024",
    degree: "Diploma",
    field: "Computer Science and Engineering",
    institution: "Kamala Nehru Polytechnic for Women",
    
  },
  {
    period: "2021",
    degree: "Secondary School Certificate",
    field: "SSC",
    institution: "Alif High School",
    
  },
];

function Education() {
  return (
    <section className="content-section education-section" id="education">
      <div className="section-heading">
        <p className="section-eyebrow">MY ACADEMIC BACKGROUND</p>
        <h2>Education <span>& Journey.</span></h2>
        <p>The academic foundation behind my technical journey.</p>
      </div>

      <div className="education-list">
        {education.map((item, index) => (
          <div className="education-card" key={item.degree}>
            <div className="education-number">
              0{index + 1}
            </div>

            <div className="education-details">
              <span className="education-period">{item.period}</span>
              <h3>{item.degree}</h3>
              <h4>{item.field}</h4>
              <p>{item.institution}</p>
            </div>

            <div className="education-score">
              {item.score}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
