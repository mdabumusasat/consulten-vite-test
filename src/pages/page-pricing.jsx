import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import Pricing from "../section/Pricing";

function PricingPage() {

    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="four">
                <PageTitle pageName="Pricing" />
                <Pricing />
            </Layout>
        </div>
        </>
    )
}
export default PricingPage