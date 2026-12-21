
import React from "react";

export default function InvoiceForm({ form, updateForm }) {
    return (
        <section className="boq-section">
            <h3>1. Client Information</h3>

            <div className="boq-grid">

                <input
                    name="projectName"
                    placeholder="Project Name"
                    value={form.projectName}
                    onChange={updateForm}
                    required
                />

                <input
                    name="projectLocation"
                    placeholder="Project Location"
                    value={form.projectLocation}
                    onChange={updateForm}
                    required
                />

                <label>
                    BOQ Start Date
                    <input
                        type="date"
                        name="boqDate"
                        value={form.boqDate}
                        onChange={updateForm}
                        required
                    />
                </label>

                <label>
                    BOQ End Date
                    <input
                        type="date"
                        name="boqEndDate"
                        value={form.boqEndDate}
                        onChange={updateForm}
                        required
                    />
                </label>
            </div>
        </section>
    );
}
