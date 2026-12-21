
import React, { useState } from "react";
import "../css/Invoice.css";

import PageHero from "../components/PageHero.jsx";
import BOQImage from "../../images/Header images/asian-woman-working-through-paperwork.jpg";

// Import BOQ sections
import InvoiceForm from "./Sections/invoices/InvoiceForm.jsx";
import BOQItemsTable from "./Sections/invoices/BOQItemsTable.jsx";
import BOQSummary from "./Sections/invoices/BOQSummary.jsx";
import InvoiceNotes from "./Sections/invoices/InvoiceNotes.jsx";
import { AddEntry } from "../Helper/helperFunctions.js";

// Import BOQ functions
import {
    createBOQItem,
    updateBOQItem,
    removeBOQItem,
    calculateBOQTotals
} from "../Helper/invoiceFunctions.js";


export default function PlantBOQ() {

    const [form, setForm] = useState({
        companyName: "",
        contactNumber: "",
        email: "",
        projectName: "",
        projectLocation: "",
        boqDate: new Date().toISOString().split("T")[0],
        boqEndDate: "",
        vatRate: 15,
        notes: ""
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

    const { subtotal, vat, grandTotal } =
        calculateBOQTotals(items, form.vatRate);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError("");
        setSubmitSuccess("");

        if (
            !items.length ||
            items.some((item) =>
                !item.VehicleID ||
                !Number.isInteger(Number(item.VehicleQuantity)) ||
                Number(item.VehicleQuantity) <= 0 ||
                !Number.isInteger(Number(item.unit)) ||
                Number(item.unit) <= 0 ||
                !Number.isFinite(Number(item.RatePerDay)) ||
                Number(item.RatePerDay) < 0
            )
        ) {
            setSubmitError("Select a vehicle and enter a valid quantity, hire duration, and daily rate for every row.");
            return;
        }

        const requestData = {
            projectName: form.projectName.trim(),
            projectLocation: form.projectLocation.trim(),
            requiredStartDate: form.boqDate,
            requiredEndDate: form.boqEndDate,
            notes: form.notes.trim(),
            items: items.map((item) => ({
                VehicleID: Number(item.VehicleID),
                VehicleDescription: item.VehicleDescription,
                Quantity: Number(item.VehicleQuantity),
                RatePerDay: Number(item.RatePerDay),
                RentalDays: Number(item.unit)
            }))
        };

        try {
            setIsSubmitting(true);
            const result = await AddEntry(requestData, "heavyvehiclerequests");
            setSubmitSuccess(result.message || "Plant hire request submitted successfully.");
        } catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Failed to submit plant hire request.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>

            <PageHero
                eyebrow="Request Plant Hire & Service Hire"
                title={<>Plant & Machinery Hire Management.</>}
                description="Access reliable construction machinery, heavy equipment and professional services to support your construction, maintenance and infrastructure projects."
                image={BOQImage}
            />


            <div className="boq-container">

                <form onSubmit={handleSubmit}>

                    <div className="boq-header">

                        <h1>ZOWA CIVIL & INFRASTRUCTURE</h1>

                        <h2>Bill of Quantities (BOQ)</h2>

                        <p>Plant Hire & Service Hire</p>

                    </div>


                    {/* Client Information */}
                    <InvoiceForm
                        form={form}
                        updateForm={updateForm}
                    />


                    {/* BOQ Items */}
                    <BOQItemsTable
                        items={items}
                        updateItem={updateItem}
                        addItem={addItem}
                        removeItem={removeItem}
                    />


                    {/* BOQ Summary */}
                    <BOQSummary
                        form={form}
                        updateForm={updateForm}
                        subtotal={subtotal}
                        vat={vat}
                        grandTotal={grandTotal}
                    />


                    {/* Notes */}
                    <InvoiceNotes
                        form={form}
                        updateForm={updateForm}
                    />

                    {submitError && <p className="error-message" role="alert">{submitError}</p>}
                    {submitSuccess && <p className="success-message" role="status">{submitSuccess}</p>}

                    {/* Submit */}
                    <div className="boq-actions">

                        <button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Submitting..." : "Submit Plant Hire Request"}
                        </button>

                    </div>

                </form>

            </div>

        </>
    );
}
