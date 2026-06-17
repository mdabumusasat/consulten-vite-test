import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import About from "../section/About/About";
import Funfact from "../section/About/Funfact";
import Service from "../section/About/Service";
import Marquee from "../section/About/Marquee";
import Testimonial from "../section/About/Testimonial";

function AboutUs() {

    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="four">
                <PageTitle pageName="About Us" />
                <About />
                <Funfact />
                <Service />
                <Marquee />
                <Testimonial />
            </Layout>
        </div>
        </>
    )
}
export default AboutUs