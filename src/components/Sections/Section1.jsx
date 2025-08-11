import React from "react";
import odam from "../../assets/odamcha.png";
function Section1() {
  return (
    <div className=" container mx-auto px-[145px] text-center pb-20">
      <div className="flex gap-[70px] mb-10">
        <div className="max-w-[365px] items-center text-center px-[50px] bg-white shadow-xl rounded-xl relative bottom-10 py-15">
          <div className="bg-[#E31E2426] rounded-full  w-20 p-3 mx-auto">
            <img src={odam} alt="" />
          </div>
          <h2 className="text-2xl font-semibold my-5">
            Более 1 000 000 пользователей
          </h2>
          <p>
            Современный маркетплейс с более 1 000 000 активных пользователей
          </p>
        </div>
        <div className="max-w-[365px] items-center text-center px-[50px] bg-white shadow-xl rounded-xl relative bottom-10 py-15">
          <div className="bg-[#E31E2426] rounded-full  w-20 p-3 mx-auto">
            <img src={odam} alt="" />
          </div>
          <h2 className="text-2xl font-semibold my-5">
            Более 1 000 000 пользователей
          </h2>
          <p>
            Современный маркетплейс с более 1 000 000 активных пользователей
          </p>
        </div>
        <div className="max-w-[365px] items-center text-center px-[50px] bg-white shadow-xl rounded-xl relative bottom-10 py-15">
          <div className="bg-[#E31E2426] rounded-full  w-20 p-3 mx-auto">
            <img src={odam} alt="" />
          </div>
          <h2 className="text-2xl font-semibold my-5">
            Более 1 000 000 пользователей
          </h2>
          <p>
            Современный маркетплейс с более 1 000 000 активных пользователей
          </p>
        </div>
      </div>
      <h2
        style={{
          display: "table",
          borderBottom: "2px solid #E31E24",
          marginLeft: "auto",
          marginRight: "auto",
          paddingBottom: "30px",
        }}
        className="text-5xl"
      >
        Стать партнёром
      </h2>
    </div>
  );
}

export default Section1;
