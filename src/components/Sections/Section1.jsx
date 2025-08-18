import React from "react";
import odam from "../../assets/odamcha.png";

function Section1() {
  const data = [
    {
      title: "Более 1 000 000 пользователей",
      text: "Современный маркетплейс с более 1 000 000 активных пользователей",
    },
    {
      title: "Более 100 000 товаров по Узбекистану",
      text: "Современный маркетплейс с более 1 000 000 активных пользователей",
    },
    {
      title: "Проверка скоринга занимает 2 минуты",
      text: "Современный маркетплейс с более 1 000 000 активных пользователей",
    },
  ];

  return (
    <div className="container mx-auto w-full px-[6%]">
      <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-10">
        {data.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center px-16 bg-white shadow-xl rounded-xl relative bottom-10 py-15 "
          >
            <div className="bg-[#E31E2426] rounded-full w-20 p-3 mb-5">
              <img src={odam} alt="" className="mx-auto" />
            </div>
            <h2 className="text-2xl font-semibold my-3">{item.title}</h2>
            <p
              style={{
                display: "table",
                borderBottom: "2px solid #E31E24",
                marginLeft: "auto",
                marginRight: "auto",
                paddingBottom: "30px",
              }}
              className="px-4"
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <h2
        style={{
          display: "table",
          borderBottom: "2px solid #E31E24",
          marginLeft: "auto",
          marginRight: "auto",
          paddingBottom: "30px",
        }}
        className="text-3xl sm:text-4xl md:text-5xl"
      >
        Стать партнёром
      </h2>
    </div>
  );
}

export default Section1;
