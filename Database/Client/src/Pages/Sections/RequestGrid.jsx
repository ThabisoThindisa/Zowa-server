import { getUserId } from "../../utils/auth.js";
import { getUserBOQ, deleteRequest } from "../../Helper/helperFunctions.js";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../css/profileGrid.css";

export default function RequestGrid() {

    //Used to retrive user information
    const userId = getUserId();

    //Retrive the  service Request
    const [serviceRequests, setServiceRequests] = useState([]);
    const [BOQloading, setBOQLoading] = useState(Boolean(userId));
    const [BOQerror, setBOQError] = useState("");
    const [deleteError, setDeleteError] = useState("");
    const [deletingRequestId, setDeletingRequestId] = useState(null);

    //Get the requested user BOQ
    useEffect(() => {
        return getUserBOQ(
            userId,
            setServiceRequests,
            setBOQLoading,
            setBOQError
        );
    }, [userId]);

    //------------Hadle deleting individual request
    const handleDelete = async (requestId) => {
        setDeleteError("");
        setDeletingRequestId(requestId);
        try {
            await deleteRequest(requestId);
            setServiceRequests((requests) =>
                requests.filter((request) => String(request.RequestID) !== String(requestId))
            );
        } catch (error) {
            setDeleteError(error instanceof Error ? error.message : "Unable to delete this request.");
        } finally {
            setDeletingRequestId(null);
        }
    };

    return (
        <section className="project-cost-section my-boq-section" aria-labelledby="my-boq-title">
            <div className="project-cost-header">
                <span className="section-eyebrow">Your Service Request History</span>
                <h2 id="my-boq-title">Service Requests</h2>
                <p>View the details and current status of requests submitted to Zowa.</p>
            </div>
            {deleteError && <div className="my-boq-state my-boq-state--error" role="alert">{deleteError}</div>}

            {BOQloading ? (
                <div className="my-boq-state" role="status">Loading your service requests...</div>
            ) : BOQerror ? (
                <div className="my-boq-state my-boq-state--error" role="alert">{BOQerror}</div>
            ) : !userId ? (
                <div className="my-boq-state">
                    <p>Sign in to view your service requests.</p>
                    <Link className="my-boq-action" to="/login">Sign in</Link>
                </div>
            ) : serviceRequests.length === 0 ? (
                <div className="my-boq-state">
                    <p>You haven't submitted any service requests yet.</p>
                    <Link className="my-boq-action" to="/Service_Invoice">Create a request</Link>
                </div>
            ) : (
                <div className="project-cost-grid">
                    {serviceRequests.map((request) => (
                        <article className="project-cost-card my-boq-card" key={request.RequestID}>
                            <div className="my-boq-card-heading">
                                <div>
                                    <span className="my-boq-card-eyebrow">Request #{request.RequestID}</span>
                                    <h3>Service Type: {request.RequestTitle || "Service request"}</h3>
                                </div>
                                <span className="my-boq-status">{request.RequestStatus || "Pending"}</span>
                            </div>
                            <dl className="my-boq-details">
                                <div>
                                    <dt>Service</dt>
                                    <dd>{request.service_name || `Service ${request.service_id}`}</dd>
                                </div>
                                <div>
                                    <dt>Location</dt>
                                    <dd>{request.RequestLocation || "Not specified"}</dd>
                                </div>
                                {request.service_category && (
                                    <div>
                                        <dt>Category</dt>
                                        <dd>{request.service_category}</dd>
                                    </div>
                                )}
                            </dl>
                            {(request.RequestDescription || request.service_description) && (
                                <p className="my-boq-description">
                                    {request.RequestDescription || request.service_description}
                                </p>
                            )}

                            <button
                                className="delete-request-button"
                                type="button"
                                onClick={() => handleDelete(request.RequestID)}
                                disabled={deletingRequestId === request.RequestID}
                            >
                                {deletingRequestId === request.RequestID ? "Deleting..." : "Delete request"}
                            </button>
                        </article>
                    ))}
                </div>
            )}
        </section>
    )
};