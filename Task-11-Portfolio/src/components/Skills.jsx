function Skills() {
  const skills = [
    "HTML5",
    "CSS3",
    "Bootstrap",
    "JavaScript",
    "React",
    "Git",
    "GitHub",
    "Python",
    "PHP",
    "SQL"
  ];

  return (
    <section id="skills" className="section">

      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;