import React from "react";
import PageHero from "../components/PageHero.jsx";
import ProfileImage from "../../images/Header images/black-businessman-using-computer-laptop.jpg"
import "../css/ProjectCostGrid.css";
import RequestGrid from "./Sections/RequestGrid.jsx";

export default function MyServiceRequests() {
    return (
        <>
            <PageHero
                eyebrow="BOQ MANAGEMENT"
                title="My Service Requests"
                description="Review your submitted service requests and keep track of their progress."
                image={ProfileImage}
            />

            <RequestGrid />
        </>
    );
};
