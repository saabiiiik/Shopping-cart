import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  resetCart,
} from "../redux/features/cartSlice";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Cart = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-dark text-white">
        <h2 className="text-3xl font-bold text-primary mb-4">
          🤥 Your Cart is Empty
        </h2>
        <Link
          to="/"
          className="bg-primary text-dark px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Go Shopping →
        </Link>
      </div>
    );
  }

  const handleClearCart = () => {
    dispatch(resetCart());
    toast.success("🧹 Cart Cleared Successfully!", {
      style: {
        borderRadius: "10px",
        background: "#1a1a1a",
        color: "#FFD700",
      },
      iconTheme: {
        primary: "#FFD700",
        secondary: "#1a1a1a",
      },
    });
  };

  return (
    <div className="min-h-screen bg-dark text-white p-6">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">
        🛍️ Your Cart
      </h2>

      <div className="max-w-4xl mx-auto bg-light p-6 rounded-2xl shadow-xl">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row justify-between items-center border-b border-gray-700 py-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 object-contain rounded-lg"
              />
              <div>
                <h3 className="font-semibold text-primary text-sm md:text-base">
                  {item.title}
                </h3>
                <p className="text-gray-400">${item.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-3 md:mt-0">
              <button
                onClick={() => dispatch(decreaseQty(item.id))}
                className="px-3 py-1 bg-gray-800 text-white rounded hover:bg-gray-700 transition"
              >
                -
              </button>
              <span className="font-semibold text-lg">{item.quantity}</span>
              <button
                onClick={() => dispatch(increaseQty(item.id))}
                className="px-3 py-1 bg-gray-800 text-white rounded hover:bg-gray-700 transition"
              >
                +
              </button>
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="ml-4 bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white font-semibold transition"
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        {/* Total and Clear Cart */}
        <div className="flex justify-between items-center mt-8">
          <h3 className="text-2xl font-bold text-primary">
            Total: ${total.toFixed(2)}
          </h3>
          <button
            onClick={handleClearCart}
            className="bg-primary text-dark font-semibold px-4 py-2 rounded-lg hover:bg-yellow-300 transition"
          >
            Clear Cart
          </button>
        </div>
      </div>

      <div className="text-center mt-8">
        <Link
          to="/"
          className="text-primary hover:text-yellow-300 underline transition"
        >
          ← iniyum paisa kalayuuu
        </Link>
      </div>
    </div>
  );
};

export default Cart;
