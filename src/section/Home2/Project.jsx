
import React from "react";
import { Link } from "react-router-dom";
import projectImage1 from '../../assets/images/marketing-consulting/project/project-01.jpg';
import projectImage2 from '../../assets/images/marketing-consulting/project/project-02.jpg';
import projectImage3 from '../../assets/images/marketing-consulting/project/project-03.jpg';

const projects = [
  {
    title: "Strategy Development",
    image: projectImage1,
    tags: ["Marketing", "Business", "Consulting"],
  },
  {
    title: "Performance Monitoring",
    image: projectImage2,
    tags: ["Marketing", "Business", "Consulting"],
  },
  {
    title: "Analysis & Research",
    image: projectImage3,
    tags: ["Marketing", "Business", "Consulting"],
  },
];

export default function ProjectSection() {
  return (
    <section className="project-wrapper project-one section-padding section-bg-4">
      <div className="auto-container">
        <div className="mc-section-title text-center">
          <div className="sub-title white-sub-title">
            Explore Our Service
          </div>
          <h2 className="title white-title split-text split-in-right">
            Selected Case Studies That
            <br />
            Reflect Our Expertise
          </h2>
        </div>
      </div>
      <div className="container container-1600">
        <div className="row">
          <div className="col-xl-12">
            <div className="des-portfolio-wrap">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="project-one__single-card des-portfolio-panel not-hide-cursor"
                  data-cursor="View Project">
                  <div className="image">
                    <Link
                      to="/page-project-details"
                      className="cursor-hide">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="img-fluid"
                      />
                    </Link>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      {project.title}
                    </h3>
                    <div className="tag">
                      {project.tags.map((tag, tagIndex) => (
                        <div
                          key={tagIndex}
                          className="d-flex align-items-center">
                          <span>{tag}</span>
                          {tagIndex !==
                            project.tags.length - 1 && (
                            <div className="dot">
                              <i className="fa-solid fa-circle"></i>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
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