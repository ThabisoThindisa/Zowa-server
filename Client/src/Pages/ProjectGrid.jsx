
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../css/ProjectGrid.css";
import PageHero from "../components/PageHero.jsx";
import ProjectImage from "../../images/steel-pipelines-cables-plant.jpg"
import { GetAllEntry, formatDateTime } from "../Helper/helperFunctions.js"
import HeaderImage from "../../images/Header images/autumn-scenery-with-river.jpg"

export default function ProjectGrid() {
    const navigate = useNavigate();

    const [allProjects, setAllProjects] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("")
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All Statuses");
    const [locationFilter, setLocationFilter] = useState("All Locations");

    useEffect(() => {

        const fetchProjects = async () => {
            try {
                const ProjectList = await GetAllEntry("projects");
                if (!Array.isArray(ProjectList)) {
                    throw new Error("The projects response is not a list.");
                }
                setAllProjects(ProjectList);
            } catch (fetchError) {
                setError(fetchError instanceof Error ? fetchError.message : "Unable to load projects.");
            } finally {
                setLoading(false);
            }
        }

        fetchProjects()

    }, [])


    const locations = [
        "All Locations",
        ...new Set(allProjects.map(project => project.Location).filter(Boolean))
    ];

    const filteredProjects = allProjects.filter(project => {
        const matchesSearch =
            (project.ProjectName || "").toLowerCase().includes(search.toLowerCase()) ||
            (project.Location || "").toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All Statuses" ||
            project.ProjectStatus === statusFilter;

        const matchesLocation =
            locationFilter === "All Locations" ||
            project.Location === locationFilter;

        return matchesSearch && matchesStatus && matchesLocation;
    });

    const formatCurrency = amount =>
        Number(amount).toLocaleString("en-ZA", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    return (
        <>
            <PageHero
                eyebrow="Our projects"
                title={<>From Groundwork <br />to Greatness.</>}
                description="ZOWA CIVIL & INFRASTRUCTURE's completed, ongoing and
                upcoming construction and infrastructure projects. It provides detailed 
                information about each project, including its description, location, scope of work, budget, duration, progress updates, machinery used and project gallery."
                image={HeaderImage}
            />
            <section className="project-selection">

                {/* Page heading */}
                <div className="project-banner">
                    <div>
                        <h1>Our Projects</h1>
                        <p>
                            The details about each project, including its location, scope
                            of work, budget, duration, progress updates, machinery
                            used and project images.
                        </p>
                    </div>
                </div>

                {/* Search and filters */}
                <div className="project-toolbar">

                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        <option>All Statuses</option>
                        <option>Planning</option>
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Approved</option>
                        <option>Draft</option>
                        <option>Completed</option>
                    </select>

                    <select
                        value={locationFilter}
                        onChange={e => setLocationFilter(e.target.value)}
                    >
                        {locations.map(location => (
                            <option key={location} value={location}>
                                {location}
                            </option>
                        ))}
                    </select>

                    <button
                        className="new-boq-btn"
                        onClick={() => navigate("/Service_Invoice")} //Re-direct to invoices
                    >
                        + New BOQ
                    </button>

                </div>

                {/* Project grid */}
                <div className="project-grid">
                    {filteredProjects.map(project => (
                        <div className="project-card" key={project.ProjectID}>
                            <div className="project-card-main">
                                <img
                                    src={project.ImageURL || ProjectImage}
                                    alt={project.ProjectName}
                                    className="project-image"
                                />

                                <div className="project-details">

                                    <span className={`project-status ${(project.ProjectStatus || "").toLowerCase().replace(" ", "-")
                                        }`}>
                                        {project.ProjectStatus || "Unknown"}
                                    </span>

                                    <h3>{project.ProjectName}</h3>

                                    <p className="project-location">
                                        <span>📍</span>
                                        {project.Location}
                                    </p>

                                    <p className="project-budget">
                                        <span>▤</span>
                                        {project.Budget == null ? "Budget unavailable" : `R ${formatCurrency(project.Budget)}`}
                                    </p>
                                </div>

                            </div>

                            <div className="project-card-footer">

                                <div className="project-dates">
                                    <span>👷 Project: {project.ProjectName || "Not set"}</span>
                                    <span>📍 Project location: {project.Location || "Not set"}</span>
                                    <span>📅 Start: {formatDateTime(project.StartDate) || "Not set"}</span>
                                    <span>📅 End: {formatDateTime(project.EndDate) || "Not set"}</span>
                                </div>

                                <button
                                    onClick={() =>
                                        navigate("/contact")
                                    }
                                >
                                    Contact us →
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

                {/* Empty state */}
                {loading && (
                    <div className="no-projects">
                        <p>Loading projects...</p>
                    </div>
                )}
                {error && (
                    <div className="no-projects" role="alert">
                        <h3>Unable to load projects</h3>
                        <p>{error}</p>
                    </div>
                )}
                {!loading && !error && filteredProjects.length === 0 && (
                    <div className="no-projects">
                        <h3>No projects found</h3>
                        <p>Try changing your search or filters.</p>
                    </div>
                )}

                {/* Bottom information */}
                <div className="project-grid-bottom">
                    <p>
                        ℹ {loading ? "Loading projects..." : `${filteredProjects.length} projects found.`}
                        Select a project to view details or create a new BOQ.
                    </p>
                </div>

            </section>
        </>
    );
}