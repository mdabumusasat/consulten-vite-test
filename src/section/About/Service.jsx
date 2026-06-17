import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import serviceShape02 from "../../assets/images/home-1/service/shape-02.png";
import serviceShape01 from "../../assets/images/home-1/service/shape-01.png";
import serviceAvatar from "../../assets/images/home-1/service/avater-01.png";

const services = [
  {
    id: "01",
    icon: "flaticon-tech flaticon-tech-interaction-1",
    title: "Interaction Design",
    items: ["Seamless Experience", "User Harmony", "Digital Flow"],
  },
  {
    id: "02",
    icon: "flaticon-tech-Choose-marketing-1",
    title: "Branding Design",
    items: ["Visual Impact", "Creative Essence", "Market Presence"],
  },
  {
    id: "03",
    icon: "flaticon-tech flaticon-tech-branding-1",
    title: "Design Development",
    items: ["Innovative Builds", "Vision Execution", "Code & Concept"],
  },
  {
    id: "04",
    icon: "flaticon-tech flaticon-tech-interaction-1",
    title: "Interaction Design",
    items: ["Seamless Experience", "User Harmony", "Digital Flow"],
  },
  {
    id: "05",
    icon: "flaticon-tech-Choose-marketing-1",
    title: "Branding Design",
    items: ["Visual Impact", "Creative Essence", "Market Presence"],
  },
];

export default function ServiceSection() {
  return (
    <section className="service-wrapper service-one section-padding pt-120">
      <div className="shape">
        <img className="shape-2" src={serviceShape02} alt="Shape" />
      </div>
      <div className="auto-container">
        <div className="service-one">
          <div className="inner-box">
            <div className="section-title">
              <div className="sub-title">
                <div className="dot"></div>
                <span>Service Area</span>
              </div>
              <h2 className="title text_invert">
                What we are Offering to
                <br className="d-none d-lg-block" />
                Our Potential Client
              </h2>
            </div>
            <Swiper
              modules={[Navigation]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={{
                prevEl: ".array-prev",
                nextEl: ".array-next",
              }}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                },
                1200: {
                  slidesPerView: 3,
                },
              }}
              className="service-slide"
            >
              {services.map((service) => (
                <SwiperSlide key={service.id}>
                  <div className="service-one">
                    <div className="card-style">
                      <img className="shape-1" src={serviceShape01} alt="Shape" />

                      <div className="head">
                        <div className="icon-2">
                          <i className={service.icon}></i>
                        </div>

                        <div className="num">{service.id}</div>
                      </div>

                      <h3 className="title">{service.title}</h3>

                      <ul className="list">
                        {service.items.map((item, index) => (
                          <li key={index}>
                            <i className="far fa-long-arrow-right"></i>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="icon-box">
                        <span className="icon">
                          <i className="far fa-long-arrow-right"></i>
                        </span>

                        <Link
                          to="/page-service-details"
                          className="theme-btn-main style-2"
                        >
                          <span className="theme-btn-arrow-left theme-btn-arrow-small">
                            <i className="far fa-long-arrow-right"></i>
                          </span>

                          <span className="theme-btn theme-btn-white theme-btn-small">
                            View Details
                          </span>

                          <span className="theme-btn-arrow-right theme-btn-white theme-btn-arrow-small">
                            <i className="far fa-long-arrow-right"></i>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="array-button">
              <button className="array-prev">
                <i className="fas fa-long-arrow-left"></i>
              </button>

              <button className="array-next">
                <i className="fas fa-long-arrow-right"></i>
              </button>
            </div>
          </div>

          <div className="service-one">
            <div className="clint-style">
              <h5 className="clint-text">
                <span>2k</span> Happy Clients of Our Services
              </h5>

              <div className="avater">
                <img src={serviceAvatar} alt="Avatar" />

                <div className="icon">
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
