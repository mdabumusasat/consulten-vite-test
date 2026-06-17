import React from "react";
import Layout from '../layouts/Layout';
import Banner from '../section/Home1/Banner';
import Marquee from "../section/Home1/Marquee";
import Funfact from "../section/Home1/Funfact";
import Service from "../section/Home1/Service";
import About from "../section/Home1/About";
import Features from "../section/Home1/Features";
import Case from "../section/Home1/Case";
import Work from "../section/Home1/Work";
import Cta from "../section/Home1/Cta";
import Industries from "../section/Home1/Industries";
import Testimonial from "../section/Home1/Testimonial";
import Pricing from "../section/Home1/Pricing";
import Faqs from "../section/Home1/Faqs";
import News from "../section/Home1/News";
import Contact from "../section/Home1/Contact";
import Brand from "../section/Home1/Brand";


function Home1() {
    return (
        <>
        <div className="page-wrapper">
            <Layout>
                <Banner />
                <Marquee />
                <Funfact />
                <Service />
                <About />
                <Features />
                <Case />
                <Work />
                <Cta />
                <Industries />
                <Testimonial />
                <Pricing />
                <Faqs />
                <News />
                <Contact />
                <Brand />
            </Layout>
        </div>
        </>
    );
}
export default Home1;