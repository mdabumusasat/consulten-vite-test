
import React, {useState} from "react";
import { Link } from "react-router-dom";
import ModalVideo from 'react-modal-video';
import CounterUp from '../../lib/CounterUp';
import clientsImage from '../../assets/images/marketing-consulting/features/avater.png';
import featureImage from '../../assets/images/marketing-consulting/features/features-01.jpg';

const counters = [
  { value: 1200 },
];
 


const features = [
  {
    title: "Growth Strategy",
    description:
      "Our team of seasoned consultnts brings years of hands-on",
  },
  {
    title: "Client-Centric Approach",
    description:
      "Our team of seasoned consultnts brings years of hands-on",
  },
  {
    title: "Data-Driven Decisions",
    description:
      "Our team of seasoned consultnts brings years of hands-on",
  },
  {
    title: "End-to-End Solutions",
    description:
      "Our team of seasoned consultnts brings years of hands-on",
  },
];

export default function ExploreFeatureSection() {
    const [isOpen, setOpen] = useState(false);
  return (
    <>
    <section className="explore-feature section-padding">
      <div className="auto-container">
        <div className="inner">
          <div className="row align-items-end">
            <div className="col-xl-6">
              <div className="mc-section-title">
                <div className="sub-title">
                  Explore Features
                </div>

                <h2 className="title split-text split-in-right">
                  Where Trust Meets
                  <br />
                  Unwavering Commitment
                </h2>
              </div>
            </div>

            <div className="offset-xl-1 col-xl-5">
              <p className="text">
                Our team of seasoned consultants brings
                years of hands-on experience, industry
                insight, and strategic thinking to help you
                overcome challenges and unlock new growth
                opportunities.
              </p>
            </div>
          </div>
        </div>

        <div className="explore-feature__content">
          <div className="row">
            {/* Counter Card */}
            <div
              className="col-xl-5 col-lg-5 ks_fade_anim"
              data-delay=".3">
              <div className="card count-box">
                <div className="h3 num"><CounterUp end={counters[0].value} />+</div>
                <p className="text">
                  We’ve successfully managed and executed
                  over a thousand multi-channel marketing
                  campaigns.
                </p>
                <div className="btn-box">
                  <Link
                    to="/page-contact"
                    className="btn-style2 mt-4">
                    <span className="theme-btn-arrow-left">
                      <i className="far fa-long-arrow-right"></i>
                    </span>
                    <span className="theme-btn">
                      Get In Touch
                    </span>
                    <span className="theme-btn-arrow-right">
                      <i className="far fa-long-arrow-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div
              className="col-xl-7 col-lg-7 ks_fade_anim"
              data-delay=".4">
              <div className="explore-feature__items">
                {features.map((item, index) => (
                  <div
                    className="explore-feature__single-item"
                    key={index}>
                    <div className="icon">
                      <i className="fa-solid fa-check"></i>
                    </div>
                    <div className="title-info">
                      <h4 className="title">
                        {item.title}
                      </h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Video Card */}
            <div
              className="col-xl-4 col-lg-4 pe-lg-0 ks_fade_anim"
              data-delay=".5"
            >
              <div className="video-card">
                <a
                  onClick={() => setOpen(true)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-icon video-popup"
                >
                  <i className="fas fa-play"></i>
                  <i className="video-button-ripple"></i>
                </a>

                <h4 className="title">
                  We guide you through every step—from
                  policy review to risk assessment.
                </h4>

                <div className="clients">
                  <p>3M+ Trusted Clients</p>

                 <img
                    src={clientsImage}
                    alt="Clients"
                  />
                </div>
              </div>
            </div>

            {/* Feature Image */}
            <div
              className="col-xl-8 col-lg-8 ks_fade_anim"
              data-delay=".6">
              <div className="image">
               <img
                src={featureImage}
                  alt="Explore Features"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="L61p2uyiMSo" onClose={() => setOpen(false)} />
    </>
  );
}