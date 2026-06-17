
import React from "react";
import { Link } from "react-router-dom";
import serviceImage1 from '../../assets/images/financial-advisor/service/service-01.jpg';
import serviceImage2 from '../../assets/images/financial-advisor/service/service-02.jpg';
import serviceImage3 from '../../assets/images/financial-advisor/service/service-03.jpg';
import serviceImage4 from '../../assets/images/financial-advisor/service/service-04.jpg';
import serviceImage5 from '../../assets/images/financial-advisor/service/service-05.jpg';
import serviceImage6 from '../../assets/images/financial-advisor/service/service-06.jpg';

export default function ServiceSection() {
  return (
    <section className="service-wrapper service-six section-padding pt-0">
      <div className="auto-container">
        <div className="section-title-area mb-30">
          <div className="fa-section-title">
            <div className="sub-title">explore Our Service</div>

            <div className="h2 title split-text split-in-right">
              What We are Offering to Our <br /> Potential Client
            </div>
          </div>

          <p className="text text-black">
            We believe in delivering top-tier technology solutions without any’s
            compromising your budget. Our cost-effective approach ensures get
            maximum value from every investment
          </p>
        </div>

        <div className="row">
          {[
            {
              num: "01",
              title: "Investment <br /> Management",
              img: serviceImage1,
            },
            {
              num: "02",
              title: "Wealth <br />Management",
              img: serviceImage2,
            },
            {
              num: "03",
              title: "Estate <br /> Planning",
              img: serviceImage3,
            },
            {
              num: "04",
              title: "Insurance & Risk <br /> Management",
              img: serviceImage4,
            },
            {
              num: "05",
              title: "Business <br /> Consulting",
              img: serviceImage5,
            },
            {
              num: "06",
              title: "Education <br /> Savings Plans",
              img: serviceImage6,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="col-xl-4 col-lg-6 col-md-6 ks_fade_anim"
              data-delay={`.${i + 3}`}
            >
              <div className="service-six__single-card">
                <div className="content">
                  <div className="num">{item.num}</div>

                  <div className="head">
                    <div
                      className="h3 title"
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    />
                    <div className="image">
                      <img
                        src={item.img}
                        alt={item.title.replace(/<br\s*\/?>/g, " ")}
                      />
                    </div>
                  </div>

                  <p className="text">
                    We believe in delivering top-tier <br /> technology solutions
                  </p>

                  <Link
                    className="theme-btn-main style-2"
                    to="/page-service-details"
                  >
                    <span className="theme-btn-arrow-left">
                      <i className="far fa-long-arrow-right"></i>
                    </span>

                    <span className="theme-btn theme-btn-small">
                      Read More
                    </span>

                    <span className="theme-btn-arrow-right">
                      <i className="far fa-long-arrow-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}