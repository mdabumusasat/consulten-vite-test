
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import testimonialAvatar from '../../assets/images/marketing-consulting/testimonial/avater.png';
import trustpilotImage from '../../assets/images/marketing-consulting/testimonial/trudstpilot.png';
import testimonialBgImage from '../../assets/images/marketing-consulting/testimonial/testimonial-01.png';
import commaIcon from '../../assets/images/marketing-consulting/testimonial/comma-icon.png';
import clientImage from '../../assets/images/sass-landing-home/testimonial/client-01.png';

export default function TestimonialFive() {
  const [activeSlide, setActiveSlide] = useState(1);

  const testimonials = [
    {
      name: "Annette Black",
      designation: "Marketing Director",
      image: clientImage,
      text: "Our systems were outdated and slowing us down. Their team came in with a clear roadmap, modernized our infrastructure and provided ongoing support that's second to none.",
    },
    {
      name: "John Smith",
      designation: "CEO, Tech Solutions",
      image: clientImage,
      text: "Working with this team transformed our business. Their strategic guidance and implementation support helped us achieve measurable growth in record time.",
    },
    {
      name: "Sarah Johnson",
      designation: "Operations Manager",
      image: clientImage,
      text: "Professional, knowledgeable, and results-driven. They delivered exactly what they promised and exceeded our expectations in every way.",
    },

  ];

  return (
    <section className="testimonial-wrapper testimonial-five">
      <div className="container-fluid">
        <div className="testimonial-five__inner">
          <div className="left">
            <div className="mc-section-title">
              <div className="sub-title">Explore Our Service</div>
              <div className="h2 title split-text split-in-right">
                What Our Happy <br />
                Clients Say About Us.
              </div>
            </div>

            <p className="text">
              Our systems were outdated and slowing us down. Their team came in
              with a clear roadmap, modernized our infrastructure and provided
              ongoing support that's second to none.
            </p>

            <div className="clints-info">
              <div className="info">
                <img
                  src={testimonialAvatar}
                  alt="Trusted Clients"
                />
                <span>10K+ Trusted Clients</span>
              </div>

              <div className="info">
                <img
                  src={trustpilotImage}
                  alt="Trustpilot"
                />
                <span>
                  <i className="fa-solid fa-star-sharp"></i>
                  4.9 (Reviews 120)
                </span>
              </div>
            </div>
          </div>

          <div className="right">
            <div
              className="bg-image"
              style={{
                backgroundImage:
                  `url(${testimonialBgImage})`,
              }}
            ></div>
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
                prevEl: ".testimonial-prev",
                nextEl: ".testimonial-next",
              }}
              pagination={{
                el: ".testimonial-pagination",
                clickable: true,
              }}
              onSlideChange={(swiper) => {
                setActiveSlide(swiper.realIndex + 1);
              }}
              className="testimonial-slider-five"
            >
              {testimonials.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="testimonial-five__single-card">
                    <div className="clints-info">
                      <div className="infu">
                        <div className="image">
                          <img src={item.image} alt={item.name} />
                        </div>

                        <div className="name-info">
                          <div className="h5 name">{item.name}</div>
                          <span>{item.designation}</span>
                        </div>
                      </div>
                      <div className="icon">
                        <img
                          src={commaIcon}
                          alt="Quote"
                        />
                      </div>
                    </div>

                    <p className="text">{item.text}</p>
                  </div>
                </SwiperSlide>
              ))}
              
              {/* Pagination
              <div className="swiper-dot color-style-two border-style center testimonial-pagination"></div> */}
              {/* Counter */}
              <div className="num">
                <span>{String(activeSlide).padStart(2, "0")}</span>
                <span>
                  {String(testimonials.length).padStart(2, "0")}
                </span>
              </div>

              {/* Navigation */}
              <div className="array-button">
                <button
                  type="button"
                  className="array-prev testimonial-prev">
                  <i className="fa-regular fa-arrow-left"></i>
                </button>
                <button
                  type="button"
                  className="array-next testimonial-next">
                  <i className="fa-regular fa-arrow-right"></i>
                </button>
              </div>
            </Swiper>
          </div>
          
        </div>
      </div>
    </section>
  );
}