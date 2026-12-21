
import React from "react";

export function Eyebrow({ children, light = false }) {
    return (
        <div className={light ? "eyebrow eyebrow--light" : "eyebrow"}>
            <span className="eyebrow-line" />
            {children}
        </div>
    );
}

export default function PageHero({ eyebrow, title, description, image, children }) {
    return (
        <section
            className="inner-hero"
            style={{
                backgroundImage: "url(" + image + ")"
            }}
        >
            <div className="inner-hero-shade" />

            <div className="inner-hero-content page-width">
                <Eyebrow light>{eyebrow}</Eyebrow>
                <h1>{title}</h1>
                <p>{description}</p>
                {children}
            </div>
        </section>
    );
}