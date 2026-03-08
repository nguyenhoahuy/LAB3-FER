import { useEffect, useState } from "react";
import CartItem from "../components/CartItem";
import { getCart, saveCart } from "../utils/cartStorage";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const updateQty = (id, qty) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: qty } : item
    );

    setCart(updated);
    saveCart(updated);
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);

    setCart(updated);
    saveCart(updated);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>

      {cart.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          updateQty={updateQty}
          removeItem={removeItem}
        />
      ))}

      <h2 className="text-xl font-bold mt-6">
        Total: ${total}
      </h2>

    </div>
  );
}