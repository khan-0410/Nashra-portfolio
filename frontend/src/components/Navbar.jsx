function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>Nashra Khan</h2>

      <ul style={styles.ul}>

        <li>
          <a href="#about" style={styles.link}>About</a>
        </li>
        <li>
          <a href="#education" style={styles.link}>Education</a>
        </li>

        <li>
          <a href="#experience" style={styles.link}>Experience</a>
        </li>
        
        <li>
          <a href="#skills" style={styles.link}>Skills</a>
        </li>

        <li>
          <a href="#projects" style={styles.link}>Projects</a>
        </li>

        <li>
          <a href="#contact" style={styles.link}>Contact</a>
        </li>

      </ul>
    </nav>
  );
}

const styles = {

nav:{
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
  padding:"20px 10%",
  background:"#ede9fe",
  position:"sticky",
  top:"0",
  zIndex:"1000",
  backdropFilter:"blur(10px)"
},

  ul:{
    display:"flex",
    gap:"20px",
    listStyle:"none"
  },

  link:{
    color:"#4c1d95",
    textDecoration:"none"
  }

}

export default Navbar;