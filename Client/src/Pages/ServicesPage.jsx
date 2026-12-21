import React, { useState, useEffect } from "react";
import PageHero from "../components/PageHero.jsx";
import BOQ from "./Sections/BOQ.jsx"
import image from '../../images/Header images/new-recently-built-highway-brcko-district-bosnia-herzegovina.jpg'
import { useNavigate } from "react-router-dom";
import { GetAllEntry } from "../Helper/helperFunctions.js"
import "../css/ProjectCostGrid.css"

export default function ServicesPage() {

    const navigate = useNavigate();
    const [allVehicles, setAllVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api")
        .replace(/\/api\/?$/, "");

    const getVehicleImageUrl = (imagePath) => {
        if (typeof imagePath !== "string" || !imagePath) {
            return "";
        }

        const imageName = imagePath.split(/[\\/]/).pop();
        return imageName ? `${API_BASE_URL}/images/${encodeURIComponent(imageName)}` : "";
    };

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                setLoading(true);
                setError("");
                const vehicleData = await GetAllEntry("vehicles");
                if (!Array.isArray(vehicleData)) {
                    throw new Error("Vehicles response was not a list.");
                }
                setAllVehicles(vehicleData);
            } catch (fetchError) {
                console.error("Error fetching vehicles:", fetchError);
                setError(fetchError.message || "Failed to retrieve vehicles.");
            } finally {
                setLoading(false);
            }
        };

        fetchVehicles();
    }, []);

    return (
        <>
            <PageHero
                eyebrow="Our Services"
                title={<>From first plan<br />to final handover.</>}
                description="A trusted partner for civil engineering, infrastructure, construction and project delivery across South Africa."
                image={image}
            />

            <main className="services-page">
                <section className="services-boq-section">
                    <BOQ />
                </section>

                <section className="project-cost-section services-plant-section">
                    <div className="project-cost-header">
                        <span className="section-eyebrow">PLANT AND MACHINERY HIRE</span>
                        <h2>The Right Equipment for Your Project</h2>
                        <p>
                            At ZOWA CIVIL & INFRASTRUCTURE, we understand that having
                            the right machinery is essential for successful
                            project delivery. We provide plant and equipment hire
                            solutions to support projects of different sizes
                            and requirements.
                        </p>
                    </div>

                    {loading && <p role="status">Loading vehicles...</p>}
                    {error && <p className="error-message" role="alert">{error}</p>}
                    {!loading && !error && allVehicles.length === 0 && (
                        <p>No vehicles are currently available.</p>
                    )}

                    {!loading && !error && allVehicles.length > 0 && (
                        <div className="project-cost-grid">
                            {allVehicles.map((option) => (
                                <article
                                    className="project-cost-card"
                                    key={option.VehicleID}
                                    onClick={() => navigate("/contact")}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            navigate("/contact");
                                        }
                                    }}
                                >
                                    <div className="project-cost-image">
                                        <img
                                            src={getVehicleImageUrl(option.VehicleImage)}
                                            alt={option.VehicleName}
                                        />
                                    </div>

                                    <div className="project-cost-content">
                                        <h3>{option.VehicleName}</h3>
                                        <p>{option.VehicleDescription}</p>
                                    </div>

                                    <div className="project-cost-link">
                                        <span>Contact us.</span>
                                        <span>→</span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>


        </>
    );
}