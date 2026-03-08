import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import CartIcon from "../components/CartIcon";
import { products } from "../data/products";
import { getCart, saveCart } from "../utils/cartStorage";

export default function Home() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const addToCart = (product, qty) => {
    let updatedCart = [...cart];

    const existing = updatedCart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += qty;
    } else {
      updatedCart.push({ ...product, quantity: qty });
    }

    setCart(updatedCart);
    saveCart(updatedCart);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="p-6">

      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Product List</h1>
        <CartIcon count={totalItems} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>

    </div>
  );
}