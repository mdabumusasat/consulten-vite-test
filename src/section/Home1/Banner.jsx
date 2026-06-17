import React from "react";
import { Link } from "react-router-dom";
import avatarImg from "../../assets/images/bussiness-consulting/hero/avater.png";
import heroImg from "../../assets/images/bussiness-consulting/hero/hero-01.png";
import shapeImg from "../../assets/images/bussiness-consulting/hero/shape-01.png";

const BannerSectionOne = () => {
  return (
    <section className="hero-section hero-5 section-bg-5">
      <div className="container-fluid">
        <div className="row justify-content-between">
          <div
            className="col-xxl-7 col-xl-12 ks_fade_anim"
            data-delay=".3"
            data-fade-from="left"
          >
            <div className="hero-content">
              <div className="sub-title">
                Perfect solution for your company
              </div>

              <div className="h1 title">
                Empowering Companies <br />
                with Proven Strategies
              </div>
            </div>
          </div>

          <div
            className="col-xxl-5 col-xl-8 ks_fade_anim"
            data-delay=".3"
            data-fade-from="right"
          >
            <div className="hero-content">
              <p className="text">
                It is a long established fact that a reader will be distracted
                by the best readable content of a page when looking at its
                layout. The point of using it is to create a natural flow of
                information.
              </p>

              <div className="bottom">
                <Link to="/page-contact" className="btn-style2">
                  <span className="theme-btn-arrow-left">
                    <i className="far fa-long-arrow-right"></i>
                  </span>

                  <span className="theme-btn">
                    Get A Free Consultation
                  </span>

                  <span className="theme-btn-arrow-right">
                    <i className="far fa-long-arrow-right"></i>
                  </span>
                </Link>

                <div className="aveter">
                  <img src={avatarImg} alt="Avatar" />
                  <span>Based on 204 Reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-image ks_fade_anim" data-delay=".3">
          <div className="image">
            <img src={heroImg} alt="Hero" />
          </div>

          <img className="shape-1" src={shapeImg} alt="Shape" />
        </div>
      </div>
    </section>
  );
};

export default BannerSectionOne;