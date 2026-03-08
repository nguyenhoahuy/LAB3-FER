import { useState } from "react";

export default function ProductCard({ product, addToCart }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="border p-4 rounded-lg shadow">
      <img src={product.image} className="w-full h-40 object-cover" />

      <h2 className="text-lg font-bold mt-2">{product.name}</h2>

      <p className="text-green-600">${product.price}</p>

      <input
        type="number"
        value={qty}
        min="1"
        className="border w-16 mt-2"
        onChange={(e) => setQty(Number(e.target.value))}
      />

      <button
        onClick={() => addToCart(product, qty)}
        className="bg-blue-500 text-white px-4 py-2 mt-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}