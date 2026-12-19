function Skills() {
  const skills = [
    "Python",
    "Django",
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "MySQL"
  ]

  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>

      <div className="skills-list">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills