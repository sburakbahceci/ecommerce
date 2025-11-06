import React from "react";
import ProductCard from "../components/ProductCard";

const Home: React.FC = () => {
  return (
    <div className="p-6 grid grid-cols-4 gap-6">
      <ProductCard
        product={{
          title: "Telefon",
          price: 15000,
          imageUrl: "https://via.placeholder.com/200"
        }}
      />
      <ProductCard
        product={{
          title: "Laptop",
          price: 32000,
          imageUrl: "https://via.placeholder.com/200"
        }}
      />
    </div>
  );
};

export default Home;
