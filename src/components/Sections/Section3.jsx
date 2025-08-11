import React from "react";

function Section3() {
  const advantages = [
    {
      title: "всего 3% комиссии",
      text: "3% комиссия маркетплейса за сделку всего Быстрые выплаты за сделку партнёру на счёт",
      title2: "3%",
    },
    {
      title: "без первоначального взноса",
      text: "Мы доставляем товары по всей стране в кратчайшие сроки",
      title2: "0%",
    },
    {
      title: "Лимит до 50 000 000 сум",
      text: "Вся продукция проходит строгий контроль качества",
      title2: "50 000 000 сум",
    },
    {
      title: "Срок кредитования - 24 месяца",
      text: "Поддерживаем все популярные способы оплаты",
      title2: "24 мес",
    },
    {
      title: "получение лимита - 2 минуты",
      text: "Наша команда всегда готова помочь вам в любое время",
      title2: "2 мин",
    },
  ];

  return (
    <div className="container mx-auto px-[177px] py-[70px] text-center">
      <h2 className="text-4xl font-semibold mb-10">Наши преимущества</h2>
      <div className="grid grid-cols-2 gap-10 justify-between items-center">
        {advantages.map((item, index) => (
          <div
            key={index}
            className={`max-w-[550px] max-h-[334px] items-center text-center px-[50px] bg-white border border-red-500 rounded-xl py-15
              transition-all duration-300 transform hover:scale-102 hover:shadow-xl
              ${index === advantages.length - 1 ? "col-span-2 mx-auto" : ""}`}
          >
            <div className="text-4xl text-red-500 font-bold mx-auto">
              {item.title2}
            </div>
            <h2 className="text-2xl font-semibold my-5">{item.title}</h2>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Section3;
