import React from "react";
import ProductCard from "../components/ProductCar";
import { products } from "../data/product";
import "../styles/catalog.css";

const Catalog: React.FC = () => {
  return (
    <div className="catalog-container">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default Catalog;
