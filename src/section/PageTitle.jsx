import React from "react";
import { Link } from 'react-router-dom';
import pageTitleBg from "../../assets/images/home-1/inner/page-title-bg.png";

const PageTitle = (props) => {
    return (
        <>
        <section className="page-title" style={{ backgroundImage: `url(${pageTitleBg})` }}>
            <div className="auto-container">
                <div className="title-outer text-center">
                    <div className="h1 title">{props.pageName}</div>
                    <ul className="page-breadcrumb">
                        <li><Link to="/">Home</Link></li>
                        <li>{props.pageName}</li>
                    </ul>
                </div>
            </div>
        </section>
        </>
    );
};

export default PageTitle;