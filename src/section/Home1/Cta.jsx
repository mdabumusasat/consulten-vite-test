
import React from "react";
import ctaBg from '../../assets/images/bussiness-consulting/cta/cta-01.jpg';
import ctaImage2 from '../../assets/images/bussiness-consulting/cta/cta-02.jpg';
import ctaImage3 from '../../assets/images/bussiness-consulting/cta/cta-03.png';
import ctaLogo from '../../assets/images/bussiness-consulting/cta/cta-logo.png';

const features = [
  {
    title: "Customer Care",
    description:
      "We believe in delivering top-tier technology solutions without any’s",
  },
  {
    title: "Customer Care",
    description:
      "We believe in delivering top-tier technology solutions without any’s",
  },
];

export default function CtaSectionTwo() {
  return (
    <section className="cta-wrapper cta-two section-padding pb-0">
      <div
        className="bg-cover cta-two__bg-image"
        style={{
          backgroundImage:
            `url(${ctaBg})`,
        }}
      />
      <div className="cta-two__experience section-bg-5">
        <div className="h3 num">
          <span>340</span>M +
        </div>
        <p>
          Saved Through Process
          <br className="d-none d-md-block" />
          Optimization
        </p>
      </div>

      {/* Floating Images */}
      <div className="image-wrap">
        <div className="image-2">
          <img
            src={ctaImage2}
            alt="CTA"
          />
        </div>

        <div className="logo">
          <img
            src={ctaLogo}
            alt="Logo"
          />
        </div>
      </div>

      <div className="auto-container">
        <div className="cta-two__content mt-5 mt-lg-0">
          <div className="row">
            {/* Left Image */}
            <div className="col-xl-3 col-lg-6">
              <div className="image-1">
                <img
                  src={ctaImage3}
                  alt="CTA Illustration"
                />
              </div>
            </div>

            {/* Content */}
            <div className="col-xl-4 col-lg-6">
              <div className="bc-section-title ps-xl-0 ps-lg-0 ps-4 pt-xl-0 pt-lg-0 pt-4">
                <div className="sub-title">
                  OUR GROWING WITH CLIENTS
                </div>

                <h2 className="title split-text split-in-right">
                  23 Years Strong. Growing with You
                </h2>
              </div>

              {features.map((item, index) => (
                <div
                  key={index}
                  className={`single-item ${
                    index === features.length - 1 ? "border-0" : ""
                  }`}
                >
                  <div className="icon">
                    <i className="fa-solid fa-check" />
                  </div>

                  <div className="title-info">
                    <h5 className="title">{item.title}</h5>

                    <p>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote Section */}
            <div className="col-xl-5">
              <div className="quote">
                <div className="icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="63"
                    height="60"
                    viewBox="0 0 63 60"
                    fill="none"
                  >
                    <g clipPath="url(#clip0)">
                      <path
                        d="M58.4548 60C58.4548 60 51.604 29.2359 62.5234 0L55.0284 0C55.0284 0 34.0452 23.3464 34.0452 60L58.4548 60Z"
                        fill="#0E3639"
                      />
                      <path
                        d="M24.408 60C24.408 60 17.5572 29.2359 28.4766 0L20.9815 0C20.9815 0 -0.00166 23.3464 -0.00166 60L24.408 60Z"
                        fill="#0E3639"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0">
                        <rect
                          width="62.5229"
                          height="60"
                          fill="white"
                          transform="translate(62.5234 60) rotate(-180)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </div>

                <p className="text">
                  True progress is made not in isolation, but in
                  partnership—with those who trust us, challenge us,
                  and grow with us. Our journey is defined by the
                  success stories we’ve helped shape over the past
                  30 years.
                </p>

                <div className="quote-info">
                  <h4 className="name">
                    Robert Ingersoll – Quote
                  </h4>

                  <span>CEO Consulten Consulting</span>
                </div>
              </div>
            </div>
            {/* End Quote */}
          </div>
        </div>
      </div>
    </section>
  );
}