function Projects() {

  const projects = [

    {
      title: "Anemia Detector",
      description:
        "Machine Learning project that predicts anemia based on health-related parameters.",
      tech: "Python, Machine Learning, Pandas, Scikit-learn",
      github: "https://github.com/khan-0410"
    },

    {
      title: "Resume Parser",
      description:
        "Automated resume parsing system that extracts name, skills, and education details.",
      tech: "Python, Flask, NLP, PostgreSQL",
      github: "https://github.com/khan-0410"
    },

    {
      title: "Real-Time Stock Market Dashboard",
      description:
        "Developed an Interactive dashboard to track live stock market prices and analyze market performance through interactive charts and analytics.",
      tech: "Power BI, Python, Data Analysis",
      github: "https://github.com/khan-0410"
    }

  ];

  return (

    <section
      id="projects"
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
        Projects
      </h1>

      <div style={styles.container}>

        {projects.map((project, index) => (

          <div
            key={index}
            style={styles.card}
          >

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <p>
              <strong>Technologies:</strong> {project.tech}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              style={styles.button}
            >
              View Project
            </a>

          </div>

        ))}

      </div>

    </section>

  );
}

const styles = {

  container: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },

  card: {
    background: "#FCE7F3",
    padding: "25px",
    borderRadius: "20px",
    flex: "1",
    minWidth: "280px",
    transition: "0.3s",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  button: {
    display: "inline-block",
    marginTop: "15px",
    background: "#EC4899",
    color: "white",
    padding: "10px 20px",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold"
  }

};

export default Projects;