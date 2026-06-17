
import React from "react";
import { Link } from "react-router-dom";
import projectImage1 from '../../assets/images/financial-advisor/project/project-01.jpg';
import projectImage2 from '../../assets/images/financial-advisor/project/project-02.jpg';
import projectImage3 from '../../assets/images/financial-advisor/project/project-03.jpg';

export default function ProjectSection() {
  const projects = [
    {
      num: "01",
      title: "Rebranding for Market",
      img: projectImage1,
    },
    {
      num: "02",
      title: "Social Advertising",
      img: projectImage2,
    },
    {
      num: "03",
      title: "Performance Analytics",
      img: projectImage3,
    },
  ];

  return (
    <section className="project-wrapper project-two section-padding pb-60">
      <div className="auto-container">
        <div className="section-title-area">
          <div className="fa-section-title">
            <div className="sub-title">Explore Our Projects</div>
            <div className="h2 title split-text split-in-right">
              Selected Case Studies That <br /> Reflect Our Expertise
            </div>
          </div>
          <Link to="/page-project" className="btn-style1">
            <span className="theme-btn-arrow-left">
              <i className="far fa-long-arrow-right"></i>
            </span>
            <span className="theme-btn">See All Case Studies</span>
            <span className="theme-btn-arrow-right">
              <i className="far fa-long-arrow-right"></i>
            </span>
          </Link>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-xl-12">
            <div className="stack-panel-pin-area">
              {projects.map((item, i) => (
                <div
                  key={i}
                  className="project-two__single-card stack-panel-pin not-hide-cursor"
                  data-cursor="View<br>Demo">
                  <div className="image">
                    <Link to="/page-project-details" className="cursor-hide">
                      <img
                        src={item.img}
                        alt={item.title}
                      />
                    </Link>
                  </div>
                  <div className="content">
                    <div className="title-info">
                      <div className="h3 title">{item.title}</div>
                      <div className="tag">
                        <span>Marketing</span>
                        <div className="dot">
                          <i className="fa-solid fa-circle"></i>
                        </div>
                        <span>Business</span>
                        <div className="dot">
                          <i className="fa-solid fa-circle"></i>
                        </div>
                        <span>Consulting</span>
                      </div>
                    </div>
                    <div className="num">{item.num}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}