import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

function HeaderButtom() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get("https://api.chakana.uz/v1/product/header-category")
      .then((res) => {
        console.log(res.data.data);
        setCategories(res.data.data || []);
      })
      .catch((err) => {
        console.error("Kategoriya olishda xatolik:", err);
      });
  }, []);

  return (
    <div className="flex  container mx-auto px-10">
      <div className="flex justify-between container mx-auto mb-5 font-semibold">
        {categories.map((item) => (
          <Link
            key={item.id}
            to={`/catalog/${item.slug || ""}`}
            className="hover:text-red-500 transition text-xl"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default HeaderButtom;
