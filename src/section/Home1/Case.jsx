
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import case1 from '../../assets/images/bussiness-consulting/case/case-01.jpg';
import case2 from '../../assets/images/bussiness-consulting/case/case-02.jpg';
import case3 from '../../assets/images/bussiness-consulting/case/case-03.jpg';
import case4 from '../../assets/images/bussiness-consulting/case/case-04.jpg';

const tabs = [
  "All Cases",
  "Business Consulting",
  "Marketing",
  "Startup",
  "Corporate",
];

const projects = [
  {
    image: case1,
    title: "Innovative Business Solutions",
    description:
      "We specialize in delivering innovative, secure, scalable technology.",
    tags: ["IT Solutions", "Business", "Corporate"],
  },
  {
    image: case2,
    title: "Digital Transformation",
    description:
      "Helping businesses accelerate growth through modern technology.",
    tags: ["Technology", "Growth", "Consulting"],
  },
  {
    image: case3,
    title: "Marketing Strategy",
    description:
      "Strategic planning and execution for measurable success.",
    tags: ["Marketing", "Strategy", "Branding"],
  },
  {
    image: case4,
    title: "Corporate Advisory",
    description:
      "Expert advisory services for sustainable business development.",
    tags: ["Corporate", "Finance", "Business"],
  },
{
    image: case1,
    title: "Innovative Business Solutions",
    description:
      "We specialize in delivering innovative, secure, scalable technology.",
    tags: ["IT Solutions", "Business", "Corporate"],
},
{
    image: case2,
    title: "Digital Transformation",
    description:
      "Helping businesses accelerate growth through modern technology.",
    tags: ["Technology", "Growth", "Consulting"],
},
];

export default function CaseStudies() {
  const [activeTab, setActiveTab] = useState("All Cases");

  return (
    <section className="case-wrapper case-three">
      <div className="case-three__inner-top section-padding section-bg-5">
        <div className="auto-container">
          <div className="section-title-area">
            <div className="bc-section-title">
              <div className="sub-title white-sub-title">
                Featured Project
              </div>
              <h2 className="title white-title split-text split-in-right">
                Selected Case Studies That
                <br className="d-none d-lg-block" />
                Reflect Our Expertise
              </h2>
            </div>
            <Link to="/page-project" className="btn-style2">
              <span className="theme-btn-arrow-left">
                <i className="far fa-long-arrow-right" />
              </span>
              <span className="theme-btn">
                See All Case Studies
              </span>
              <span className="theme-btn-arrow-right">
                <i className="far fa-long-arrow-right" />
              </span>
            </Link>
          </div>
          <div className="bc-tab-btn">
            <ul className="nav">
              {tabs.map((tab, index) => (
                <li className="nav-item" key={tab}>
                  <div
                    className={`nav-link ${
                      activeTab === tab ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(tab)}>
                    <div className="tab-btn2">
                      <span>{tab}</span>
                      <div className="num">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Slider */}
      <div className="tab-content">
        <Swiper
          className="case-slider-3"
          spaceBetween={0}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
            1400: {
              slidesPerView: 4,
            },
          }}>
          {projects.map((project, index) => (
            <SwiperSlide key={index}>
              <div className="case-three__single-card">
                <div className="image">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="img-fluid"
                  />
                </div>
                <div className="content">
                  <Link
                    to="/page-project-details"
                    className="icon">
                        <svg width="35" height="24" viewBox="0 0 35 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M34.4198 3.75881C34.5628 3.22534 34.2462 2.67701 33.7127 2.53407L25.0194 0.204697C24.4859 0.0617557 23.9376 0.378338 23.7946 0.911805C23.6517 1.44527 23.9683 1.99361 24.5017 2.13655L32.2291 4.2071L30.1586 11.9345C30.0156 12.468 30.3322 13.0163 30.8657 13.1593C31.3992 13.3022 31.9475 12.9856 32.0904 12.4521L34.4198 3.75881ZM0.544922 22.5L1.04492 23.366L33.9539 4.36602L33.4539 3.49999L32.9539 2.63397L0.0449217 21.634L0.544922 22.5Z" fill="currentColor" />
                      </svg>
                  </Link>
                  <h4 className="title">
                    {project.title}
                  </h4>
                  <p>{project.description}</p>
                  <div className="tag">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}