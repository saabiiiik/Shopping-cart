import React from "react";
import ProductItem from "./ProductItem";

const ProductList = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-10">
        No products available 😢
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
