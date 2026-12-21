
import React, { useState } from "react";
import "../css/Invoice.css";

import PageHero from "../components/PageHero.jsx";
import ServiceImage from "../../images/Header images/african-american-manager-examines-company-strategy-with-her-staff.jpg";
import ServiceTable from "./Sections/ServiceTable.jsx"
import { AddEntry } from "../Helper/helperFunctions.js"

// Import BOQ functions
import {
    createBOQItem,
    updateBOQItem,
    removeBOQItem
} from "../Helper/invoiceFunctions.js";


export default function InvoicePage() {

    const [form, setForm] = useState({
        RequestTitle: "",
        RequestDescription: "",
        RequestLocation: "",
        RequestDate: new Date().toISOString().split("T")[0]
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [submitSuccess, setSubmitSuccess] = useState("");


    // Update form fields
    const updateForm = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    //------------------- BOQ ITEMS--------------------
    const [items, setItems] = useState([
        createBOQItem()
    ]);

    //--------------- Update BOQ item--------------------
    const updateItem = (index, field, value) => {
        setItems(current =>
            updateBOQItem(current, index, field, value)
        );
    };

    //---------------Add BOQ item--------------------
    const addItem = () => {
        setItems(current => [
            ...current,
            createBOQItem()
        ]);
    };

    // Remove BOQ item
    const removeItem = (index) => {
        setItems(current =>
            removeBOQItem(current, index)
        );
    };



    const handleSubmitForm = async (e) => {
        e.preventDefault();
        setSubmitError("");
        setSubmitSuccess("");

        if (!items.length || items.some((item) => !item.service_id)) {
            setSubmitError("Add at least one service and select a service for every row.");
            return;
        }

        const requestData = {
            ...form,
            services: items.map(({ service_id }) => ({ service_id }))
        };

        try {
            setIsSubmitting(true);
            const result = await AddEntry(requestData, "servicerequests");
            setSubmitSuccess(result.message || "Service request submitted successfully.");
        } catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Failed to submit service request.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <PageHero
                eyebrow="Request Service Hire"
                title={<>Request Professional Services.</>}
                description="Request professional construction, maintenance and infrastructure services tailored to your project needs. Submit your requirements and let our team assist you with reliable solutions and a competitive quotation."
                image={ServiceImage}
            />


            <div className="boq-container">

                <form onSubmit={handleSubmitForm}>

                    <div className="boq-header">

                        <h1>ZOWA CIVIL & INFRASTRUCTURE</h1>

                        <h2>Bill of Quantities (BOQ)</h2>

                        <p>Professional Services</p>

                    </div>

                    {/* Client Information */}
                    <section className="boq-section">
                        <h3>1. Client Information</h3>

                        <div className="boq-grid">

                            <input
                                type="text"
                                name="RequestTitle"
                                placeholder="Request Title"
                                value={form.RequestTitle}
                                onChange={updateForm}
                                required
                            />

                            <input
                                type="text"
                                name="RequestLocation"
                                placeholder="Request Location"
                                value={form.RequestLocation}
                                onChange={updateForm}
                                required
                            />

                            <label>
                                BOQ Start Date
                                <input
                                    type="date"
                                    name="RequestDate"
                                    value={form.RequestDate}
                                    onChange={updateForm}
                                    required
                                />
                            </label>

                        </div>
                    </section>

                    {/* BOQ Items */}
                    <ServiceTable
                        items={items}
                        updateItem={updateItem}
                        addItem={addItem}
                        removeItem={removeItem}
                    />


                    <section className="boq-section">
                        <h3>3. Additional Notes</h3>

                        <textarea
                            name="RequestDescription"
                            placeholder="Enter more iformation on your project..."
                            value={form.RequestDescription}
                            onChange={updateForm}
                            rows="4"
                            required
                        />
                    </section>

                    {submitError && <p className="error-message" role="alert">{submitError}</p>}
                    {submitSuccess && <p role="status">{submitSuccess}</p>}

                    {/* Submit */}
                    <div className="boq-actions">

                        <button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Submitting..." : "Submit Service Request"}
                        </button>

                    </div>

                </form>

            </div>

        </>
    );
}
