
import React, { useEffect, useState } from "react";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import HeaderImage from "../../images/Header images/dump-truck-pit-mine.jpg";
import { Link, useNavigate } from "react-router-dom";
import "../css/about.css"; //Page css
import { GetAllEntry } from "../Helper/helperFunctions.js"

export default function AboutPage() {
    const navigate = useNavigate();
    const [ourServices, setOurServises] = useState([])
    const [Error, setError] = useState("");
    const [Loading, setLoading] = useState("");

    //Get the services from the Server.
    useEffect(() => {

        const DisplayAllServices = async () => {
            try {
                const Service_List = await GetAllEntry("services");
                if (!Array.isArray(Service_List)) {
                    throw new Error("No available services..");
                }
                setOurServises(Service_List);
            } catch (fetchError) {
                setError(fetchError instanceof Error ? fetchError.message : "Unable to load projects.");
            } finally {
                setLoading(false);
            }
        }

        DisplayAllServices()

    }, [])



    return (
        <>
            <PageHero
                eyebrow="About us"
                title={<>Built on trust.<br />Built together.</>}
                description="We are Zowa Civil & Infrastructure: a South African team 
                creating lasting value through considered civil engineering and construction."
                image={HeaderImage}
            />
            <section className="inner-content page-width about-story">
                <div className="inner-section-heading">
                    <Eyebrow>WHO WE ARE</Eyebrow>
                    <h2>Building Infrastructure. Creating Lasting Value.<br /><span>with good people.</span></h2>
                </div>
                <div className="inner-copy">
                    <p className="intro-lead">
                        At ZOWA CIVIL & INFRASTRUCTURE, we are committed to delivering
                        reliable civil construction, infrastructure development
                        and maintenance solutions. We focus on quality workmanship,
                        practical engineering solutions and dependable service that
                        contribute to sustainable infrastructure.
                    </p>
                    <p>
                        ZOWA CIVIL & INFRASTRUCTURE is a civil construction and
                        infrastructure services company focused on providing
                        practical, efficient and cost-effective solutions for
                        construction and maintenance projects.
                    </p>
                    <p>
                        We aim to support clients across various sectors by
                        delivering services that address infrastructure challenges,
                        improve operational efficiency and promote long-term sustainability.
                        Our approach is built on professionalism, attention to detail, safety
                        and a commitment to delivering projects that meet client requirements.
                    </p>
                </div>
            </section>
            <section className="values-section">
                <div className="page-width">
                    <div className="section-topline">
                        <div><Eyebrow>Our Mission and Vision.</Eyebrow><h2>Our core services<br /><span>And our vision</span></h2></div>
                        <p className="section-intro">To provide dependable civil construction and maintenance services through quality workmanship, effective project management and cost-conscious solutions.</p>
                    </div>

                    <div className="Aboutinfo-section">

                        {ourServices.map((service) => (
                            <div
                                className="Aboutinfo-card"
                                key={service.service_id}
                            >

                                <div className="Aboutinfo-icon">
                                    {service.service_icon}
                                </div>

                                <h3>{service.service_name}</h3>

                                <p>{service.service_description}</p>

                                <a href="/Project_Cost" className="service-category">
                                    {service.service_category}
                                </a>

                            </div>
                        ))}

                    </div>

                </div>
            </section >
        </>
    );
}