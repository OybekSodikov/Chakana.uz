import { useState } from "react";
import { DownOutlined, DribbbleOutlined, PhoneFilled } from "@ant-design/icons";
import { Dropdown } from "antd";
import Location01Icon from "../../assets/location-01-stroke-rounded";
import { Link } from "react-router";

const items = [
  { key: "Toshkent", label: "Toshkent" },
  { key: "Qashqadaryo", label: "Qashqadaryo" },
  { key: "Surxondaryo", label: "Surxondaryo" },
  { key: "Samarqand", label: "Samarqand" },
  { key: "izzax", label: "Jizzax" },
  { key: "Sirdaryo", label: "Sirdaryo" },
  { key: "Namangan", label: "Namangan" },
];

const langueItems = [
  { key: "ru", label: "ru" },
  { key: "uz", label: "uz" },
];

function HeaderTop() {
  const [languag, setlanguag] = useState("ru");
  const [location, setLocation] = useState("Город Ташкент");
  const loc = (e) => {
    setLocation(e.key);
  };

  const language = (e) => {
    setlanguag(e.key);
  };

  return (
    <div className="w-full py-2 bg-white hidden md:block ">
      <div className="container text-black mx-auto px-10 flex justify-between">
        <div className="flex items-center gap-10">
          <div>
            <div className="flex gap-2">
              <Location01Icon />
              <Dropdown
                menu={{ items: items, onClick: loc }}
                placement="bottomLeft"
              >
                <p className="hover:opacity-90 cursor-pointer">{location}</p>
              </Dropdown>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Link to={"/part"}>
            <button className="px-2 py-1 bg-white text-red-500 border border-red-500 rounded-lg font-semibold hover:bg-red-500 transition hover:text-white cursor-pointer">
              Стать партнёром
            </button>
            </Link>
          </div>
        </div>
        <div>
          <p className="text-xl">Доставка по всему Узбекистану</p>
        </div>
        <div className="flex gap-10">
          <div className="flex gap-3 text-blue-300 items-center">
            <PhoneFilled />
            <p>+99871 209 99 44</p>
          </div>
          <Dropdown
            menu={{ items: langueItems, onClick: language }}
            placement="bottom"
          >
            <button className="border border-gray-600 px-5 rounded-4xl cursor-pointer">
              <DribbbleOutlined /> {languag} <DownOutlined />
            </button>
          </Dropdown>
        </div>
      </div>
    </div>
  );
}

export default HeaderTop;
