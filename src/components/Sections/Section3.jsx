import React from "react";

function Section3() {
  const advantages = [
    {
      title: "всего 3% комиссии",
      text: "3% комиссия маркетплейса за сделку всего. Быстрые выплаты партнёру на счёт.",
      title2: "3%",
    },
    {
      title: "без первоначального взноса",
      text: "Мы доставляем товары по всей стране в кратчайшие сроки.",
      title2: "0%",
    },
    {
      title: "Лимит до 50 000 000 сум",
      text: "Вся продукция проходит строгий контроль качества.",
      title2: "50 000 000 сум",
    },
    {
      title: "Срок кредитования - 24 месяца",
      text: "Поддерживаем все популярные способы оплаты.",
      title2: "24 мес",
    },
    {
      title: "получение лимита - 2 минуты",
      text: "Наша команда всегда готова помочь вам в любое время.",
      title2: "2 мин",
    },
  ];

  return (
    <div className="container mx-auto w-full text-center px-4">
      <h2 className="text-4xl font-semibold mb-10">Наши преимущества</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:px-[10%]">
        {advantages.map((item, index) => (
          <div
            key={index}
            className={`bg-white border border-red-500 rounded-xl p-8 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl
              ${index === advantages.length - 1 ? "sm:col-span-2 mx-auto w-full sm:w-1/2" : ""}`}
          >
            <div className="text-4xl text-red-500 font-bold mb-4">
              {item.title2}
            </div>
            <h2 className="text-2xl font-semibold mb-3">{item.title}</h2>
            <p className="text-gray-600">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Section3;
