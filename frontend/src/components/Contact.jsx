function Contact() {

  return (

    <section
      id="contact"
      style={{
        padding: "80px 10%",
        textAlign: "center"
      }}
    >

      <h1
        style={{
          fontSize: "50px",
          marginBottom: "20px",
          color: "#1F2937"
        }}
      >
        Let’s Connect ✨
      </h1>

      <p
        style={{
          color: "#4B5563",
          marginBottom: "40px",
          fontSize: "18px"
        }}
      >
        Feel free to connect with me through LinkedIn,
        GitHub, Email, or download my resume.
      </p>

      <div style={styles.container}>

        <a
          href="https://www.linkedin.com/in/nashrakhan2005/"
          target="_blank"
          style={styles.button}
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/khan-0410"
          target="_blank"
          style={styles.button}
        >
          GitHub
        </a>

        <a
          href="mailto:nashrakhan0410@gmail.com"
          style={styles.button}
        >
          Email
        </a>

        <a
          href="/resume.pdf"
          download
          style={styles.buttonPink}
        >
          Download Resume
        </a>

      </div>

    </section>
  );
}

const styles = {

  container: {

    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"

  },

  button: {

    background: "#DDD6FE",
    color: "#1F2937",
    padding: "15px 25px",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"

  },

  buttonPink: {

    background: "#EC4899",
    color: "white",
    padding: "15px 25px",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"

  }

};

export default Contact;