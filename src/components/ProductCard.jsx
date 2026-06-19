

import { useState } from "react";
import { formatPrice } from "../utils/formatPrice";

function ProductCard({ product, onAdd, isInCart }) {
  // Local state — only this card tracks its own "Added!" label
  const [showAdded, setShowAdded] = useState(false);

  function handleClick() {
    onAdd(product);           // tell App to update cart
    setShowAdded(true);       // show feedback
    setTimeout(() => setShowAdded(false), 1000); // reset after 1s
  }

  // Background color depends on category
  const bgColor = {
    milk:     "#f0faf2",
    dairy:    "#fffbf0",
    medicine: "#f0f5ff",
  };

  return (
    <div style={{ ...styles.card, background: bgColor[product.category] }}>

      {/* Green "In Cart" bar at top of card */}
      {isInCart && <div style={styles.inCartTag}>In Cart</div>}

      <div style={styles.icon}>{product.icon}</div>
      <div style={styles.name}>{product.name}</div>
      <div style={styles.desc}>{product.desc}</div>
      <div style={styles.unit}>{product.unit}</div>

      <div style={styles.row}>
        <span style={styles.price}>{formatPrice(product.price)}</span>
        <button onClick={handleClick} style={styles.addBtn}>
          {showAdded ? "Added!" : "+ Add"}
        </button>
      </div>

    </div>
  );
}

const styles = {
  card: {
    borderRadius: 10,
    padding: "18px 16px",
    border: "1px solid #e0e0e0",
    display: "flex",
    flexDirection: "column",
    gap: 6,
    position: "relative",
  },
  inCartTag: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    background: "#2e7d32",
    color: "#fff",
    fontSize: "0.68rem",
    fontWeight: 700,
    textAlign: "center",
    padding: "3px 0",
    borderRadius: "10px 10px 0 0",
  },
  icon:  { fontSize: "1.8rem", marginTop: 10 },
  name:  { fontWeight: 700, fontSize: "0.96rem" },
  desc:  { fontSize: "0.8rem", color: "#555", lineHeight: 1.5 },
  unit:  { fontSize: "0.74rem", color: "#999" },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  price: {
    fontWeight: 700,
    fontSize: "1.05rem",
    color: "#2e7d32",
  },
  addBtn: {
    background: "#333",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "6px 14px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.8rem",
  },
};

export default ProductCard;
