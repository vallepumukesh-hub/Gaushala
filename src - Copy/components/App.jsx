import { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import ProductList from "./ProductList";
import Cart from "./Cart";
import Footer from "./Footer";

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // 1. Add item to cart or increment quantity if it already exists
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      // If it's a new item, construct its cart shape
      return [...prevCart, { id: product.id, name: product.name, price: product.price, icon: product.icon, qty: 1 }];
    });
  };

  // 2. Change item quantity (handles decrementing or clicking - button)
  const handleChangeQty = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
    );
  };

  // 3. Remove an item entirely from the cart
  const handleRemoveFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Derived states to save renders
  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartIds = cart.map((item) => item.id);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#fafafa", minHeight: "100vh" }}>
      {/* Navbar with active cart counter badge */}
      <Navbar cartCount={totalCartCount} onCartClick={() => setIsCartOpen(true)} />
      
      <Hero />
      <About />
      
      {/* Product list passing added IDs down to render "In Cart" flags */}
      <ProductList onAdd={handleAddToCart} cartIds={cartIds} />
      
      <Footer />

      {/* Conditionally rendering the sliding side-cart */}
      {isCartOpen && (
        <Cart
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onChangeQty={handleChangeQty}
          onRemove={handleRemoveFromCart}
        />
      )}
    </div>
  );
}

export default App;