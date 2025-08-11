import React from "react";
import tayoqcha from "../../assets/tayoqcha.png";
import tayoqcha2 from "../../assets/tayoqcha2.png";
function Setion2() {
  return (
    <div className="bg-[#E31E24] flex justify-between container mx-auto pr-[110px] pl-[100px]">
      <div className=" py-[205px] text-white w-[750px] ">
        <h2 className="text-[40px]   my-6">Как стать партнёром?</h2>
        <p className="pr-30 text-[18px]">
          Маркетплейс Chakana.uz работает с юридическими лицами и
          индивидуальными предпринимателями, зарегистрированными в Республике
          Узбекистан. Чтобы подключиться к Маркетплейс, выполните следующие
          действия:
        </p>
      </div>
      <div className="items-start text-start w-[750px]">
        <div className="flex gap-6 mt-[60px]">
          <div>
            <div className=" bg-white rounded-full w-14 p-4 text-center">1</div>
            <img className="ml-6" src={tayoqcha} alt="" />
          </div>
          <div className="text-white">
            <p>
              Подпишите договор и получите реквизиты в любом отделении АКБ
              «Агробанк», в котором вам удобно обслуживать банковский счет и
              пользоваться e-POS терминалом.
            </p>
            <button className="text-[16px] p-2 rounded-xl border mt-2">
              Загрузить файл
            </button>
          </div>
        </div>
        <div className="flex gap-6 ">
          <div>
            <div className=" bg-white rounded-full w-14 p-4 text-center">2</div>
            <img className="ml-6" src={tayoqcha2} alt="" />
          </div>
          <div className="text-white">
            <p>
              Заключить договор на подключение к розничной платформе Chakana.uz.
            </p>
            <button className="text-[16px] p-2 rounded-xl border mt-2">
              Загрузить файл
            </button>
          </div>
        </div>
        <div className="flex gap-6 ">
          <div>
            <div className=" bg-white rounded-full w-14 p-4 text-center">3</div>
            <img className="ml-6" src={tayoqcha2} alt="" />
          </div>
          <div className="text-white">
            <p>Введите цены на товары</p>
            <button className="text-[16px] p-2 rounded-xl border mt-2">
              Загрузить файл
            </button>
          </div>
        </div>
        <div className="flex gap-6 ">
          <div>
            <div className=" bg-white rounded-full w-14 p-4 text-center">4</div>
            <img className="ml-6" src={tayoqcha2} alt="" />
          </div>
          <div className="text-white">
            <p>
              После выполнения вышеуказанных операций заархивируйте файлы и
              отправьте их телеграммой на @chakanauzbot.
            </p>
          </div>
        </div>
        <div className="flex gap-6 ">
          <div>
            <div className=" bg-white rounded-full w-14 p-4 text-center">5</div>
          </div>
          <div className="text-white">
            <p>
              Получайте дополнительный источник дохода и выводите свой бизнес на
              новый уровень
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Setion2;
