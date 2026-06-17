import React from "react";
import Layout from '../layouts/Layout';
import Banner from "../section/Home3/Banner";
import About from "../section/Home3/About";
import Funfact from "../section/Home3/Funfact";
import Service from "../section/Home3/Service";
import Track from "../section/Home3/Track";
import Cta from "../section/Home3/Cta";
import Project from "../section/Home3/Project";
import Video from "../section/Home3/Video";
import Brand from "../section/Home3/Brand";
import Faqs from "../section/Home3/Faqs";
import Testimonial from "../section/Home3/Testimonial";
import News from "../section/Home3/News";

function Home3() {
    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="three" FooterStyle="three" styleMode="Green">
                <Banner />
                <About />
                <Funfact />
                <Service />
                <Track />
                <Cta />
                <Project />
                <Video />
                <Brand />
                <Faqs />
                <Testimonial />
                <News />
            </Layout>
        </div>
        </>
    );
}
export default Home3