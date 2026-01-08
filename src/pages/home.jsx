import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  fetchCategories,
  fetchProductsByCategory,
} from "../redux/features/productSlice";
import ProductList from "../components/ProductList";

const Home = () => {
  const dispatch = useDispatch();
  const { categories, products, loading, error } = useSelector(
    (state) => state.products
  );
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);
  
  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === "all") {
      dispatch(fetchProducts());
    } else {
      dispatch(fetchProductsByCategory(cat));
    }
  };

  return (
    <div className="bg-dark min-h-screen text-white flex flex-col items-center p-6">
      <div className="flex flex-wrap justify-center gap-4 mb-10 mt-10">
        <button
          onClick={() => handleCategoryChange("all")}
          className={`px-5 py-2 rounded-full font-semibold text-sm transition duration-200 ${
            selectedCategory === "all"
              ? "bg-primary text-dark"
              : "bg-light text-primary hover:bg-yellow-700/20"
          }`}
        >
          All
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`capitalize px-5 py-2 rounded-full font-semibold text-sm transition duration-200 ${
              selectedCategory === cat
                ? "bg-primary text-dark"
                : "bg-light text-primary hover:bg-yellow-700/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-primary text-lg animate-pulse">Loading..</p>
      ) : error ? (
        <p className="text-red-400 text-lg">{error}</p>
      ) : (
        <div className="w-full max-w-6xl">
          <ProductList products={products} />
        </div>
      )}
    </div>
  );
};

export default Home;
