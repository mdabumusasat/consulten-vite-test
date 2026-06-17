import React from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import shape02 from "../../assets/images/home-1/about/shape-02.png";
import shape01 from "../../assets/images/home-1/about/shape-01.png";
import aboutImage01 from "../../assets/images/home-1/about/about-image-01.jpg";
import aboutImage02 from "../../assets/images/home-1/about/about-image-02.jpg";

export default function AboutSection() {
  return (
    <section className="about-wrapper about-1 section-padding section-bg">
      <div className="shape">
        <img src={shape02} className="shape-2" alt="shape" />
      </div>

      <div className="auto-container">
        <div className="row">
          <div className="col-xl-9 col-12">
            <div className="section-title">
              <div className="sub-title">
                <div className="dot"></div>
                <span>About Us</span>
              </div>

              <div className="h2 title text_invert">
                Innovators Shaping Excellence with <br className="d-none d-xl-block" />
                Unmatched Solutions, Visionary <br className="d-none d-xl-block" />
                Thinking & Exceptional Service
              </div>
            </div>
          </div>

          <div className="offset-xxl-1 col-xl-2">
            <div className="shape">
              <img className="shape-1" src={shape01} alt="shape" />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-xl-4 col-lg-4 col-md-12">
            <div
              className="about-image ks_fade_anim"
              data-delay=".3"
              data-fade-from="left"
            >
              <img src={aboutImage01} alt="About" />
            </div>
          </div>

          <div className="offset-xl-1 col-xl-7 col-lg-8 col-md-12">
            <div
              className="about-content ks_fade_anim"
              data-delay=".3"
              data-fade-from="right"
            >
              <div className="list">
                <ul>
                  <li>
                    <i className="fa-solid fa-circle-check"></i>
                    Creativity Meets Strategy
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check"></i>
                    Innovative Development
                  </li>
                </ul>

                <ul>
                  <li>
                    <i className="fa-solid fa-circle-check"></i>
                    Design. Develop. Deliver
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check"></i>
                    Unleashing Digital Power.
                  </li>
                </ul>
              </div>

              <p>
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
                The point of using Lorem Ipsum is that it has a more It is a
                long established fact that a reader.
              </p>

              <div className="bottom">
                <div className="info-box">
                  <div className="experience count-box">
                    <div className="h3 num">
                      <CountUp end={25} duration={3} />
                    </div>
                    <p>Years Experiences</p>
                  </div>

                  <Link to="/page-services" className="theme-btn-main">
                    <span className="theme-btn-arrow-left">
                      <i className="far fa-long-arrow-right"></i>
                    </span>

                    <span className="theme-btn">View All Services</span>

                    <span className="theme-btn-arrow-right">
                      <i className="far fa-long-arrow-right"></i>
                    </span>
                  </Link>
                </div>

                <div className="image-1">
                  <img src={aboutImage02} alt="About" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
