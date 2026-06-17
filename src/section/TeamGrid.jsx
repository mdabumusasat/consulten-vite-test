
import React from "react";
import { Link } from "react-router-dom";
import team01 from "../../assets/images/home-1/team/team-01.jpg";
import team02 from "../../assets/images/home-1/team/team-02.jpg";
import team03 from "../../assets/images/home-1/team/team-03.jpg";
import team04 from "../../assets/images/home-1/team/team-04.jpg";

export default function TeamSection() {
  const team = [
    {
      name: "Annette Black",
      role: "Developer",
      image: team01,
    },
    {
      name: "Annette Black",
      role: "Developer",
      image: team02,
    },
    {
      name: "Annette Black",
      role: "Developer",
      image: team03,
    },
    {
      name: "Annette Black",
      role: "Developer",
      image: team04,
    },
    {
      name: "Annette Black",
      role: "Developer",
      image: team03,
    },
    {
      name: "Annette Black",
      role: "Developer",
      image: team02,
    },
    {
      name: "Annette Black",
      role: "Developer",
      image: team04,
    },
    {
      name: "Annette Black",
      role: "Developer",
      image: team01,
    },
  ];

  return (
    <section className="team-wrapper section-padding pt-90">
      <div className="auto-container">
        <div className="row">

          {team.map((member, index) => (
            <div
              className="col-xl-3 col-lg-3 col-md-4 col-sm-6 col-12"
              key={index}
            >
              <div className="team-one__single-card">

                {/* Image */}
                <div className="image">
                  <img src={member.image} alt={member.name} />
                </div>

                {/* Content */}
                <div className="content">

                  {/* Social Links */}
                  <div className="social-link">
                    <Link to="#"><i className="fa-brands fa-x-twitter"></i></Link>
                    <Link to="#"><i className="fa-brands fa-facebook-f"></i></Link>
                    <Link to="#"><i className="fa-brands fa-pinterest"></i></Link>
                    <Link to="#"><i className="fa-brands fa-instagram"></i></Link>
                  </div>
                  {/* Name */}
                  <div className="h4 name">
                    <Link to="/page-team-details">{member.name}</Link>
                  </div>
                  <p className="tag">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}