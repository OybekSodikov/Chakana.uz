import React from "react";
import oyna from "../../assets/oyna.png";
import chiziq from "../../assets/chiziq.png";
import komp from "../../assets/komp.svg";

function NavbarPart() {
  return (
    <div className="bg-[#E31E24] pb-10">
      <div className="container mx-auto px-4 md:px-24">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:justify-between">
          <div className="relative w-full lg:w-1/2 mt-10 lg:mt-0">
            <img src={oyna} alt="Oyna" className="w-full h-auto" />
            <div className="absolute bottom-4 left-4 md:left-16 lg:left-32 text-white">
              <p className="text-4xl md:text-5xl lg:text-[64px] font-semibold leading-tight">
                Выгодное сотрудничество с Chakana.uz
              </p>
              <img className="my-4 md:my-5 mb-8 w-32 md:w-40" src={chiziq} alt="Chiziq" />
              <p className="text-lg md:text-xl">Развивайте свой бизнес с Chakana.uz</p>
            </div>
          </div>

          <div className="w-full lg:w-1/2  justify-center lg:justify-end hidden md:block">
            <img src={komp} alt="Kompyuter" className="w-full max-w-md md:max-w-lg" />
          </div>
        </div>

        <div className="flex justify-center lg:justify-start mt-8">
          <button className="text-[#E31E24] text-lg md:text-[20px] bg-white rounded-md px-8 md:px-16 py-3 md:py-5">
            Оставить заявку
          </button>
        </div>

        <p className="text-4xl md:text-5xl text-center text-white mt-12 mb-12 border-b-2 border-white pb-5">
          Chakana - это
        </p>
      </div>
    </div>
  );
}

export default NavbarPart;
