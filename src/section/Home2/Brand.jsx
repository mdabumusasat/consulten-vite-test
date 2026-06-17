
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import brand1 from '../../assets/images/marketing-consulting/brands/brand-01.png';
import brand2 from '../../assets/images/marketing-consulting/brands/brand-02.png';
import brand3 from '../../assets/images/marketing-consulting/brands/brand-03.png';
import brand4 from '../../assets/images/marketing-consulting/brands/brand-04.png';
import brand5 from '../../assets/images/marketing-consulting/brands/brand-05.png';

export default function BrandThree() {
  const brands = [
    brand1,
    brand2,
    brand3,
    brand4,
    brand5,
    brand2,
    brand3,
  ];

  return (
    <div className="brand-wrapper brand-three">
      <div className="brand-three__content text-center">
        <Swiper
          modules={[Autoplay]}
          className="brand-slider-two"
          slidesPerView={5}
          spaceBetween={30}
          loop={true}
          speed={3000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            320: {
              slidesPerView: 2,
            },
            576: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            1200: {
              slidesPerView: 5,
            },
          }}
        >
          {brands.map((brand, index) => (
            <SwiperSlide key={index}>
              <div className="brand-three__widget">
                <img
                  src={brand}
                  alt={`Brand ${index + 1}`}
                  className="img-fluid"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}