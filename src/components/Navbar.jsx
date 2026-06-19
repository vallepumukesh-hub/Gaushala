

function Navbar({ cartCount, onCartClick }) {
  return (
    <nav style={styles.navbar}>
      <span style={styles.brand}>🐄 Gaushala Farms</span>
      <button onClick={onCartClick} style={styles.cartBtn}>
        Cart
        {cartCount > 0 && (
          <span style={styles.badge}>{cartCount}</span>
        )}
      </button>
    </nav>
  );
}

const styles = {
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "#fff",
    borderBottom: "1px solid #ddd",
    padding: "0 24px",
    height: 56,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    fontWeight: 700,
    fontSize: "1.05rem",
    color: "#2e7d32",
  },
  cartBtn: {
    background: "#2e7d32",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "8px 18px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.9rem",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  badge: {
    background: "#e65100",
    color: "#fff",
    borderRadius: 999,
    padding: "1px 7px",
    fontSize: "0.72rem",
    fontWeight: 700,
  },
};

export default Navbar;
