import { Link } from "react-router-dom";
import React from 'react';
import ErrorImg from "../../assets/images/home-1/inner/404.jpg";

const Error = () => {
    return (
        <>
  <section className="">
    <div className="auto-container pt-120 pb-70">
      <div className="row">
        <div className="col-xl-12">
          <div className="error-page__inner">
            <div className="error-page__title-box">
              <img src={ErrorImg} alt=""/>
              <div className="h3 error-page__sub-title">Page not found!</div>
            </div>
            <p className="error-page__text">Sorry we can't find that page! The page you are looking <br /> for
              was never existed.</p>
            <form className="error-page__form">
              <div className="error-page__form-input">
                <input type="search" placeholder="Search here"/>
                <button type="submit"><i className="lnr lnr-icon-magnifier"></i></button>
              </div>
            </form>
            <Link to="/" className="btn-style2">
              <span className="theme-btn-arrow-left">
                <i className="far fa-long-arrow-right"></i>
              </span>
              <span className="theme-btn">Back to Home</span>
              <span className="theme-btn-arrow-right"><i className="far fa-long-arrow-right"></i></span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
        </>
    );
};

export default Error;