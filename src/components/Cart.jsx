// components/Cart.jsx
function Cart({ cart, onClose, onChangeQty, onRemove }) {
  // Compute total internally — totalPrice is not passed as a prop
  const totalPrice = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * item.qty,
    0
  );

  return (
    <div className="cart-sidebar">
      <button onClick={onClose}>Close</button>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {/* List of items */}
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <span>{item.name}</span>
              <span> (₹{item.price} x {item.qty})</span>
              <button onClick={() => onChangeQty(item.id, item.qty - 1)}>-</button>
              <button onClick={() => onChangeQty(item.id, item.qty + 1)}>+</button>
              <button onClick={() => onRemove(item.id)}>Remove</button>
            </div>
          ))}

          {/* --- THE BILLING DISPLAY --- */}
          <div className="cart-billing" style={{ marginTop: "20px", borderTop: "1px solid #ccc", paddingTop: "10px" }}>
            <h3>Total Bill: ₹{totalPrice.toFixed(2)}</h3>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;