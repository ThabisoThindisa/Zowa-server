
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../css/ProjectCostGrid.css";
import "../../../images/steel-pipelines-cables-plant.jpg"
import { costOptions } from "../../Helper/ServiceOptions"


export default function ProjectCostGrid() {
    const navigate = useNavigate();

    return (
        <section className="project-cost-section">
            <div className="project-cost-header">
                <span className="section-eyebrow">BOQ MANAGEMENT</span>
                <h2>Manage Your Project Costs</h2>
                <p>
                    Create estimates, calculate project expenses and manage
                    your Bills of Quantities in one place.
                </p>
            </div>

            <div className="project-cost-grid">
                {costOptions.map((option) => (
                    <article
                        className="project-cost-card"
                        key={option.id}
                        onClick={() => navigate(option.link)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                navigate(option.link);
                            }
                        }}
                    >
                        <div className="project-cost-icon">
                            <span>{option.icon}</span>
                        </div>

                        <div className="project-cost-content">
                            <h3>{option.title}</h3>
                            <p>{option.description}</p>
                        </div>

                        <div className="project-cost-link">
                            <span>Explore service</span>
                            <span>→</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
