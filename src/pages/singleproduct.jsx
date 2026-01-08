import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/features/cartSlice";
import toast from "react-hot-toast";

const SingleProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAdd = () => {
    dispatch(addToCart(product));
    toast.success(`${product.title} added to cart 🛒`, {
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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-dark text-primary text-lg animate-pulse">
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-dark text-red-500 text-xl">
        ❌ Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark text-white py-10 flex justify-center">
      <div className="bg-light rounded-2xl shadow-xl p-8 w-full max-w-4xl flex flex-col md:flex-row gap-10">
        <img
          src={product.image}
          alt={product.title}
          className="w-64 h-64 object-contain mx-auto md:mx-0"
        />

        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-3">
              {product.title}
            </h2>
            <p className="text-gray-300 mb-4">{product.description}</p>
            <p className="text-3xl font-bold text-primary mb-6">
              ${product.price}
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleAdd}
              className="bg-primary text-dark px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
            >
              Add to Cart 💰
            </button>

            <Link
              to="/"
              className="border border-primary text-primary px-6 py-2 rounded-lg hover:bg-primary hover:text-dark transition"
            >
              ← Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
