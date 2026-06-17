import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import marqueeShape01 from "../../assets/images/home-1/marquee-shape-01.png";
import marqueeShape02 from "../../assets/images/home-1/marquee-shape-02.png";

const marqueeItems = [
  "Digital Agency",
  "Digital Excellence",
  "Smart & Efficient",
  "Powerful Performance",
  "Research Marketing",
  "Website Marketing",
  "Lifetime Update",
];

export default function MarqueeSection() {
  return (
    <div className="marquee-wrapper marquee-one section-padding">
      <div className="marquee-one__inner">
        <Swiper
          modules={[Autoplay]}
          slidesPerView="auto"
          spaceBetween={40}
          loop
          speed={6000}
          allowTouchMove={false}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          className="marquee-slider"
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <SwiperSlide key={index} style={{ width: "auto" }}>
              <div className="marquee-one__single-item">
                <img src={marqueeShape01} alt={item} />
                <span className="title">{item}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="marquee-one__inner style-2">
        <Swiper
          modules={[Autoplay]}
          dir="rtl"
          slidesPerView="auto"
          spaceBetween={40}
          loop
          speed={6000}
          allowTouchMove={false}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          className="marquee-slider"
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <SwiperSlide key={index} style={{ width: "auto" }}>
              <div className="marquee-one__single-item style-1">
                <img src={marqueeShape02} alt={item} />
                <span className="title">{item}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
