import React from "react";
import samsung from "../../assets/samsung.png";
import canon from "../../assets/canon.png";

function Section4() {
  const partners = [
    samsung,
    canon,
    samsung,
    canon,
    samsung,
    canon,
    samsung,
    canon,
  ];

  return (
    <div className="container mx-auto w-full my-16 px-4 md:px-10">
      <h2 className="text-4xl md:text-5xl font-semibold mb-12 text-center">
        Наши партнёры
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 justify-items-center">
        {partners.map((logo, index) => (
          <div
            key={index}
            className="w-full max-w-[250px] h-[130px] flex items-center justify-center bg-[#ECEBEB] rounded-xl p-6 sm:p-8"
          >
            <img
              src={logo}
              alt={`partner-${index}`}
              className="max-h-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Section4;
