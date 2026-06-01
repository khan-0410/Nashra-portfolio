function Experience() {
  return (
    <section
      id="experience"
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
        Experience
      </h1>

      <div style={styles.card}>
        <h2>Deloitte - Data Analytics Virtual Internship</h2>
        <p>June 2025</p>
      </div>

      <div style={styles.card}>
        <h2>Codec Technologies - Python Development Intern</h2>
        <p>May 2025 - May 2025</p>
      </div>

      <div style={styles.card}>
        <h2>SkillCraft - Data Science Intern</h2>
        <p>May 2025 - May 2025</p>
      </div>
    </section>
  );
}

const styles = {
  card: {
    background: "#FCE7F3",
    padding: "25px",
    marginBottom: "20px",
    borderRadius: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }
};

export default Experience;