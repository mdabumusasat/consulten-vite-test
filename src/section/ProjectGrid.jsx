
import React from "react";
import { Link } from "react-router-dom";
import project01 from "../../assets/images/financial-advisor/project/project-01.jpg";
import project02 from "../../assets/images/financial-advisor/project/project-02.jpg";
import project03 from "../../assets/images/financial-advisor/project/project-03.jpg";

export default function ProjectStackSection() {
  const projects = [
    {
      id: "01",
      title: "Rebranding for Market",
      img: project01,
      tags: ["Marketing", "Business", "Consulting"],
    },
    {
      id: "02",
      title: "Social Advertising",
      img: project02,
      tags: ["Marketing", "Business", "Consulting"],
    },
    {
      id: "03",
      title: "Performance Analytics",
      img: project03,
      tags: ["Marketing", "Business", "Consulting"],
    },
  ];

  return (
    <section className="project-wrapper project-two section-padding pt-60 pb-60">
      <div className="container">
        <div className="row">
          <div className="col-xl-12">

            <div className="stack-panel-pin-area">

              {projects.map((project, index) => (
                <div
                  key={index}
                  className="project-two__single-card stack-panel-pin not-hide-cursor"
                  data-cursor="View<br>Demo"
                >

                  {/* Image */}
                  <div className="image">
                    <Link to="/page-project-details" className="cursor-hide">
                      <img src={project.img} alt={project.title} />
                    </Link>
                  </div>

                  {/* Content */}
                  <div className="content">

                    <div className="title-info">
                      <div className="h3 title">{project.title}</div>

                      <div className="tag">
                        {project.tags.map((tag, i) => (
                          <React.Fragment key={i}>
                            <span>{tag}</span>
                            {i !== project.tags.length - 1 && (
                              <div className="dot">
                                <i className="fa-solid fa-circle"></i>
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    <div className="num">{project.id}</div>
                  </div>

                </div>
              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}