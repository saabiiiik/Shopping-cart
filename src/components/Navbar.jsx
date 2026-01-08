import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const { cartItems } = useSelector((state) => state.cart);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-primary text-dark py-4 px-6 flex justify-between items-center shadow-[0_0_15px_#FFD700] sticky top-0 z-50">
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-extrabold flex items-center gap-2 hover:text-yellow-800 transition duration-200"
      >
        🛍️ Shopify
      </Link>

      {/* Links */}
      <div className="flex items-center gap-6 text-base font-semibold">
        <Link
          to="/"
          className="hover:text-yellow-800 transition duration-200"
        >
          🏠 Home
        </Link>

        <Link
          to="/cart"
          className="flex items-center gap-2 hover:text-yellow-800 transition duration-200"
        >
          🛒 Cart
          {totalCount > 0 && (
            <span className="bg-dark text-primary text-xs font-bold px-2 py-0.5 rounded-full">
              {totalCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
