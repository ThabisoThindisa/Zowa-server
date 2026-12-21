
import React from "react";

export default function InvoiceNotes({ form, updateForm }) {
    return (
        <section className="boq-section">
            <h3>4. Additional Notes</h3>

            <textarea
                name="notes"
                placeholder="Enter additional requirements, hire conditions or project notes..."
                value={form.notes}
                onChange={updateForm}
                rows="4"
            />
        </section>
    );
}
