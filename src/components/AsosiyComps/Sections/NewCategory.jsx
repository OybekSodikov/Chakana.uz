import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

function ProductCard({ image, name, priceFull, priceMonth, rating, isNew }) {
  return (
    <div className="w-full sm:w-[180px] md:w-[220px] lg:w-[240px] bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition flex flex-col">
      <div className="relative">
        {isNew && (
          <span className="absolute top-2 left-2 bg-teal-600 text-white text-xs px-2 py-1 rounded-full">
            Новинка
          </span>
        )}
        <img
          src={image}
          alt={name}
          className="w-full h-[140px] sm:h-[160px] md:h-[180px] object-contain mb-3"
        />
      </div>
      <h3 className="text-sm font-medium line-clamp-2 mb-2">{name}</h3>
      <div className="flex items-center gap-1 text-yellow-400 text-sm mb-1">
        {"★".repeat(Math.round(rating)) || "☆☆☆☆☆"}
        <span className="text-gray-400 text-xs">(0 отзывов)</span>
      </div>
      <p className="text-lg font-bold text-black">{priceFull.toLocaleString()} сум</p>
      {priceMonth && (
        <p className="text-gray-500 text-sm">{priceMonth.toLocaleString()} сум / ой</p>
      )}
    </div>
  );
}

function AksesuarPage() {
  const [products, setProducts] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    axios
      .get(`https://api.chakana.uz/v1/site/new-products`)
      .then((response) => {
        setProducts(response.data.data.news || []);
      })
      .catch((err) => {
        console.error("API error:", err);
        setProducts([]);
      });
  }, []);

  if (!products.length) {
    return <div className="text-center font-bold text-xl py-6">Loading...</div>;
  }

  const visibleProducts = showAll ? products : products.slice(0, 6);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-10">
      <h2 className="text-2xl font-bold uppercase my-6 text-center">Новинки</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 sm:gap-8">
        {visibleProducts.map((item) => (
          <Link
            to={`/product/${item.id}`}
            key={item.id}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ProductCard
              image={item.image}
              name={item.name_ru}
              priceFull={item.price_full}
              priceMonth={item.price_month}
              rating={item.product_rating?.total_rating || 0}
              isNew={item.new}
            />
          </Link>
        ))}
      </div>

      {products.length > 6 && !showAll && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setShowAll(true)}
            className="px-6 py-2 bg-white text-red-500 border border-red-500 rounded-lg font-semibold hover:bg-red-500 transition hover:text-white"
          >
            Показать ещё +
          </button>
        </div>
      )}
    </div>
  );
}

export default AksesuarPage;
