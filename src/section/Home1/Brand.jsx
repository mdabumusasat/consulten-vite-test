
import React from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import brand1 from '../../assets/images/brand-01.png';
import brand2 from '../../assets/images/brand-02.png';
import brand3 from '../../assets/images/brand-03.png';
import brand4 from '../../assets/images/brand-04.png';
import brand5 from '../../assets/images/brand-05.png';

const brands = [
    {
    image: brand1,
        alt: "Brand 1",
    },
    {
    image: brand2,
        alt: "Brand 2",
    },
    {
    image: brand3,
        alt: "Brand 3",
    },
    {
    image: brand4,
        alt: "Brand 4",
    },
    {
    image: brand5,
        alt: "Brand 5",
    },
        {
    image: brand2,
        alt: "Brand 2",
    },
    {
    image: brand3,
        alt: "Brand 3",
    },
];

export default function BrandSectionOne() {
  return (
    <section className="brand-wrapper brand-one section-padding pt-0">
      <div className="auto-container">
        <div className="brand-one__sec-title style-2 text-center">
          <h6 className="title">
            Trusted by <span>1200+</span> founders & business owners
          </h6>
        </div>
        <div className="brand-one__content border-0 py-0 text-center">
          <Swiper
            modules={[Autoplay]}
            className="brand-slider"
            slidesPerView={2}
            spaceBetween={30}
            loop={true}
            speed={3000}
            autoplay={{
              delay: 1,
              disableOnInteraction: false,
            }}
            breakpoints={{
              576: {
                slidesPerView: 3,
              },
              768: {
                slidesPerView: 4,
              },
              992: {
                slidesPerView: 5,
              },
            }}>
            {brands.map((brand, index) => (
              <SwiperSlide key={index}>
                <div className="brand-one__widget">
                  <img
                    src={brand.image}
                    alt={brand.alt}
                    className="img-fluid"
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