import React from "react";
import tayoqcha from "../../assets/tayoqcha.png";
import tayoqcha2 from "../../assets/tayoqcha2.png";

function Section2() {
  const steps = [
    {
      num: 1,
      text: "Подпишите договор и получите реквизиты в любом отделении АКБ «Агробанк», в котором вам удобно обслуживать банковский счет и пользоваться e-POS терминалом.",
      file: true,
      tayoqcha: tayoqcha,
    },
    {
      num: 2,
      text: "Заключить договор на подключение к розничной платформе Chakana.uz.",
      file: true,
      tayoqcha: tayoqcha2,
    },
    {
      num: 3,
      text: "Введите цены на товары",
      file: true,
      tayoqcha: tayoqcha2,
    },
    {
      num: 4,
      text: "После выполнения вышеуказанных операций заархивируйте файлы и отправьте их телеграммой на @chakanauzbot.",
      file: false,
      tayoqcha: tayoqcha2,
    },
    {
      num: 5,
      text: "Получайте дополнительный источник дохода и выводите свой бизнес на новый уровень",
      file: false,
    },
  ];

  return (
    <div className="bg-[#E31E24] container mx-auto p-6 lg:p-[5%] my-[4%] flex flex-col lg:flex-row gap-8">
      <div className="text-white lg:w-1/2 py-[15%] px-[2%] ">
        <h2 className="text-3xl lg:text-[40px] font-bold mb-2">Как стать партнёром?</h2>
        <p className="text-[16px] lg:text-[22px] leading-relaxed">
          Маркетплейс Chakana.uz работает с юридическими лицами и индивидуальными предпринимателями,
          зарегистрированными в Республике Узбекистан. Чтобы подключиться к Маркетплейс, выполните следующие действия:
        </p>
      </div>

      <div className="lg:w-1/2 space-y-6">
        {steps.map((step, i) => (
          <div key={i} className="flex gap-4 items-start">
            <div className="flex flex-col items-center">
              <div className="bg-white rounded-full w-14 h-14 flex items-center justify-center font-bold text-lg">
                {step.num}
              </div>
              {step.tayoqcha && <img  src={step.tayoqcha} alt="" />}
            </div>
            <div className="text-white">
              <p>{step.text}</p>
              {step.file && (
                <button className="text-[14px] lg:text-[16px] p-2 rounded-xl border mt-2 hover:bg-white hover:text-[#E31E24] transition">
                  Загрузить файл
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Section2;
