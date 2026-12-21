
import React, { useEffect, useState } from "react";
import { GetAllEntry } from "../../../Helper/helperFunctions.js";

export default function BOQItemsTable({
    items,
    updateItem,
    addItem,
    removeItem
}) {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                setLoading(true);
                setError("");

                const vehicleData = await GetAllEntry("vehicles");
                if (!Array.isArray(vehicleData)) {
                    throw new Error("Vehicles response was not a list.");
                }

                setVehicles(vehicleData);
            } catch (error) {
                console.error("Error fetching vehicles:", error);
                setError(error.message || "Failed to retrieve vehicles.");
            } finally {
                setLoading(false);
            }
        };

        fetchVehicles();
    }, []);

    return (
        <section className="boq-section">
            <h3>2. BOQ Items</h3>
            {error && <p className="error-message">{error}</p>}

            <div className="boq-table-wrapper">
                <table className="boq-table">
                    <thead>
                        <tr>
                            <th>Vehicle Type</th>
                            <th>Description</th>
                            <th>Unit (Days) </th>
                            <th>Quantity</th>
                            <th>Rate (R)</th>
                            <th>Amount (R)</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {items.map((item, index) => {
                            const amount =
                                Number(item.VehicleQuantity) *
                                Number(item.RatePerDay) * Number(item.unit);

                            return (
                                <tr key={index}>
                                    <td>
                                        <select
                                            value={item.VehicleID || ""}
                                            onChange={(e) => {
                                                const vehicle = vehicles.find(
                                                    (entry) =>
                                                        String(entry.VehicleID) === e.target.value
                                                );

                                                updateItem(index, "VehicleID", e.target.value);
                                                updateItem(index, "VehicleType", vehicle?.VehicleType || "");
                                                updateItem(index, "VehicleDescription", vehicle?.VehicleDescription || "");
                                                updateItem(index, "unit", vehicle?.unit ?? 1);
                                                updateItem(index, "VehicleQuantity", vehicle?.VehicleQuantity ?? 1);
                                                updateItem(index, "RatePerDay", vehicle?.RatePerDay ?? 0);
                                            }}
                                            required
                                        >
                                            <option value="">
                                                {loading
                                                    ? "Loading vehicles..."
                                                    : vehicles.length
                                                        ? "Select Vehicle Request"
                                                        : "No vehicles available"}
                                            </option>

                                            {vehicles.map((vehicle) => (
                                                <option
                                                    key={vehicle.VehicleID}
                                                    value={vehicle.VehicleID}
                                                >
                                                    {vehicle.VehicleType}
                                                </option>
                                            ))}
                                        </select>
                                    </td>

                                    <td>
                                        <input
                                            value={item.VehicleDescription}
                                            placeholder="Description"
                                            onChange={(e) =>
                                                updateItem(index, "VehicleDescription", e.target.value)
                                            }
                                            required
                                        />
                                    </td>

                                    <td>
                                        <input
                                            type="number"
                                            min="0"
                                            step="1"
                                            value={item.unit}
                                            onChange={(e) =>
                                                updateItem(index, "unit", e.target.value)
                                            }
                                            required
                                        />
                                    </td>

                                    <td>
                                        <input
                                            type="number"
                                            min="0"
                                            step="1"
                                            value={item.VehicleQuantity}
                                            onChange={(e) =>
                                                updateItem(index, "VehicleQuantity", e.target.value)
                                            }
                                            required
                                        />
                                    </td>

                                    <td>
                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={item.RatePerDay}
                                            onChange={(e) =>
                                                updateItem(index, "RatePerDay", e.target.value)
                                            }
                                            required
                                        />
                                    </td>

                                    <td>R {amount.toFixed(2)}</td>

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
                + Add BOQ Item
            </button>
        </section>
    );
}
