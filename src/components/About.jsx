

const POINTS = [
  "Open pasture, grass-fed cows",
  "No hormones or artificial preservatives",
  "Same-day delivery in Hyderabad",
  "Daily veterinary health checks",
];

function About() {
  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Why Choose Us?</h2>
      <p style={styles.sub}>
        Running since 2011 — indigenous Gir and Sahiwal cows on natural pastures.
      </p>
      <div style={styles.grid}>
        {POINTS.map((point) => (
          <div key={point} style={styles.card}>
            <span style={styles.check}>✓</span>
            {point}
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    background: "#fff",
    padding: "56px 24px",
    textAlign: "center",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: 700,
    margin: "0 0 8px",
  },
  sub: {
    color: "#666",
    fontSize: "0.9rem",
    margin: "0 0 28px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 12,
    maxWidth: 780,
    margin: "0 auto",
  },
  card: {
    background: "#f4faf5",
    borderRadius: 8,
    padding: "14px 16px",
    fontSize: "0.88rem",
    textAlign: "left",
    border: "1px solid #d8eddb",
  },
  check: {
    color: "#2e7d32",
    fontWeight: 700,
    marginRight: 8,
  },
};

export default About;
