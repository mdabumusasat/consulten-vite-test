
import React from "react"; 
import { Link } from "react-router-dom";
import news01 from "../../assets/images/home-1/news/news-01.jpg";
import news02 from "../../assets/images/home-1/news/news-02.jpg";
import news03 from "../../assets/images/home-1/news/news-03.jpg";

export default function NewsSection() {
  const newsData = [
    {
      id: 1,
      image: news01,
      category: "Digital",
      date: "June 02, 2026",
      title: "Exploring the future of innovation",
      delay: ".4",
    },
    {
      id: 2,
      image: news02,
      category: "Digital",
      date: "June 02, 2026",
      title: "Unraveling the Latest Digital Trends",
      delay: ".5",
    },
    {
      id: 3,
      image: news03,
      category: "Digital",
      date: "June 02, 2026",
      title: "Exploring the future of innovation",
      delay: ".7",
    },
    {
      id: 4,
      image: news02,
      category: "Digital",
      date: "June 02, 2026",
      title: "Unraveling the Latest Digital Trends",
      delay: ".5",
    },
    {
      id: 5,
      image: news03,
      category: "Digital",
      date: "June 02, 2026",
      title: "Exploring the future of innovation",
      delay: ".7",
    },
    {
      id: 6,
      image: news01,
      category: "Digital",
      date: "June 02, 2026",
      title: "Exploring the future of innovation",
      delay: ".4",
    },
  ];

  return (
    <section className="news-wrapper news-one section-padding pt-90">
      <div className="auto-container">
        <div className="news-one__inner pt-0">
          <div className="row">
            {newsData.map((news) => (
              <div
                key={news.id}
                className="col-xl-4 col-lg-6 col-md-6 ks_fade_anim"
                data-delay={news.delay}>
                <div className="news-one__single-card">
                  <div className="image">
                    <img src={news.image} alt={news.title} />
                    <img src={news.image} alt={news.title} />
                  </div>
                  <div className="content">
                    <ul className="list">
                      <li>{news.category}</li>
                      <li>.</li>
                      <li>{news.date}</li>
                    </ul>
                    <div className="h4 title">
                      <Link to="/news-details">
                        {news.title}
                      </Link>
                    </div>
                    <Link to="/news-details" className="read">
                      <i className="far fa-long-arrow-right"></i>
                      Read More
                    </Link>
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