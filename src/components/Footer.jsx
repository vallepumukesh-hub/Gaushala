

function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© 2025 Gaushala Farms, Hyderabad</p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#1a1a1a",
    padding: "24px",
  },
  text: {
    textAlign: "center",
    color: "#888",
    fontSize: "0.78rem",
    margin: 0,
  },
};

export default Footer;
