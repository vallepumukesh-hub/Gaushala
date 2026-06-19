

import { useState } from "react";
import { PRODUCTS, TABS } from "../data/products";
import ProductCard from "./ProductCard";

function ProductList({ onAdd, cartIds }) {
  // Which tab is selected — default "all"
  const [activeTab, setActiveTab] = useState("all");

  // CO2: Pure derived value — filter without mutating PRODUCTS
  const visibleProducts =
    activeTab === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section id="products" style={styles.section}>
      <h2 style={styles.title}>Our Products</h2>
      <p style={styles.sub}>
        Fresh milk, dairy items and cattle medicines — all in one place.
      </p>

      {/* Filter Tabs */}
      <div style={styles.tabs}>
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            style={{
              ...styles.tabBtn,
              background: activeTab === t.key ? "#2e7d32" : "#fff",
              color:      activeTab === t.key ? "#fff"    : "#333",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div style={styles.grid}>
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAdd}
            isInCart={cartIds.includes(product.id)}
          />
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    maxWidth: 1060,
    margin: "0 auto",
    padding: "56px 24px",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: 700,
    textAlign: "center",
    margin: "0 0 8px",
  },
  sub: {
    textAlign: "center",
    color: "#666",
    fontSize: "0.9rem",
    margin: "0 0 28px",
  },
  tabs: {
    display: "flex",
    justifyContent: "center",
    gap: 10,
    flexWrap: "wrap",
    marginBottom: 28,
  },
  tabBtn: {
    border: "1.5px solid #ccc",
    borderRadius: 6,
    padding: "7px 18px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.85rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 18,
  },
};

export default ProductList;
