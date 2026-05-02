import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import ProductMenu from "./component/ProductMenu";
import Cart from "./component/Cart";
import CheckoutPage from "./component/CheckoutPage";
import FeedbackPage from "./component/FeedbackPage";

function App() {
  const [cart, setCart] = useState([]);
  let message = "Hello ESLint";   // single quotes, no semicolon
  let unused = "this is unused";   // unused variable
  console.log(message);  
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (cartItem) => cartItem.id === product.id
      );
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === product.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const updateCartItemQuantity = (id, delta) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <Router>
      <div>
        <Navbar cart={cart} />
        <Routes>
          <Route path="/" element={<ProductMenu addToCart={addToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                updateCartItemQuantity={updateCartItemQuantity}
                removeFromCart={removeFromCart}
              />
            }
          />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
