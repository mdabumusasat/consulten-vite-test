
import React from "react";
import ctaImage from '../../assets/images/financial-advisor/cta/cta-01.jpg';
import clientImage from '../../assets/images/seo-home/testimonial/client-01.png';

export default function CtaSection() {
  return (
    <section className="cta-wrapper cta-one">
      <div className="container-fluid">
        <div className="cta-one__inner">
          <div
            className="left ks_fade_anim"
            data-delay=".4"
            data-fade-from="left">
            <div className="head">
              <div className="h3 num">$1,800</div>
              <p>
                Annual Savings <br />
                Through Budgeting Plans
              </p>
            </div>

            <div className="bottom">
              <div className="image">
                <img
                  src={ctaImage}
                  alt="CTA Image"
                />
              </div>

              <ul className="list">
                <li>
                  <i className="fa-solid fa-check"></i>Powerful Features That
                  Drive Results
                </li>
                <li>
                  <i className="fa-solid fa-check"></i>Annual Savings Through
                  Budget Plans
                </li>
                <li>
                  <i className="fa-solid fa-check"></i>Powerful Features That
                  Drive Results
                </li>
                <li>
                  <i className="fa-solid fa-check"></i>Annual Savings Through
                  Budget Plans
                </li>
              </ul>
            </div>
          </div>

          {/* QUOTE */}
          <div
            className="quote ks_fade_anim"
            data-delay=".4"
            data-fade-from="right"
          >
            <div className="icon">
              <i className="fa-sharp fa-solid fa-ditto"></i>
            </div>

            <p className="text">
              True progress is made not in isolation, but in
              partnership—with those who trust us, challenge us, and grow with
              us. Our journey is defined by the success stories we’ve helped
              shape over the past 30 years.
            </p>

            <div className="quote-info">
              <div className="image">
                <img
                  src={clientImage}
                  alt="Client"
                />
              </div>

              <div className="name-info">
                <div className="h5 name">Robert Ingersoll – Quote</div>
                <span>CEO Consulten Consulting</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}