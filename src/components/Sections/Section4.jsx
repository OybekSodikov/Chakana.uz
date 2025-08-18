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
    <div className="container mx-auto w-full my-[4%]">
      <h2 className="text-4xl font-semibold mb-15 text-center  ">
        Наши партнёры
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 justify-items-center">
        {partners.map((logo, index) => (
          <div
            key={index}
            className="max-w-[290px] max-h-[130px] p-10 flex items-center justify-center bg-[#ECEBEB] rounded-xl "
          >
            <img
              src={logo}
              alt={`partner-${index}`}
              className="max-h-[100px] object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Section4;
