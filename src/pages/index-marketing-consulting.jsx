import React from "react";
import Layout from '../layouts/Layout';
import Banner from "../section/Home2/Banner";
import Features from "../section/Home2/Features";
import About from "../section/Home2/About";
import Service from "../section/Home2/Service";
import Explore from "../section/Home2/Explore";
import Project from "../section/Home2/Project";
import Work from "../section/Home2/Work";
import Information from "../section/Home2/Information";
import Faqs from "../section/Home2/Faqs";
import Video from "../section/Home2/Video";
import Testimonial from "../section/Home2/Testimonial";
import TextSlider from "../section/Home2/TextSlider";
import Contact from "../section/Home2/Contact";
import News from "../section/Home2/News";
import Brand from "../section/Home2/Brand";

function Home2() {
    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="two" FooterStyle="two" styleMode="Blue">
                <Banner />
                <Features />
                <About />
                <Service />
                <Explore />
                <Project />
                <Work />
                <Information />
                <Faqs />
                <Video />
                <Testimonial />
                <TextSlider />
                <Contact />
                <News />
                <Brand />
            </Layout>
        </div>
        </>
    );
}
export default Home2