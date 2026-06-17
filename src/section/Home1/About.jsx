

import React from "react";
import { Link } from "react-router-dom";
import CounterUp from '../../lib/CounterUp';
import aboutShape from '../../assets/images/bussiness-consulting/about/shape-2.png';
import aboutImage from '../../assets/images/bussiness-consulting/about/about-01.jpg';
import aboutLogo from '../../assets/images/bussiness-consulting/about/about-logo.png';
import aboutShape1 from '../../assets/images/bussiness-consulting/about/shape-01.png';

const counters = [
  { value: 25 },  
];

export default function AboutSection() {
  return (
    <section className="about-wrapper about-three">
      <div className="shape">
        <img
          src={aboutShape}
          alt="shape"
          className="shape-2"
        />
      </div>
      <div className="about-three__image ks_fade_anim" data-delay=".3">
        <div className="image">
          <img
            src={aboutImage}
            alt="about"
          />
        </div>
        <img
          src={aboutShape1}
          alt="shape"
          className="shape-1"
        />

        <div className="experience">
          <div className="infu">
            <div className="h3 num">
              <CounterUp end={counters[0].value} />
              +
            </div>
            <p>
              Year of experience <br />
              Consultant since 1998
            </p>
          </div>

          <div className="about-logo">
            <img
              src={aboutLogo}
              alt="logo"
            />
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="about-two__inner section-bg-5 section-padding">
        <div className="auto-container">
          <div className="row">
            {/* Left Text */}
            <div className="col-xl-6 ks_fade_anim" data-delay=".3">
              <div className="bc-section-title">
                <div className="sub-title white-sub-title">About us</div>

                <div className="h2 title white-title split-text split-in-right">
                  Choose Trusted Experts <br className="d-none d-xl-block" />
                  With A Proven Track Record To Elevate Your Business.
                </div>
              </div>

              <p className="text mt-4 pe-lg-5 me-lg-5">
                Our team of seasoned consultants brings years of hands-on
                experience, industry insight, and strategic thinking to help
                you overcome challenges and unlock new growth.
              </p>

              <Link className="theme-btn-main mt-4 mb-5 mb-xl-0" href="/page-about">
                <span className="theme-btn-arrow-left transparent-arrow-2">
                  <i className="far fa-long-arrow-right"></i>
                </span>

                <span className="theme-btn theme-btn-white">
                  Discover More
                </span>

                <span className="theme-btn-arrow-right transparent-arrow-2">
                  <i className="far fa-long-arrow-right"></i>
                </span>
              </Link>
            </div>

            {/* Right Features */}
            <div className="col-xl-6 ks_fade_anim" data-delay=".4">
              <div className="about-three__content">
                {/* Mission */}
                <div className="features-item">
                  <div className="h4 title">Our Mission.</div>
                  <p className="text">
                    Our team of seasoned consultants brings years of hands-on
                    experience, industry insight, and strategic thinking to
                    help you overcome challenges and drive success.
                  </p>
                </div>

                {/* Vision */}
                <div className="features-item">
                  <div className="h4 title">Our Vision.</div>
                  <p className="text">
                    Our goal is to empower businesses with innovative solutions,
                    sustainable growth strategies, and long-term value creation.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}