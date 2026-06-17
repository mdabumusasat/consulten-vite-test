import React, { useEffect } from "react";
import { Swiper } from "swiper";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import testimonialBg from "../../assets/images/seo-home/testimonial/bg-shape-01.png";
import clientImg from "../../assets/images/seo-home/testimonial/client-01.png";
import quoteShape from "../../assets/images/seo-home/testimonial/shape-01.png";

export default function TestimonialSection() {
  useEffect(() => {
    new Swiper(".testimonial-slider-two", {
      modules: [Navigation, Autoplay],

      slidesPerView: 2,
      spaceBetween: 30,
      loop: true,

      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },

      navigation: {
        nextEl: ".array-next",
        prevEl: ".array-prev",
      },
    });
  }, []);

  const slides = [
    { name: "Jerome Bell", role: "Marketing Director" },
    { name: "Annette Black", role: "Marketing Director" },
    { name: "John Smith", role: "CEO" },
  ];

  return (
    <section className="testimonial-wrapper testimonial-two section-padding pt-0">
      <div
        className="testimonial-two__bg-image"
        style={{ backgroundImage: `url(${testimonialBg})` }}
      ></div>

      <div className="auto-container">
        <div className="seo-section-title">
          <div className="sub-title gray-sub-title">
            <div className="dot"></div>
            <span>Testimonial</span>
          </div>

          <div className="h2 title black-title">
            What our <br />
            happy clients <br />
            say about us.
          </div>
        </div>

        <div className="row">
          <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-12">
            <div className="testimonial-two__rating-box">
              <div className="rating">
                <div className="h3 num">4.5</div>

                <div className="star">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fa-solid fa-star-sharp"></i>
                  ))}
                </div>

                <span>
                  (5k+) Customer <br />
                  reviews
                </span>
              </div>

              <p className="text">
                Delivering smart business and startup solutions to high-performing companies.
              </p>
            </div>
          </div>

          <div className="col-xxl-8 col-xl-7 col-lg-8 col-md-12">
            <div className="testimonial-two__slider-box">
              <div className="swiper testimonial-slider-two">
                <div className="swiper-wrapper">
                  {slides.map((slide, index) => (
                    <div className="swiper-slide" key={index}>
                      <div className="testimonial-two__single-card">
                        <div className="clints-info">
                          <div className="name">
                            <div className="h5 title">{slide.name}</div>
                            <span>{slide.role}</span>
                          </div>

                          <div className="image">
                            <img src={clientImg} alt={slide.name} />
                          </div>
                        </div>

                        <div className="content">
                          <div className="star">
                            {[...Array(5)].map((_, i) => (
                              <i key={i} className="fa-solid fa-star-sharp"></i>
                            ))}
                          </div>

                          <p className="text">
                            “Our website was outdated and buried on page 4 of Google. Within 6 months, we were on page 1 — and the calls haven’t stopped since.”
                          </p>

                          <div className="quata">
                            <img src={quoteShape} alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="array-button">
                <button className="array-prev"><i className="fas fa-long-arrow-left"></i></button>
                <button className="array-next"><i className="fas fa-long-arrow-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
