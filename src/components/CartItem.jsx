export default function CartItem({ item, updateQty, removeItem }) {
  return (
    <div className="flex justify-between border-b py-3">

      <div>
        <h2 className="font-bold">{item.name}</h2>
        <p>${item.price}</p>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={() => updateQty(item.id, item.quantity - 1)}>-</button>

        <span>{item.quantity}</span>

        <button onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>

        <button
          className="text-red-500"
          onClick={() => removeItem(item.id)}
        >
          Remove
        </button>
      </div>

      <div>${item.price * item.quantity}</div>

    </div>
  );
}