
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function TextSliderTwo() {
  const items = [
    "Consulting",
    "Marketing",
    "Strategy",
    "Business",
    "Growth",
    "Branding",
    "Analytics",
  ];

  return (
    <div className="text-slider-two section-padding pb-0">
      <Swiper
        modules={[Autoplay]}
        slidesPerView="auto"
        spaceBetween={30}
        loop={true}
        speed={9000}
        allowTouchMove={false}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        className="text-slider">
        {items.map((item, index) => (
          <SwiperSlide
            key={index}
            style={{ width: "auto" }}>
            <div className="text">
              <div className="h2 title">
                {item} <span>Marketing</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}