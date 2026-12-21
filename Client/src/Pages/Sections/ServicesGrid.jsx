import React from "react";
import { Link } from "react-router-dom";
import ArrowIcon from "../../components/ArrowIcon.jsx";

function ServiceIcon({ name }) {
    const paths = {
        engineering: (
            <>
                <path d="M4 19V9l6-4 6 4v10M2 19h16M8 19v-5h4v5M10 5V2m-2 1h4" />
                <path d="m3 9 7 4 7-4" />
            </>
        ),
        road: (
            <>
                <path d="M7 3 4 21m9-18 3 18M10 5v3m0 4v3m0 4v2" />
                <path d="M2 21h16" />
            </>
        ),
        building: (
            <path d="M4 21V4h10v17M14 9h5v12M2 21h18M7 8h1m3 0h1M7 12h1m3 0h1M7 16h1m3 0h1m6-4h1m-1 4h1" />
        ),
        management: (
            <>
                <circle cx="10" cy="7" r="3" />
                <path d="M4 20a6 6 0 0 1 12 0m-1-12 2 2 4-4M2 4l1.5 1.5L6 3" />
            </>
        ),
    };

    return (
        <svg
            aria-hidden="true"
            className="service-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {paths[name]}
        </svg>
    );
}

export default function ServicesGrid({ compact = false }) {
    const listedServices = compact ? services.slice(0, 3) : services;
    return (
        <div className={"services-grid" + (compact ? " services-grid--compact" : "")}>
            {listedServices.map((service) => (
                <article className="service-card" key={service.number}>
                    <div className="service-card-top">
                        <span className="service-number">{service.number}</span>
                        <ServiceIcon name={service.icon} />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <Link to="/contact" aria-label={`Discuss ${service.title}`}>
                        <ArrowIcon diagonal />
                    </Link>
                </article>
            ))}
        </div>
    );
}