function About() {
  return (

    <section id="about">

      <h1 style={styles.heading}>
        About Me
      </h1>

      <p style={styles.text}>

        I am Nashra Khan, an AI & Data Science student passionate about
        web development, artificial intelligence, and creating modern
        user-friendly applications.

        I enjoy building projects that combine creativity with technology,
        including AI-based systems, dashboards, and full-stack websites.

      </p>

    </section>
  );
}

const styles = {

  heading:{
    fontSize:"40px",
    marginBottom:"20px"
  },

  text:{
    color:"#4B5563",
    lineHeight:"1.8",
    fontSize:"18px"
  }
}

export default About;