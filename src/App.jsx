import { useState } from "react";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import CartIcon from "./components/CartIcon";

export default function App() {

  const [cart, setCart] = useState([]);

  const addToCart = (product, qty) => {
    let updatedCart = [...cart];

    const exist = updatedCart.find(p => p.id === product.id);

    if (exist) {
      exist.quantity += qty;
    } else {
      updatedCart.push({ ...product, quantity: qty });
    }

    setCart(updatedCart);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="container">

      <h1>Shopping Cart</h1>

      <CartIcon count={totalItems} />

      <div className="products">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>

    </div>
  );
}