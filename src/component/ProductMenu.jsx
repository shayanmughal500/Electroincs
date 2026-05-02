import React, { useState } from "react";
import style from "./ProductMenu.module.css";

const products = [
  {
    id: 1,
    name: "Laptop",
    description: "High performance laptop for gaming and work.",
    price: 1200,
    image: "/images/1leptop.png",
    category: "Computers",
  },
  {
    id: 2,
    name: "Smartphone",
    description: "Latest smartphone with 5G and great cameras.",
    price: 800,
    image: "/images/1phone.jpg",
    category: "Phones",
  },
  {
    id: 3,
    name: "Headphones",
    description: "Noise-canceling wireless headphones.",
    price: 200,
    image: "/images/1headphone.png",
    category: "Accessories",
  },
  {
    id: 4,
    name: "Smartphone",
    description: "High performance laptop for gaming and work.",
    price: 1200,
    image: "/images/4phone.png",
    category: "Phone",
  },
  {
    id: 5,
    name: "Headphones",
    description: "Noise-canceling wireless headphones.",
    price: 200,
    image: "/images/ll.png",
    category: "Accessories",
  },

  {
    id: 6,
    name: "Laptop",
    description: "High performance laptop for gaming and work.",
    price: 1200,
    image: "/images/4leptop.png",
    category: "Computers",
  },
  {
    id: 7,
    name: "Laptop",
    description: "High performance laptop for gaming and work.",
    price: 1200,
    image: "/images/lp.jpg",
    category: "Computers",
  },

  {
    id: 8,
    name: "Headphones",
    description: "Noise-canceling wireless headphones.",
    price: 200,
    image: "/images/h2.jpg",
    category: "Accessories",
  },
  {
    id: 9,
    name: "Headphones",
    description: "Noise-canceling wireless headphones.",
    price: 200,
    image: "/images/h1.jpg",
    category: "Accessories",
  },
  {
    id: 10,
    name: "Smartphone",
    description: "Noise-canceling wireless headphones.",
    price: 200,
    image: "/images/5phone.png",
    category: "Phones",
  },
  {
    id: 11,
    name: "Smartphone",
    description: "Latest smartphone with 5G and great cameras.",
    price: 800,
    image: "/images/3phone.png",
    category: "Phones",
  },
  {
    id: 12,
    name: "Laptop",
    description: "Latest smartphone with 5G and great cameras.",
    price: 800,
    image: "/images/3leptop.png",
    category: "Computers",
  },
  {
    id: 13,
    name: "Headphone",
    description: "Latest smartphone with 5G and great cameras.",
    price: 800,
    image: "/images/h3.jpg",
    category: "Accessories",
  },
  {
    id: 14,
    name: "Smartphone",
    description: "Latest smartphone with 5G and great cameras.",
    price: 800,
    image: "/images/6phone.png",
    category: "Phones",
  },
];

const ProductMenu = ({ addToCart }) => {
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <div>
      <h1 className={style.productmenu_heading}>Electronics Store</h1>

      <div className={style.filter_section}>
        <label className={style.filter_label}>Filter by Category:</label>
        <select
          className={style.filter_select}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Computers">Computers</option>
          <option value="Phones">Phones</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div className={style.productitems}>
        {filteredProducts.map((product) => (
          <div className={style.productitem} key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>
              <strong>${product.price}</strong>
            </p>
            <button
              className={style.primary}
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductMenu;
