
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import testimonialClientImage from '../../assets/images/sass-landing-home/testimonial/client-01.png';
import testimonialShape1 from '../../assets/images/bussiness-consulting/testimonial/shape-01.png';
import testimonialShape2 from '../../assets/images/bussiness-consulting/testimonial/shape-02.png';
import testimonialImage from '../../assets/images/bussiness-consulting/testimonial/testimonial-01.jpg';

const testimonials = [
  {
    name: "Annette Black",
    designation: "Marketing Director",
    image: testimonialClientImage,
    review:
      "Our systems were outdated and slowing us down. Their team came in with a clear roadmap, modernized our infrastructure and provided ongoing support that's second to none. Not only did they fix the issues—we're now running smarter, faster, and more securely than ever before.",
  },
  {
    name: "John Smith",
    designation: "Business Consultant",
    image: testimonialClientImage,
    review:
      "The team exceeded our expectations. Their strategic approach and technical expertise transformed our operations and significantly improved efficiency.",
  },
];

export default function TestimonialSectionFour() {
  return (
    <section className="testimonial-wrapper testimonial-four section-padding">
      <div className="shape">
        <img
          src={testimonialShape2}
          alt="Shape"
          className="shape-2"
        />
      </div>
      <div className="auto-container">
        <div className="row">
          <div className="col-xl-6 col-lg-6">
            <div className="bc-section-title">
              <div className="sub-title">Testimonial</div>
              <h2 className="title split-text split-in-right">
                What Our Happy
                <br />
                Clients Say About Us
              </h2>
              <p className="text">
                Our success is defined by 93%+ customer satisfaction.
              </p>
            </div>
            <Swiper
              modules={[Navigation]}
              slidesPerView={1}
              spaceBetween={30}
              navigation={{
                prevEl: ".testimonial-prev",
                nextEl: ".testimonial-next",
              }}
              className="testimonial-slider-four">
              {testimonials.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="testimonial-four__single-card">
                    <div className="star">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className="fa-solid fa-star-sharp"
                        />
                      ))}
                    </div>
                    <p className="text">{item.review}</p>
                    <div className="clints-info">
                      <div className="image">
                        <img
                          src={item.image}
                          alt={item.name}
                        />
                      </div>
                      <div className="name-info">
                        <h5 className="name">{item.name}</h5>
                        <span>{item.designation}</span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
              <div className="array-button">
                <button className="array-prev testimonial-prev">
                  <svg
                    width="40"
                    height="16"
                    viewBox="0 0 40 16"
                    fill="none">
                    <path
                      d="M0.624924 7.2929C0.234402 7.68342 0.234402 8.31659 0.624924 8.70711L6.98888 15.0711C7.37941 15.4616 8.01258 15.4616 8.4031 15.0711C8.79362 14.6805 8.79362 14.0474 8.4031 13.6569L2.74625 8L8.4031 2.34315C8.79362 1.95262 8.79362 1.31946 8.4031 0.928935C8.01257 0.538411 7.37941 0.538411 6.98888 0.928935L0.624924 7.2929ZM39.332 8L39.332 7L1.33203 7L1.33203 8L1.33203 9L39.332 9L39.332 8Z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
                <button className="array-next testimonial-next">
                  <svg
                    width="40"
                    height="16"
                    viewBox="0 0 40 16"
                    fill="none">
                    <path
                      d="M39.3731 8.70711C39.7636 8.31659 39.7636 7.68342 39.3731 7.2929L33.0092 0.928935C32.6186 0.538411 31.9855 0.538411 31.5949 0.928935C31.2044 1.31946 31.2044 1.95262 31.5949 2.34315L37.2518 8L31.5949 13.6569C31.2044 14.0474 31.2044 14.6805 31.5949 15.0711C31.9855 15.4616 32.6186 15.4616 33.0092 15.0711L39.3731 8.70711ZM0.666016 8L0.666016 9L38.666 9L38.666 8L38.666 7L0.666016 7L0.666016 8Z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
              </div>
            </Swiper>
          </div>
          <div className="offset-xl-1 col-xl-5 col-lg-6">
            <div className="testimonial-four__image">
              <div className="image-1">
                <img
                  src={testimonialImage}
                  alt="Testimonial"
                  className="img-fluid"
                />
              </div>
              <img
                src={testimonialShape1}
                alt="Shape"
                className="shape-1"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}