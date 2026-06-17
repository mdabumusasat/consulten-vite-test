
import React from "react";
import { Link } from "react-router-dom";
import newsImage1 from '../../assets/images/financial-advisor/news/news-01.jpg';
import newsImage2 from '../../assets/images/financial-advisor/news/news-02.jpg';
import newsImage3 from '../../assets/images/financial-advisor/news/news-03.jpg';
import newsClient1 from '../../assets/images/financial-advisor/news/client-01.png';
import newsClient2 from '../../assets/images/financial-advisor/news/client-02.png';
import newsClient3 from '../../assets/images/financial-advisor/news/client-03.png';

export default function NewsSection() {
  const news = [
    {
      num: "04",
      tag: "Business",
      title: "How to Build a Business Strategy That Actually Works",
      img: newsImage1,
      clientImg: newsClient1,
      name: "Robert Fox",
    },
    {
      num: "20",
      tag: "Advisor",
      title: "How to Build a Business Strategy That Actually Works",
      img: newsImage2,
      clientImg: newsClient2,
      name: "Wade Warren",
    },
    {
      num: "23",
      tag: "Business",
      title: "How to Build a Business Strategy That Actually Works",
      img: newsImage3,
      clientImg: newsClient3,
      name: "Ralph Edwards",
    },
  ];

  return (
    <section className="news-wrapper news-four section-padding">
      <div className="auto-container">
        <div className="fa-section-title text-center">
          <div className="sub-title">Explore Our News</div>
          <div className="h2 title split-text split-in-right">
            Check out latest news <br /> update & articles
          </div>
        </div>
        <div className="row">
          {news.map((item, i) => (
            <div
              key={i}
              className="col-xl-4 col-lg-4 col-md-6 ks_fade_anim"
              data-delay={`.${i + 3}`}>
              <div className="news-four__single-card">
                <div className="image">
                  <img
                    src={item.img}
                    alt={item.title}
                  />
                  <img
                    src={item.img}
                    alt={item.title}
                  />
                  <div className="num">{item.num}</div>
                </div>
                <div className="content">
                  <div className="tag">
                    <span>{item.tag}</span>
                  </div>
                  <div className="h3 title">
                    <Link to="/news-details">{item.title}</Link>
                  </div>
                  <div className="bottom">
                    <div className="clients-info">
                      <div className="client-image">
                        <img
                          src={item.clientImg}
                          alt={item.name}
                        />
                      </div>
                      <div className="name-info">
                        <div className="h6 name">{item.name}</div>
                        <span>Admin</span>
                      </div>
                    </div>
                    <Link to="/news-details" className="icon">
                      <i className="far fa-long-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}