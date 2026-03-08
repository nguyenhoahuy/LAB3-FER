import { ShoppingCart } from "lucide-react";

export default function CartIcon({ count }) {
  return (
    <div className="relative">
      <ShoppingCart size={28} />

      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
        {count}
      </span>
    </div>
  );
}