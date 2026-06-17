
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import brand01 from "../../assets/images/financial-advisor/brands/brand-01.png";
import brand02 from "../../assets/images/financial-advisor/brands/brand-02.png";
import brand03 from "../../assets/images/financial-advisor/brands/brand-03.png";
import brand04 from "../../assets/images/financial-advisor/brands/brand-04.png";
import brand05 from "../../assets/images/financial-advisor/brands/brand-05.png";

export default function BrandSection() {
  const brands = [brand01, brand02, brand03, brand04, brand05, brand02, brand03];

  return (
    <section className="brand-wrapper brand-four pt-3">
      <div className="container-fluid">
        <div className="brand-four__content text-center">
          <Swiper
            spaceBetween={30}
            slidesPerView={5}
            loop={true}
            autoplay={{ delay: 2000 }}
            breakpoints={{
              320: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 5 },
            }}
            className="brand-slider"
          >
            {brands.map((logo, i) => (
              <SwiperSlide key={i}>
                <div className="brand-four__widget">
                  <img
                    src={logo}
                    alt={`brand-${i + 1}`}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}