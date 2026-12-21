
import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

import ArrowIcon from "./components/ArrowIcon.jsx";
import PageHero, { Eyebrow } from "./components/PageHero.jsx";

import HomeImage from "../images/Header images/warehouse-smiling-colleagues-scanning-cardboard-box-barcode-chatting.jpg";
import "./app.css";

export function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <PageHero
        eyebrow="Welcome to ZOWA CIVIL & INFRASTRUCTURE."
        title={
          <>
            Building Infrastructure. <br />
            Creating Opportunities.
          </>
        }
        description="ZOWA CIVIL & INFRASTRUCTURE is committed to delivering reliable civil construction, infrastructure development, and maintenance solutions. We bring together practical expertise, quality workmanship, and dependable services to support projects that build stronger communities."
        image={HomeImage}
      />


      {/* SERVICES SECTION */}
      <section className="services-section">
        <div className="page-width">

          <div className="section-topline">
            <div>
              <Eyebrow>Who We Are</Eyebrow>
              <h2>
                Commitment to Quality<br />
                <span>We deliver construction solutions.</span>
              </h2>

            </div>

            <div className="section-aside">

              <Link
                className="text-link text-link--light"
                to="/Project_Cost"
              >
                Explore our services <ArrowIcon />
              </Link>
            </div>
          </div>
          <section className="info-section">

            <div className="info-card">
              <div className="info-icon">🏢</div>
              <h3>About Our Company</h3>
              <p>
                We specialise in civil construction, road maintenance,
                stormwater management, drainage systems, water infrastructure,
                and plant hire. Our approach focuses on delivering practical,
                cost-effective, and sustainable solutions while maintaining high
                standards of quality, safety, and professionalism.
              </p>
              <button
                className="zowa-btn"
                onClick={() => navigate("/about")}
              >
                Learn More →
              </button>
            </div>

            <div className="info-card">
              <div className="info-icon">🚚</div>
              <h3>PLANT AND MACHINERY HIRE</h3>
              <p>
                Our plant hire services are designed to provide clients with
                flexible, cost-effective equipment solutions that improve
                productivity, support efficient project execution, and meet
                the demands of different construction environments.
              </p>
              <button
                className="zowa-btn"
                onClick={() => navigate("/Vehicles")}
              >
                Learn More →
              </button>
            </div>

            <div className="info-card">
              <div className="info-icon">👷🏽‍♂️</div>
              <h3>Our Projects</h3>
              <p>
                Explore some of the infrastructure and construction
                projects that demonstrate our commitment to quality workmanship,
                practical engineering solutions, and infrastructure development.
              </p>
              <button
                className="zowa-btn"
                onClick={() => navigate("/projects")}
              >
                Learn More →
              </button>
            </div>

          </section>

        </div>
      </section>

    </>
  );
}
