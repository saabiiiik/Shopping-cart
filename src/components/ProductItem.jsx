import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/features/cartSlice";
import toast from "react-hot-toast";

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(product));
    toast.success(`${product.title} cartileeku thallu 🛒`, {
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
    <div className="bg-light rounded-2xl p-5 shadow-lg hover:shadow-primary/40 transition-all hover:scale-105">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-contain mb-4"
      />
      <h3 className="text-white text-sm font-semibold line-clamp-2">
        {product.title}
      </h3>
      <p className="text-primary font-bold mt-2 mb-4">${product.price}</p>

      <div className="flex justify-between items-center">
        <button
          onClick={handleAdd}
          className="bg-primary text-dark px-3 py-1 rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Add
        </button>

        <Link
          to={`/product/${product.id}`}
          className="text-primary hover:text-yellow-300 transition"
        >
          Details →
        </Link>
      </div>
    </div>
  );
};

export default ProductItem;
