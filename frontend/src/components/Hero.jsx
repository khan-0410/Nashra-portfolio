function Hero() {
  return (
    <section style={styles.hero}>
      <div style={styles.left}>
        <h1 style={styles.heading}>
          Hi, I'm Nashra Khan 👋
        </h1>

        <h2 style={styles.subheading}>
          AI & Data Science Student
        </h2>

        <p style={styles.text}>
          Passionate about Artificial Intelligence,
          Web Development, Data Analytics,
          and building modern user-friendly applications.
        </p>

        <div style={styles.buttons}>
          <a
            href="#projects"
            style={styles.buttonPink}
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            download
            style={styles.button}
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "0 10%",
    background: "#F8F5FF",
    textAlign: "center"
  },

  left: {
    maxWidth: "800px"
  },

  heading: {
    fontSize: "60px",
    color: "#1F2937",
    marginBottom: "10px"
  },

  subheading: {
    fontSize: "28px",
    color: "#EC4899",
    marginBottom: "20px"
  },

  text: {
    lineHeight: "1.8",
    fontSize: "20px",
    color: "#4B5563",
    marginBottom: "30px"
  },

  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  },

  buttonPink: {
    background: "#EC4899",
    color: "white",
    padding: "15px 30px",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: "bold"
  },

  button: {
    background: "#DDD6FE",
    color: "#1F2937",
    padding: "15px 30px",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: "bold"
  }
};

export default Hero;