
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const marqueeItems = [
  "Smarter Strategies. Better Results.",
  "Let’s Transform the Way You Do Business",
  "Future-Proof Your Business Today",
  "Smarter Strategies. Better Results.",
  "Let’s Transform the Way You Do Business",
];

const MarqueeSection = () => {
  return (
    <div className="marquee-wrapper marquee-three section-bg-5">
      <div className="container-fluid">
        <Swiper
          modules={[Autoplay]}
          slidesPerView="auto"
          spaceBetween={50}
          loop={true}
          speed={5000}
          allowTouchMove={false}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          className="marquee-slider"
        >
          {marqueeItems.map((item, index) => (
            <SwiperSlide
              key={index}
              style={{ width: "auto" }}
              className="swiper-slide"
            >
              <div className="marquee-three__single-item">
                <span className="title">{item}</span>
                <i className="far fa-long-arrow-right"></i>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default MarqueeSection;