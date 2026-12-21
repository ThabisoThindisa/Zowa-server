import React, { useEffect, useState } from "react";
import { GetAllEntry } from "../../Helper/helperFunctions";
import "../../css/Invoice.css"


export default function ServiceTable({ items, updateItem, addItem, removeItem }) {

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedService, setSelectedService] = useState("");

    useEffect(() => {
        let isCurrent = true;
        const fetchServices = async () => {
            try {
                const data = await GetAllEntry("services");

                if (!Array.isArray(data)) {
                    throw new Error("Services response was not a list.");
                }

                if (isCurrent) {
                    setServices(data);
                }
            } catch (error) {
                console.error("Failed to retrieve services:", error);
                if (isCurrent) {
                    setError(error instanceof Error ? error.message : "Failed to retrieve services.");
                }
            } finally {
                if (isCurrent) {
                    setLoading(false);
                }
            }
        };

        fetchServices();

        return () => {
            isCurrent = false;
        };
    }, []);

    if (loading) {
        return <p role="status">Loading services...</p>;
    }

    return (
        <section className="boq-section">
            <h3>2. Service Items</h3>

            {error && <p className="error-message">{error}</p>}

            <div className="boq-table-wrapper">
                <table className="boq-table">
                    <thead>
                        <tr>
                            <th>Service Name</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {items.map((item, index) => {

                            return (
                                <tr key={index}>

                                    {/* Select Service */}
                                    <td>
                                        <select
                                            value={item.service_id || ""}
                                            onChange={(e) => {

                                                const service = services.find(
                                                    (entry) =>
                                                        String(entry.service_id) === e.target.value
                                                );

                                                updateItem(index, "service_id", e.target.value);
                                                updateItem(index, "service_name", service?.service_name || "");

                                                updateItem(index, "service_description", service?.service_description || "");
                                                updateItem(index, "service_category", service?.service_category || "");
                                            }}
                                            required
                                            disabled={loading || services.length === 0}
                                        >
                                            <option value="">
                                                {loading
                                                    ? "Loading services..."
                                                    : services.length
                                                        ? "Select Service"
                                                        : "No services available"}
                                            </option>

                                            {services.map((service) => (
                                                <option
                                                    key={service.service_id}
                                                    value={service.service_id}
                                                >
                                                    {service.service_name}
                                                </option>
                                            ))}
                                        </select>
                                    </td>

                                    {/* Description */}
                                    <td>
                                        <input
                                            value={item.service_description || ""}
                                            placeholder="Service Description"
                                            onChange={(e) =>
                                                updateItem(index, "service_description", e.target.value)
                                            }
                                            required
                                        />
                                    </td>

                                    {/* Category */}
                                    <td>
                                        <input
                                            value={item.service_category || ""}
                                            placeholder="Service Category"
                                            onChange={(e) =>
                                                updateItem(index, "service_category", e.target.value)
                                            }
                                            required
                                        />
                                    </td>

                                    {/* Remove */}
                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => removeItem(index)}
                                        >
                                            Remove
                                        </button>
                                    </td>

                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <button
                type="button"
                className="add-item-btn"
                onClick={addItem}
            >
                + Add Service
            </button>

        </section>
    );
}
