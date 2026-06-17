import React from "react";
import { Link } from "react-router-dom";
import bgImage from "../../assets/images/financial-advisor/desix-bg.png";
import avatarImg from "../../assets/images/financial-advisor/hero/avater.png";
import shapeImg from "../../assets/images/financial-advisor/hero/shape-01.png";
import heroImg from "../../assets/images/financial-advisor/hero/hero-01.png";

export default function HeroSection() {
  return (
    <section className="hero-section hero-8">
      <div className="container-fluid">
        <div className="hero-inner">
          <div
            className="bg-image bg-cover"
            style={{
              backgroundImage: `url(${bgImage})`,
            }}
          ></div>
          <div className="row">
            <div className="col-xxl-6 col-xl-6">
              <div className="hero-content">
                <div className="title-info">
                  <h1 className="title split-text split-in-right">
                    Empower <br />
                    Business with <br />
                    Our Solutions
                  </h1>
                  <p className="text">
                    We believe in delivering top-tier technology solutions
                    without any’s compromising <br />
                    your budget. Our cost-effective approach ensures get
                    maximum
                  </p>
                </div>
                <div
                  className="bottom ks_fade_anim"
                  data-delay=".3">
                  <Link
                    to="/page-contact"
                    className="theme-btn-main">
                    <span className="theme-btn-arrow-left transparent-arrow-2">
                      <i className="far fa-long-arrow-right"></i>
                    </span>
                    <span className="theme-btn theme-btn-white">
                      Schedule Appointment
                    </span>
                    <span className="theme-btn-arrow-right transparent-arrow-2">
                      <i className="far fa-long-arrow-right"></i>
                    </span>
                  </Link>
                  <div className="rating">
                    <div className="h3 num">4.8</div>
                    <div className="info">
                      <div className="star">
                        <i className="fa-solid fa-star-sharp"></i>
                        <i className="fa-solid fa-star-sharp"></i>
                        <i className="fa-solid fa-star-sharp"></i>
                        <i className="fa-solid fa-star-sharp"></i>
                        <i className="fa-solid fa-star-sharp"></i>
                      </div>
                      <p>Based on 204 Reviews</p>
                    </div>
                    <div className="avater">
                      <img src={avatarImg} alt="Avatar" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col-xxl-6 col-xl-6 ks_fade_anim"
              data-delay=".5">
              <div className="hero-image">
                <div className="shape">
                  <img className="shape-1" src={shapeImg} alt="Shape" />
                </div>
                <div className="image">
                  <img src={heroImg} alt="Hero" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}