
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import serviceImage1 from '../../assets/images/bussiness-consulting/service/service-01.jpg';
import serviceImage2 from '../../assets/images/bussiness-consulting/service/service-02.jpg';

const tabs = [
  {
    id: "Startups",
    title: "Startups",
    subtitle: "Strategy & Planning",
    number: "{01}",
  },
  {
    id: "Enterprise",
    title: "Enterprise",
    subtitle: "Operations & Performance",
    number: "{02}",
  },
  {
    id: "Investors",
    title: "Investors",
    subtitle: "Financial Advisory",
    number: "{03}",
  },
];

const services = [
  {
    title: "Business Strategy Development",
    description:
      "We believe in delivering top-tier technology solutions without any’s compromising your budget. Our cost-effective approach ensures get maximum value from every investment We believe in delivering top-tier technology solutions without.",
    features: [
      "Vision & Goal Alignment",
      "Strategic Roadmapping",
      "SWOT Analysis",
    ],
    image1: serviceImage1,
    image2: serviceImage2,
  },
  {
    title: "Business Strategy Development",
    description:
      "We believe in delivering top-tier technology solutions without any’s compromising your budget. Our cost-effective approach ensures get maximum value from every investment We believe in delivering top-tier technology solutions without.",
    features: [
      "Market Research",
      "Growth Strategy",
      "Risk Assessment",
    ],
    image1: serviceImage1,
    image2: serviceImage2,
  },
  {
    title: "Business Strategy Development",
    description:
      "We believe in delivering top-tier technology solutions without any’s compromising your budget. Our cost-effective approach ensures get maximum value from every investment We believe in delivering top-tier technology solutions without.",
    features: [
      "Budget Planning",
      "Investment Advice",
      "Financial Analysis",
    ],
    image1: serviceImage1,
    image2: serviceImage2,
  },
];

export default function ServiceSection() {
  const [activeTab, setActiveTab] = useState("Startups");

  return (
    <section className="service-wrapper service-three section-padding mb-30">
      <div className="auto-container">
        <div className="row align-items-end">
          <div className="col-xl-5">
            <div className="bc-section-title">
              <div className="sub-title">
                explore Our Service
              </div>
              <div className="h2 title split-text split-in-right">
                What We are Offering <br className="d-none d-xl-block" />
                to Our Potential Client
              </div>
            </div>
          </div>
          <div className="col-xl-7">
            <div className="right-wrap">
              <p className="text">
                It is a long established fact that a reader will be
                <br />
                distracted by readable content of a page.
              </p>
              <a className="theme-btn-main" href="#">
                <span className="theme-btn-arrow-left transparent-arrow">
                  <i className="far fa-long-arrow-right"></i>
                </span>
                <span className="theme-btn">
                  View All Services
                </span>
                <span className="theme-btn-arrow-right transparent-arrow">
                  <i className="far fa-long-arrow-right"></i>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="bc-tab-btn">
          <ul className="nav">
            {tabs.map((tab) => (
              <li className="nav-item" key={tab.id}>
                <div
                  className={`nav-link ${
                    activeTab === tab.id ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(tab.id)}>
                  <span className="tab-btn1">
                    {tab.title}
                  </span>
                  <div className="tab-btn2">
                    <span>{tab.subtitle}</span>
                    <div className="num">
                      {tab.number}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Slider */}
        <div className="tab-content">
          <Swiper
            modules={[Navigation]}
            slidesPerView={1}
            spaceBetween={30}
            loop={true}
            navigation={{
              nextEl: ".array-next",
              prevEl: ".array-prev",
            }}
            className="service-three-slider"
          >
            {services.map((service, index) => (
              <SwiperSlide key={index}>
                <div className="row">
                  <div className="col-xl-6 col-lg-7">
                    <div className="service-three">
                      <div className="content-box">
                        <div className="icon">
                          <i className="fa-solid fa-briefcase fs-1"></i>
                        </div>

                        <div className="h3 title">
                          {service.title}
                        </div>

                        <p>
                          {service.description}
                        </p>

                        <div className="bottom">
                          <ul className="list">
                            {service.features.map(
                              (feature, i) => (
                                <li key={i}>
                                  <i className="fa-solid fa-check"></i>
                                  {feature}
                                </li>
                              )
                            )}
                            <li className="theme-btn-wrapper style-1">
                              <a
                                className="theme-btn-main"
                                href="#"
                              >
                                <span className="theme-btn-arrow-left">
                                  <i className="far fa-long-arrow-right"></i>
                                </span>
                                <span className="theme-btn theme-btn-transparent">
                                  Service Details
                                </span>
                                <span className="theme-btn-arrow-right">
                                  <i className="far fa-long-arrow-right"></i>
                                </span>
                              </a>
                            </li>
                          </ul>

                          <div className="image-1">
                            <img
                              src={service.image1}
                              alt="service"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="offset-xl-1 col-xl-5 col-lg-5">
                    <div className="service-three">
                      <div className="image-box">
                        <img
                          src={service.image2}
                          alt="service"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
            {/* Navigation Buttons */}
            <div className="array-button">
              <button className="array-prev">
              <svg width="40" height="16" viewBox="0 0 40 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path  d="M0.624924 7.2929C0.234402 7.68342 0.234402 8.31659 0.624924 8.70711L6.98888 15.0711C7.37941 15.4616 8.01258 15.4616 8.4031 15.0711C8.79362 14.6805 8.79362 14.0474 8.4031 13.6569L2.74625 8L8.4031 2.34315C8.79362 1.95262 8.79362 1.31946 8.4031 0.928935C8.01257 0.538411 7.37941 0.538411 6.98888 0.928935L0.624924 7.2929ZM39.332 8L39.332 7L1.33203 7L1.33203 8L1.33203 9L39.332 9L39.332 8Z" fill="currentColor" />
              </svg>
              </button>
              <button className="array-next">
              <svg width="40" height="16" viewBox="0 0 40 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M39.3731 8.70711C39.7636 8.31659 39.7636 7.68342 39.3731 7.2929L33.0092 0.928935C32.6186 0.538411 31.9855 0.538411 31.5949 0.928935C31.2044 1.31946 31.2044 1.95262 31.5949 2.34315L37.2518 8L31.5949 13.6569C31.2044 14.0474 31.2044 14.6805 31.5949 15.0711C31.9855 15.4616 32.6186 15.4616 33.0092 15.0711L39.3731 8.70711ZM0.666016 8L0.666016 9L38.666 9L38.666 8L38.666 7L0.666016 7L0.666016 8Z" fill="currentColor" />
              </svg>
              </button>
            </div>
          </Swiper>
        </div>
      </div>
    </section>
  );
}