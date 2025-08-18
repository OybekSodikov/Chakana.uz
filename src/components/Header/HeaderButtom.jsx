import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

function HeaderButtom() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get("https://api.chakana.uz/v1/product/header-category")
      .then((res) => {
        setCategories(res.data.data || []);
      })
      .catch((err) => {
        console.error("Kategoriya olishda xatolik:", err);
      });
  }, []);

  return (
    <div className="w-full bg-white hidden md:block">
      <div className="flex flex-wrap gap-4 justify-center md:justify-between container mx-auto px-4 md:px-10 mb-5 font-semibold">
        {categories.map((item) => (
          <Link
            key={item.id}
            to={`/catalog/${item.slug || ""}`}
            className="hover:text-red-500 transition text-base md:text-xl"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default HeaderButtom;
