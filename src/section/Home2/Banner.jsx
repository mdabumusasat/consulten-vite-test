
import React from "react";
import { Link } from "react-router-dom";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import avatarImage from '../../assets/images/marketing-consulting/hero/avater.png';
import heroImage1 from '../../assets/images/marketing-consulting/hero/hero-01.jpg';
import heroImage3 from '../../assets/images/marketing-consulting/hero/hero-03.jpg';
import heroImage4 from '../../assets/images/marketing-consulting/hero/hero-04.jpg';
import signatureImage from '../../assets/images/marketing-consulting/hero/signiture.jpg';

const heroSlides = [
  {
    bgImage: heroImage1,
    title: "Business Consulting Real Results",
  },
  {
    bgImage: heroImage3,
    title: "Strategic Marketing Real Results.",
  },
];

export default function HeroSectionSix() {
  return (
    <>
      {/* Hero Section Start */}
      <section className="hero-section hero-6 section-bg-4">
        <Swiper
          modules={[Autoplay, Navigation]}
          className="hero-slider"
          loop={true}
          speed={1200}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".array-next",
            prevEl: ".array-prev",
          }}
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="hero-inner">
                <div
                  className="bg-image bg-cover"
                  style={{
                    backgroundImage: `url(${slide.bgImage})`,
                  }}
                />
                <div className="container-fluid">
                  <div className="row justify-content-between">
                    <div className="col-xxl-12">
                      <div className="hero-content">
                        <div className="top">
                          <h2 className="title">
                            {slide.title}
                          </h2>
                          <Link
                            to="/page-contact"
                            className="btn-style2 mt-5"
                          >
                            <span className="theme-btn-arrow-left">
                              <i className="far fa-long-arrow-right" />
                            </span>

                            <span className="theme-btn">
                              Schedule A Free Consultation
                            </span>
                            <span className="theme-btn-arrow-right">
                              <i className="far fa-long-arrow-right" />
                            </span>
                          </Link>
                        </div>
                        <div className="tag">
                          <div className="avater">
                            <img
                              src={avatarImage}
                              alt="Avatar"
                            />
                          </div>
                          <div className="rating">
                            <h3 className="num">4.8</h3>
                            <div className="info">
                              <div className="star">
                                {[...Array(5)].map((_, i) => (
                                  <i
                                    key={i}
                                    className="fa-solid fa-star-sharp"
                                  />
                                ))}
                              </div>
                              <p>
                                Based on 204 Reviews
                              </p>
                            </div>
                          </div>

                          <p className="text">
                            Marketing Solutions Built
                            for Results
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Navigation */}
          <div className="array-button">
            <button className="array-next">
              <svg
                width="40"
                height="12"
                viewBox="0 0 40 12"
                fill="none"
              >
                <path
                  d="M1.13568 5.46967C0.842792 5.76257 0.842793 6.23744 1.13569 6.53033L5.90866 11.3033C6.20155 11.5962 6.67642 11.5962 6.96932 11.3033C7.26221 11.0104 7.26221 10.5355 6.96932 10.2426L2.72668 6L6.96932 1.75736C7.26221 1.46447 7.26221 0.989595 6.96932 0.696702C6.67642 0.403809 6.20155 0.403809 5.90866 0.696702L1.13568 5.46967ZM39.666 6L39.666 5.25L1.66602 5.25L1.66602 6L1.66602 6.75L39.666 6.75L39.666 6Z"
                  fill="white"
                />
              </svg>
            </button>

            <button className="array-prev">
              <svg
                width="39"
                height="12"
                viewBox="0 0 39 12"
                fill="none"
              >
                <path
                  d="M38.5303 6.53033C38.8232 6.23744 38.8232 5.76257 38.5303 5.46967L33.7574 0.696702C33.4645 0.403809 32.9896 0.403809 32.6967 0.696702C32.4038 0.989595 32.4038 1.46447 32.6967 1.75736L36.9393 6L32.6967 10.2426C32.4038 10.5355 32.4038 11.0104 32.6967 11.3033C32.9896 11.5962 33.4645 11.5962 33.7574 11.3033L38.5303 6.53033ZM0 6L0 6.75L38 6.75L38 6L38 5.25L0 5.25L0 6Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
        </Swiper>
      </section>

      {/* Hero Bottom */}
      <div className="hero-6-bottom section-bg-4">
        <div className="auto-container">
          <div className="row g-4 justify-content-between align-items-center">
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div
                className="infu ks_fade_anim"
                data-delay=".3"
                data-fade-from="left">
                <div className="image">
                  <img
                    src={heroImage4}
                    alt="Client"
                  />
                </div>
                <div className="name-info">
                  <h5 className="name">
                    Annette Black
                  </h5>
                  <span>
                    Marketing Director,
                  </span>
                  <img
                    src={signatureImage}
                    alt="Signature"
                  />
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-lg-2 col-md-6 ks_fade_anim">
              <div className="icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none">
                  <path
                    d="M37.397 40C37.397 40 33.0141 19.4906 40 0H35.2049C35.2049 0 21.7806 15.5643 21.7806 40H37.397Z"
                    fill="#B4E717"
                  />
                  <path
                    d="M15.6158 40C15.6158 40 11.2329 19.4906 18.2188 0H13.4237C13.4237 0 -0.00065 15.5643 -0.00065 40H15.6158Z"
                    fill="#B4E717"
                  />
                </svg>
              </div>
            </div>
            <div className="col-xl-7 col-lg-6 col-md-12 ks_fade_anim">
              <p className="text">
                True progress is made not in
                isolation, but in partnership—with
                those who trust us, challenge us,
                and grow with us. Our journey is
                defined by the success stories we've
                helped shape over the past 30 years.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Hero Section End */}
    </>
  );
}