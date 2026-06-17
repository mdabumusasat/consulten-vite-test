
import React from "react";
import { Link } from "react-router-dom";
import industriesShape from '../../assets/images/bussiness-consulting/industries/shape-01.png';
import industriesImage from '../../assets/images/bussiness-consulting/industries/industries-01.jpg';

const industriesRow1 = [
  "Agribusiness",
  "Healthcare & Life Sciences",
  "Automotive & Mobility",
  "Financial Services",
  "Telecommunications",
];

const industriesRow2 = [
  "Agribusiness",
  "Healthcare & Life Sciences",
  "Technology",
  "Automotive & Mobility",
  "Financial Services",
  "Telecommunications",
];

export default function IndustriesSection() {
  return (
    <section className="industries-wrapper industries-one section-padding section-bg-5">
      <div className="shape">
        <img
          src={industriesShape}
          alt="Shape"
          className="shape-01"
        />
      </div>
      <div className="auto-container">
        <div className="bc-section-title text-center">
          <div className="sub-title white-sub-title">
            Industries we Help
          </div>
          <h2 className="title white-title split-text split-in-right">
            Expert Business Solutions for Every Industry
          </h2>
        </div>
        <div className="industries-one__inner">
          <div className="industries-one__items">
            {industriesRow1.map((industry, index) => (
              <div
                key={index}
                className="industries-one__single-item bw-hover-image">
                <span>{industry}</span>
                <div
                  className="image"
                  style={{
                    backgroundImage:
                      `url(${industriesImage})`,
                  }}
                />
              </div>
            ))}
          </div>
          <div className="industries-one__items style-2">
            {industriesRow2.map((industry, index) => (
              <div
                key={index}
                className="industries-one__single-item bw-hover-image">
                <span>{industry}</span>
                <div
                  className="image"
                  style={{
                    backgroundImage:
                      `url(${industriesImage})`,
                  }}
                />
              </div>
            ))}
          </div>
          <div className="industries-one__items">
            {industriesRow1.map((industry, index) => (
              <div
                key={`third-${index}`}
                className="industries-one__single-item bw-hover-image">
                <span>{industry}</span>
                <div
                  className="image"
                  style={{
                    backgroundImage:
                      `url(${industriesImage})`,
                  }}
                />
              </div>
            ))}
          </div>
          <Link to="/page-project" className="btn-style2">
            <span className="theme-btn-arrow-left">
              <i className="far fa-long-arrow-right" />
            </span>
            <span className="theme-btn">
              See All Industries
            </span>
            <span className="theme-btn-arrow-right">
              <i className="far fa-long-arrow-right" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}