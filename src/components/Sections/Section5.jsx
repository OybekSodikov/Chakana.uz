import React from "react";
import fon from "../../../public/fon.png";
import { CreditCardOutlined, PhoneOutlined } from "@ant-design/icons";
import Location01Icon from "../../assets/location-01-stroke-rounded";

function Section5() {
  return (
    <div
      style={{ backgroundImage: `url(${fon})` }}
      className="mx-auto container bg-cover bg-center h-[886px] flex flex-col items-center  text-white "
    >
      <h2 className="text-4xl font-bold my-[60px]">Остались вопросы?</h2>
      <p className="mb-8 text-center ">
        Оставьте заявку и наши менеджеры свяжутся с вами в ближайшее время
      </p>

      <div className="bg-white px-[20px] py-[40px] rounded-lg shadow-lg  w-[600px] h-[450px]">
        <form className="flex flex-col gap-10">
          <input
            type="text"
            placeholder="Название вашей организации"
            className="p-4 text-gray-700 rounded-md border border-gray-300 focus:outline-none focus:border-red-500 placeholder-gray-400"
          />
          <input
            type="number"
            placeholder="Ваш номер телефона"
            className="p-4 text-gray-700 rounded-md border border-gray-300 focus:outline-none focus:border-red-500 placeholder-gray-400"
          />
          <input
            type="text"
            placeholder="Название вашей организации"
            className="p-4 text-gray-700 rounded-md border border-gray-300 focus:outline-none focus:border-red-500 placeholder-gray-400"
          />

          <button
            type="submit"
            className="bg-red-500 hover:bg-red-600 text-white py-4 rounded-md text-lg font-medium transition"
          >
            Оставить заявку
          </button>
        </form>
      </div>

      <div className="mt-20 flex gap-12 text-xl">
        <div className="items-center text-center ">
          <div className=" mx-18">
            {" "}
            <Location01Icon />
          </div>
          <h2> Ташкент, ул Олмазор, 3А</h2>
        </div>
        <div className="items-center text-center">
          <PhoneOutlined />
          <h2>+998 78 777 89 89</h2>
        </div>
        <div className="items-center text-center">
          <CreditCardOutlined />
          <h2> chakana@example.com</h2>
        </div>
      </div>
    </div>
  );
}

export default Section5;
