
import React from "react";
import { Link } from "react-router-dom";
import serviceShape from "../../assets/images/home-1/service/shape-01.png";

export default function ServiceGridSection() {
  const services = [
    {
      id: "01",
      title: "Interaction Design",
      icon: "flaticon-tech flaticon-tech-interaction-1",
      features: [
        "Seamless Experience",
        "User Harmony",
        "Digital Flow",
      ],
    },
    {
      id: "02",
      title: "Branding Design",
      icon: "flaticon-tech-Choose-marketing-1",
      features: [
        "Visual Impact",
        "Creative Essence",
        "Market Presence",
      ],
    },
    {
      id: "03",
      title: "Design Development",
      icon: "flaticon-tech flaticon-tech-branding-1",
      features: [
        "Innovative Builds",
        "Vision Execution",
        "Code & Concept",
      ],
    },
    {
      id: "04",
      title: "Interaction Design",
      icon: "flaticon-tech flaticon-tech-interaction-1",
      features: [
        "Seamless Experience",
        "User Harmony",
        "Digital Flow",
      ],
    },
    {
      id: "05",
      title: "Branding Design",
      icon: "flaticon-tech-Choose-marketing-1",
      features: [
        "Visual Impact",
        "Creative Essence",
        "Market Presence",
      ],
    },
    {
      id: "06",
      title: "Design Development",
      icon: "flaticon-tech flaticon-tech-branding-1",
      features: [
        "Innovative Builds",
        "Vision Execution",
        "Code & Concept",
      ],
    },
  ];

  return (
    <section className="service-wrapper section-padding pt-90 pb-90">
      <div className="container">

        <div className="row">

          {services.map((service, index) => (
            <div className="col-xl-4 col-md-6" key={index}>
              <div className="service-one">

                <div className="card-style">

                  <img
                    className="shape-1"
                    src={serviceShape}
                    alt=""
                  />

                  <div className="head">
                    <div className="icon-2">
                      <i className={service.icon}></i>
                    </div>
                    <div className="num">{service.id}</div>
                  </div>

                  <div className="h3 title">
                    {service.title}
                  </div>

                  <ul className="list">
                    {service.features.map((item, i) => (
                      <li key={i}>
                        <i className="far fa-long-arrow-right"></i>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="icon-box">
                    <span className="icon"><i className="far fa-long-arrow-right"></i></span>
                    <Link className="theme-btn-main style-2" to="/page-service-details">
                      <span className="theme-btn-arrow-left theme-btn-arrow-small"> <i
                          className="far fa-long-arrow-right"></i> </span>
                      <span className="theme-btn theme-btn-white theme-btn-small ">View Details</span>
                      <span className="theme-btn-arrow-right theme-btn-white theme-btn-arrow-small"> <i
                          className="far fa-long-arrow-right"></i> </span>
                    </Link>
                  </div>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}