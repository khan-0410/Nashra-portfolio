function Skills() {

  const skills = [
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "SQL",
    "Power BI",
    "Machine Learning"
  ];

  const skillStyle = {
    background: "#F9A8D4",
    color: "white",
    padding: "15px 25px",
    borderRadius: "15px",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  };

  return (
    <section
      id="skills"
      style={{
        padding: "80px 10%"
      }}
    >
      <h1
        style={{
          fontSize: "50px",
          marginBottom: "30px"
        }}
      >
        Skills
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}
      >
        {skills.map((skill, index) => (
          <div key={index} style={skillStyle}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;