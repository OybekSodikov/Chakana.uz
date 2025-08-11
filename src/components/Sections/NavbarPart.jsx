import React from "react";
import oyna from "../../assets/oyna.png";
import chiziq from "../../assets/chiziq.png";
import komp from "../../assets/komp.svg";

function NavbarPart() {
  return (
    <div className="container mx-auto bg-[#E31E24] pb-10">
      <div className="flex justify-between py-4 px-[104px]"></div>

      <div className="flex flex-wrap items-center cent">
        <div className="relative">
          <img src={oyna} alt="Oyna" />
          <div className="absolute bottom-4 left-32 pr-6 text-white">
            <p className="text-[64px] font-semibold">
              Выгодное сотрудничество с Chakana.uz
            </p>
            <img className="my-5 mb-8" src={chiziq} alt="Chiziq" />
            <p className="text-xl">Развивайте свой бизнес с Chakana.uz</p>
          </div>
        </div>

        <div className="ml-[100px] w-[620px]">
          <img src={komp} alt="Kompyuter" />
        </div>
      </div>

      <button className="text-[#E31E24] text-[20px] bg-white rounded-md px-16 py-5 ml-[120px] mb-20">
        Оставить заявку
      </button>
      <p
        style={{
          display: "table",
          borderBottom: "2px solid #fff",
          marginLeft: "auto",
          marginRight: "auto",
          paddingBottom: "20px",
        }}
        className="text-5xl text-center text-white mb-12"
      >
        Chakana - это
      </p>
    </div>
  );
}

export default NavbarPart;
