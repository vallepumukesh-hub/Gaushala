

function Hero() {
  return (
    <section style={styles.hero}>
      <h1 style={styles.title}>Pure Milk & Dairy, Delivered Daily</h1>
      <p style={styles.sub}>
        Farm-fresh milk, dairy products and cow-health medicines from
        our 300+ cow farm in Ibrahimpatnam, Hyderabad.
      </p>
      <a href="#products" style={styles.btn}>See Products</a>
    </section>
  );
}

const styles = {
  hero: {
    background: "#2e7d32",
    padding: "64px 24px",
    textAlign: "center",
  },
  title: {
    color: "#fff",
    fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
    fontWeight: 700,
    margin: "0 0 14px",
  },
  sub: {
    color: "#c8e6c9",
    fontSize: "1rem",
    lineHeight: 1.7,
    maxWidth: 520,
    margin: "0 auto 24px",
  },
  btn: {
    display: "inline-block",
    background: "#fff",
    color: "#2e7d32",
    padding: "11px 28px",
    borderRadius: 8,
    fontWeight: 700,
    textDecoration: "none",
  },
};

export default Hero;
