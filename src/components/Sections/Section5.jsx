import React, { useState } from "react";
import { CreditCardOutlined, PhoneOutlined } from "@ant-design/icons";
import Location01Icon from "../../assets/location-01-stroke-rounded";
import InputMask from "react-input-mask";

function Section5() {
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", phone);
  };

  return (
    <div
      style={{ backgroundImage: `url("/fon.png")` }}
      className="mx-auto container bg-cover bg-center min-h-[886px] flex flex-col items-center text-white px-4"
    >
      <h2 className="text-4xl md:text-5xl font-bold my-10 text-center">
        Остались вопросы?
      </h2>
      <p className="mb-8 text-center text-lg md:text-xl">
        Оставьте заявку и наши менеджеры свяжутся с вами в ближайшее время
      </p>

      <div className="bg-white px-6 md:px-10 py-10 rounded-lg shadow-lg w-full max-w-md md:max-w-lg">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Название вашей организации"
            className="p-4 text-gray-700 rounded-md border border-gray-300 focus:outline-none focus:border-red-500 placeholder-gray-400 w-full"
          />

          <InputMask
            mask="+998 (99) 999-99-99"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          >
            {(inputProps) => (
              <input
                {...inputProps}
                type="tel"
                className="p-4 text-gray-700 rounded-md border border-red-400 focus:outline-none focus:border-red-500 placeholder-gray-400 w-full"
                placeholder="+998 (__) ___-__-__"
              />
            )}
          </InputMask>

          <input
            type="email"
            placeholder="Ваш email"
            className="p-4 text-gray-700 rounded-md border border-gray-300 focus:outline-none focus:border-red-500 placeholder-gray-400 w-full"
          />

          <button
            type="submit"
            className="bg-red-500 hover:bg-red-600 text-white py-4 rounded-md text-lg font-medium transition"
          >
            Оставить заявку
          </button>
        </form>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-12 text-xl md:text-2xl">
        <div className="flex flex-col items-center text-center max-w-[230px]">
          <Location01Icon className="mb-2" />
          <h2>Ташкент, ул Олмазор, 3А</h2>
        </div>
        <div className="flex flex-col items-center text-center max-w-[200px]">
          <PhoneOutlined className="mb-2" />
          <h2>+998 78 777 89 89</h2>
        </div>
        <div className="flex flex-col items-center text-center max-w-[250px]">
          <CreditCardOutlined className="mb-2" />
          <h2>chakana@example.com</h2>
        </div>
      </div>
    </div>
  );
}

export default Section5;
