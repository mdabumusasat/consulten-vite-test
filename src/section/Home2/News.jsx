

import React from "react";
import { Link } from "react-router-dom";
import newsImage1 from '../../assets/images/marketing-consulting/News/news-01.jpg';
import newsImage2 from '../../assets/images/marketing-consulting/News/news-02.jpg';
import newsImage3 from '../../assets/images/marketing-consulting/News/news-03.jpg';
import newsClientImage from '../../assets/images/financial-advisor/news/client-03.png';

export default function NewsThree() {
  return (
    <section className="news-wrapper news-three section-padding">
      <div className="auto-container">
        <div className="mc-section-title text-center">
          <div className="sub-title">explore Our Service</div>
          <div className="h2 title split-text split-in-right">
            Check out latest news <br className="d-none d-md-block" /> update &
            articles
          </div>
        </div>

        <div className="row">
          {/* Main Blog Card */}
          <div
            className="col-lg-8 ks_fade_anim"
            data-delay=".3">
            <div className="news-three__single-card">
              <div className="row align-items-center">
                <div className="col-sm-6">
                  <div className="image">
                    <img
                      src={newsImage1}
                      alt="AI Transformation"
                    />
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="content">
                    <ul className="list">
                      <li>Business</li>
                      <li>June 02, 2026</li>
                    </ul>

                    <div className="h3 title">
                      <Link to="/news-details">
                        Is Your Business Ready for AI-Driven Transformation?
                      </Link>
                    </div>

                    <p className="text">
                      It is a long established fact that a reader will be
                      distracted by the readable content of a page.
                    </p>

                    <div className="bottom">
                      <div className="clients-info">
                        <div className="client-image">
                          <img
                            src={newsClientImage}
                            alt="Robert Fox"
                          />
                        </div>

                        <div className="name-info">
                          <div className="h6 name">Robert Fox</div>
                          <span>Admin</span>
                        </div>
                      </div>

                      <Link
                        to="/news-details"
                        className="icon"
                      >
                        <i className="far fa-long-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* News Image 2 */}
          <div
            className="col-lg-2 col-sm-6 ks_fade_anim"
            data-delay=".4"
          >
            <div className="news-three__single-card">
              <div className="image">
                <img
                  src={newsImage2}
                  alt="News"
                />
              </div>
            </div>
          </div>

          {/* News Image 3 */}
          <div
            className="col-lg-2 col-sm-6 ks_fade_anim"
            data-delay=".5"
          >
            <div className="news-three__single-card">
              <div className="image">
                <img
                  src={newsImage3}
                  alt="News"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}