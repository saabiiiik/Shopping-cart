import React from "react";
import { useDispatch } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../redux/features/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-between border p-4 rounded-lg shadow-sm">
      <div className="flex items-center gap-4">
        <img
          src={item.image}
          alt={item.title}
          className="w-16 h-16 object-contain"
        />
        <div>
          <h4 className="font-semibold">{item.title}</h4>
          <p className="text-gray-500">${item.price}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => dispatch(decreaseQty(item.id))}
          className="bg-gray-300 px-2 py-1 rounded"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => dispatch(increaseQty(item.id))}
          className="bg-gray-300 px-2 py-1 rounded"
        >
          +
        </button>
        <button
          onClick={() => dispatch(removeFromCart(item.id))}
          className="ml-4 text-red-500 hover:underline"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
