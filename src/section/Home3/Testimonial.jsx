
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import clientImg from "../../assets/images/seo-home/testimonial/client-01.png";
import testimonialImg1 from "../../assets/images/financial-advisor/testimonial/testimonial.-01.jpg";
import testimonialShape2 from "../../assets/images/financial-advisor/testimonial/shape-02.png";
import testimonialImg2 from "../../assets/images/financial-advisor/testimonial/testimonial-02.png";
import testimonialShape1 from "../../assets/images/financial-advisor/testimonial/shape-01.png";

export default function TestimonialSection() {
  const testimonials = [
    {
      text: "Before working with them, I was overwhelmed with debt and unsure how to invest. Now, I have a clear plan and even started saving for early retirement.",
      name: "Annette Black",
      role: "CTO, Consulten Solutions",
      image: clientImg,
    },
    {
      text: "Before working with them, I was overwhelmed with debt and unsure how to invest. Now, I have a clear plan and even started saving for early retirement.",
      name: "Annette Black",
      role: "CTO, Consulten Solutions",
      image: clientImg,
    },
  ];

  return (
    <section className="testimonial-wrapper testimonial-seven">
      <div className="container-fluid">
        <div className="testimonial-seven__inner">
          {/* LEFT IMAGE */}
          <div className="image-1 ks_fade_anim" data-delay=".4">
            <img src={testimonialImg1} alt="Testimonial" />
          </div>

          {/* MIDDLE SLIDER */}
          <div className="testimonial-seven__slider-box">
            <div className="shape">
              <img src={testimonialShape2} alt="Shape" className="shapa-2" />
            </div>

            <div className="mc-section-title">
              <div className="sub-title white-sub-title">
                Explore Our Testimonial
              </div>

              <div className="h2 title white-title split-text split-in-right">
                What Our Happy Clients Say <br /> About Us.
              </div>
            </div>
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={30}
              loop={true}
              speed={1000}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              navigation={{
                nextEl: ".array-next",
                prevEl: ".array-prev",
              }}
              className="testimonial-slider-five">
              {testimonials.map((item, i) => (
                <SwiperSlide key={i}>
                  <div className="testimonial-seven__single-card">
                    <div className="content">
                      <p className="text">“{item.text}”</p>
                    </div>
                    <div className="clints-info">
                      <div className="clint-image">
                        <img
                          src={item.image}
                          alt={item.name}
                        />
                      </div>
                      <div className="name-info">
                        <div className="h5 name">{item.name}</div>
                        <span>{item.role}</span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
              {/* NAV BUTTONS */}
              <div className="array-button">
                <button className="array-prev">
                  <i className="fas fa-long-arrow-left"></i>
                </button>
                <button className="array-next">
                  <i className="fas fa-long-arrow-right"></i>
                </button>
              </div>
            </Swiper>
          </div>
          {/* RIGHT RATING BOX */}
          <div
            className="testimonial-seven__rating-box ks_fade_anim"
            data-delay=".4">
            <div className="rating">
              <div className="h3 num">4.5</div>
              <div>
                <div className="star">
                  <i className="fa-solid fa-star-sharp"></i>
                  <i className="fa-solid fa-star-sharp"></i>
                  <i className="fa-solid fa-star-sharp"></i>
                  <i className="fa-solid fa-star-sharp"></i>
                  <i className="fa-solid fa-star-sharp"></i>
                </div>
                (5k+) Customer <br /> reviews
              </div>
            </div>
            <div className="image-2">
              <img src={testimonialImg2} alt="Customer" />
            </div>
            <img src={testimonialShape1} alt="Shape" className="shape-1" />
          </div>
        </div>
      </div>
    </section>
  );
}