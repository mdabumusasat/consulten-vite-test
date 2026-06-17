
import React from "react";
import { Link } from "react-router-dom";
import newsImage1 from '../../assets/images/bussiness-consulting/news/news-01.jpg';
import newsImage2 from '../../assets/images/bussiness-consulting/news/news-02.jpg';

const newsData = [
  {
    image: newsImage1,
    category: "Business",
    author: "Post By Admin",
    title: "The Power of Compound Interest Why Starting Early Matters",
    description:
      "It is a long established fact that a reader will be distracted by the readable content of a page",
    link: "/news-details",
    delay: ".3",
  },
  {
    image: newsImage2,
    category: "Business",
    author: "Post By Admin",
    title: "The Power of Compound Interest Why Starting Early Matters",
    description:
      "It is a long established fact that a reader will be distracted by the readable content of a page",
    link: "/news-details",
    delay: ".4",
  },
];

export default function NewsSectionTwo() {
  return (
    <section className="news-wrapper news-two section-padding pb-60">
      <div className="auto-container">
        <div className="row">
          <div className="col-xl-4 col-lg-10">
            <div className="bc-section-title">
              <div className="sub-title">Latest Blog & News</div>
              <h2 className="title split-text split-in-right">
                Check Out Latest News Update & Articles
              </h2>
            </div>
            <p>
              Stay informed with expert insights, practical tips,
              and the latest updates world
            </p>
            <div className="theme-btn-wrapper style-1 mb-5 mb-xl-0">
              <Link
                to="/news-grid"
                className="theme-btn-main">
                <span className="theme-btn-arrow-left transparent-arrow">
                  <i className="far fa-long-arrow-right" />
                </span>
                <span className="theme-btn">
                  View All News
                </span>
                <span className="theme-btn-arrow-right transparent-arrow">
                  <i className="far fa-long-arrow-right" />
                </span>
              </Link>
            </div>
          </div>
          <div className="col-xl-8 col-lg-12">
            {newsData.map((news, index) => (
              <div
                key={index}
                className="news-two__single-card ks_fade_anim"
                data-delay={news.delay}>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="image">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="img-fluid"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="content">
                      <ul className="list">
                        <li>{news.category}</li>
                        <li>{news.author}</li>
                      </ul>
                      <h4 className="title">
                        <Link to={news.link}>
                          {news.title}
                        </Link>
                      </h4>
                      <p className="text">
                        {news.description}
                      </p>
                      <Link
                        to={news.link}
                        className="theme-btn-main">
                        <span className="theme-btn-arrow-left transparent-arrow">
                          <i className="far fa-long-arrow-right" />
                        </span>
                        <span className="theme-btn">
                          Get Started
                        </span>
                        <span className="theme-btn-arrow-right transparent-arrow">
                          <i className="far fa-long-arrow-right" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}