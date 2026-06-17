
import React, { useState } from "react";
import { Link } from "react-router-dom";
import CounterUp from '../../lib/CounterUp';
import aboutImage1 from '../../assets/images/marketing-consulting/about/about-01.jpg';
import aboutImage2 from '../../assets/images/marketing-consulting/about/about-02.jpg';

const counters = [
  { value: 29 },
  { value: 92 },
  { value: 130 },
];

const tabs = [
  {
    id: "mission",
    title: "Our Mission.",
    content:
      "We believe in delivering top-tier technology solutions without compromising your budget. Our cost-effective approach ensures you get maximum value from every investment. We focus on innovation, efficiency, and long-term business success.",
  },
  {
    id: "vision",
    title: "Our Vision.",
    content:
      "Our vision is to empower businesses through innovative marketing strategies and sustainable growth solutions. We strive to become a trusted partner that drives measurable success across industries.",
  },
];

export default function AboutSectionFour() {
  const [activeTab, setActiveTab] = useState("mission");

  return (
    <section className="about-wrapper about-four section-padding pt-0">
      <div className="auto-container">
        <div className="row align-items-end">
          <div className="col-xl-6">
            <div className="mc-section-title">
              <div className="sub-title">About Us</div>
              <h2 className="title split-text split-in-right">
                The Strategic Experts Behind Proven Marketing
                Success and Scalable Growth
              </h2>
            </div>
          </div>
          <div className="offset-xl-1 col-xl-5">
            <p className="text">
              Our team of seasoned consultants brings years of
              hands-on experience, industry insight, and
              strategic thinking to help you overcome challenges
              and unlock new growth opportunities.
            </p>
          </div>
        </div>

        <div className="about-four__content">
          <div className="row">
            <div
              className="col-xl-4 col-lg-6 ks_fade_anim"
              data-delay=".3"
              data-fade-from="left">
              <div className="image">
                <img
                  src={aboutImage1}
                  alt="About"
                  className="img-fluid"
                />
              </div>
            </div>
            <div
              className="col-xl-5 col-lg-6 ks_fade_anim"
              data-delay=".3">
              <div className="mc-tab-btn">
                <ul className="nav">
                  {tabs.map((tab) => (
                    <li
                      className="nav-item"
                      key={tab.id}>
                      <div className={`nav-link ${
                          activeTab === tab.id
                            ? "active"
                            : ""
                        }`}
                        onClick={() =>
                          setActiveTab(tab.id)
                        }>
                        <div className="tab-btn2">
                          <span>{tab.title}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tab-content">
                {tabs.map((tab) => (
                  <div
                    key={tab.id}
                    className={`tab-pane fade ${
                      activeTab === tab.id
                        ? "show active"
                        : ""
                    }`}>
                    <p className="text mt-4 pt-2">
                      {tab.content}
                    </p>
                    <div className="funfact">
                      <div className="item count-box">
                        <div className="h3 num">
                          <CounterUp end={counters[1].value} />%
                        </div>
                        <p>
                          Satisfied Clients
                          <br />
                          Returning Often
                        </p>
                      </div>
                      <div className="item count-box">
                        <div className="h3 num">
                          <CounterUp end={counters[2].value} />+
                        </div>
                        <p>
                          Expanding Impact
                          <br />
                          in 25 Countries
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/page-about"
                      className="btn-style1 mt-4">
                      <span className="theme-btn-arrow-left">
                        <i className="far fa-long-arrow-right" />
                      </span>
                      <span className="theme-btn">
                        More About Us
                      </span>
                      <span className="theme-btn-arrow-right">
                        <i className="far fa-long-arrow-right" />
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="col-xl-3 col-lg-12 ks_fade_anim"
              data-delay=".3"
              data-fade-from="right">
              <div className="about-four__bottom">
                <div className="experience count-box">
                  <p>
                    Year of experience
                    <br />
                    Consulten since 1996
                  </p>
                  <div className="h3 num"><CounterUp end={counters[0].value} />+</div>
                </div>
                <div className="image-2">
                  <img
                    src={aboutImage2}
                    alt="Experience"
                    className="img-fluid"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}