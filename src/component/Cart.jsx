import React from "react";

const Cart = ({ cart, updateCartItemQuantity, removeFromCart }) => {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Your Cart</h1>
      {cart.length === 0 ? (
        <p style={styles.emptyCart}>Your cart is empty!</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} style={styles.cartItem}>
              <div style={styles.itemInfo}>
                <h3 style={styles.itemName}>{item.name}</h3>
                <p style={styles.itemPrice}>
                  ${item.price} x {item.quantity}
                </p>
              </div>
              <div style={styles.itemActions}>
                <button
                  style={styles.button}
                  onClick={() => updateCartItemQuantity(item.id, -1)}
                >
                  -
                </button>
                <button
                  style={styles.button}
                  onClick={() => updateCartItemQuantity(item.id, 1)}
                >
                  +
                </button>
                <button
                  style={{ ...styles.button, backgroundColor: "#e74c3c" }}
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <h2 style={styles.totalPrice}>
            Total Price: ${totalPrice.toFixed(2)}
          </h2>
        </div>
      )}
    </div>
  );
};

// Styles object
const styles = {
  container: {
    padding: "20px",
    maxWidth: "900px",
    margin: "0 auto",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
  },
  title: {
    textAlign: "center",
    fontSize: "28px",
    color: "#1E3A8A",
    marginBottom: "20px",
  },
  emptyCart: {
    textAlign: "center",
    fontSize: "20px",
    color: "#999",
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    marginBottom: "10px",
    backgroundColor: "#fff",
    borderRadius: "6px",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
  },
  itemInfo: {
    maxWidth: "60%",
  },
  itemName: {
    fontSize: "20px",
    margin: "0",
    color: "#333",
  },
  itemPrice: {
    fontSize: "16px",
    color: "#555",
  },
  itemActions: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  button: {
    padding: "8px 15px",
    backgroundColor: "#1E3A8A",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background-color 0.3s",
  },
  buttonRemove: {
    backgroundColor: "#e74c3c",
  },
  buttonHover: {
    backgroundColor: "#333",
  },
  totalPrice: {
    textAlign: "right",
    fontSize: "24px",
    fontWeight: "bold",
    marginTop: "20px",
    color: "#1E3A8A",
  },
};

export default Cart;
