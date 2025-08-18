import axios from "axios";
import React, { useEffect, useState } from "react";

function TopCategoriesPage() {
  const [product, setProduct] = useState([]);

  const colors = [
    "rgb(227, 30, 36)",
    "rgb(234, 234, 232)",
    "rgb(32, 63, 93)",
    "rgb(255, 255, 255)",
    "rgb(106, 61, 166)",
    "rgb(146, 87, 93)",
    "rgb(0, 160, 255)",
    "rgb(242, 153, 74)",
    "rgb(227, 30, 36)",
    "rgb(234, 234, 232)",
    "rgb(32, 63, 93)",
    "rgb(255, 255, 255)",
  ];

  useEffect(() => {
    axios
      .get("https://api.chakana.uz/v1/site/top-home-categories")
      .then((res) => {
        const categories = res?.data?.data?.categories;
        setProduct(Array.isArray(categories) ? categories : []);
      })
      .catch((err) => {
        console.error("API error:", err);
        setProduct([]);
      });
  }, []);

  return (
    <div className="mx-auto container mt-5 px-4 sm:px-6 lg:px-10">
      <h2 className="font-bold text-[20px] leading-[26px] my-8 uppercase text-black text-center sm:text-left">
        топ-категории
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {product.length > 0 ? (
          product.map((item, index) => {
            const bgColor = colors[index % colors.length];
            const isLight =
              bgColor === "rgb(255, 255, 255)" ||
              bgColor === "rgb(234, 234, 232)";
            const textColor = isLight
              ? "rgb(79, 79, 79)"
              : "rgb(255, 255, 255)";
            return (
              <div
                key={item.id}
                style={{ backgroundColor: bgColor, color: textColor }}
                className="flex flex-col items-center text-center py-[25px] px-[5px] rounded w-full h-[229px] hover:shadow-lg cursor-pointer transition-transform transform hover:scale-105"
              >
                <img
                  className="w-[100px] h-auto object-contain transition-all duration-300 transform hover:scale-110"
                  src={item.image}
                  alt={item.name}
                />
                <h2
                  className={`text-sm font-medium mt-2 ${
                    isLight ? "text-black" : "text-white"
                  }`}
                >
                  {item.name}
                </h2>
                <button
                  className={`mt-auto px-3 py-1 rounded border cursor-pointer transition ${
                    isLight
                      ? "border-black text-black hover:bg-black hover:text-white"
                      : "border-white text-white hover:bg-white hover:text-black"
                  }`}
                >
                  Смотреть
                </button>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 text-center w-full py-6">Yuklanmoqda...</p>
        )}
      </div>
    </div>
  );
}

export default TopCategoriesPage;
