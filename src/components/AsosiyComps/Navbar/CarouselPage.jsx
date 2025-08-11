import React, { useEffect, useState } from "react";
import { Carousel } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import TopCategoriesPage from "../Sections/TopCategoriesPage";
import AksesuarPage from "../Sections/NewCategory";

function CarouselPage() {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);
  const carouselRef = React.useRef();

  useEffect(() => {
    fetch("https://api.chakana.uz/v1/site/banners")
      .then((res) => res.json())
      .then((data) => {
        if (data?.status === 1) {
          setBanners(data.data.bannerNewSite || []);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const next = () => carouselRef.current.next();
  const prev = () => carouselRef.current.prev();

  return (
    <div className="w-full container px-10 my-2 mx-auto ">
      <Carousel
        ref={carouselRef}
        autoplay
        autoplaySpeed={4000}
        speed={800}
        pauseOnHover={false}
        dots={false}
        afterChange={(index) => setCurrent(index)}
      >
        {banners.map((item, index) => (
          <div key={index} className="text-center">
            <a
              href={item?.link || "#"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={item.img}
                alt={`banner-${index}`}
                className="w-full h-[480px] rounded-lg"
              />
            </a>
          </div>
        ))}
      </Carousel>
      <div className="flex items-center justify-between px-10 mt-4 relative">
        <button
          onClick={prev}
          className="bg-white border border-red-500 rounded-xl p-2 cursor-pointer hover:bg-red-50"
        >
          <LeftOutlined className="text-red-500 text-3xl" />
        </button>
        <div className="flex gap-30">
          {banners.map((item, index) => (
            <img
              key={index}
              src={item.img}
              alt={`thumb-${index}`}
              onClick={() => carouselRef.current.goTo(index)}
              className={`w-25 h-10 object-cover rounded-md cursor-pointer transition-all border-2 ${
                current === index ? "border-red-500" : "border-transparent"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="bg-white border border-red-500 rounded-xl p-2 cursor-pointer hover:bg-red-50"
        >
          <RightOutlined className="text-red-500 text-3xl" />
        </button>
      </div>
      <TopCategoriesPage/>
      <AksesuarPage/>
    </div>
  );
}

export default CarouselPage;
