//My api port
const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

//---------Take the api ------------
export const GetAllEntry = async (urlName) => {
   try {
    const path = urlName.startsWith("/") ? urlName : "/" + urlName;

    const response = await fetch(API_URL + path);

    if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Failed to get entry.');
    }
    const data = await response.json();
    return data.data ?? data;
  } catch (error) {
    throw error;
  }
};

//-----------------Add entry to the database ----------------
export const addEntryRequest = async (myEntry,urlName) => {
    const isFormData = myEntry instanceof FormData;
    const response = await fetch(API_URL + urlName, {
        method: 'POST',
        headers: isFormData ? undefined : {
            'Content-Type': 'application/json'
        },
        body: isFormData ? myEntry : JSON.stringify(myEntry)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.message || 'Unable to add request.');
    }
    return data;
};

//---handle the time and date format
export const formatDateTime = (dateValue) => {
    if (!dateValue) return "";

    const date = new Date(dateValue);

    if (isNaN(date.getTime())) {
        return "Invalid date";
    }

    return date.toLocaleString("en-ZA", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Johannesburg"
    });
};

//---------------------test-----------------------
export const getEntryById = async (EntryID,urlName) => {

    if (!EntryID) {
        throw new Error("User ID not found");
    }

    const token = window.localStorage.getItem("zowa-token");
    if (!token) {
        throw new Error("Please sign in to view your profile.");
    }

    const response = await fetch(API_URL + "/" + urlName + "/" + encodeURIComponent(EntryID),
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(result.message || "Unable to load your profile.");
    }

    return result.data;
};

export const AddEntry = async (DataObject, urlName) => {
    const token = window.localStorage.getItem("zowa-token");
    if (!token) {
        throw new Error("Please sign in before submitting a service request.");
    }

    const path = urlName.startsWith("/") ? urlName : `/${urlName}`;
    const response = await fetch(`${API_URL}${path}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(DataObject)
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || "Failed to save entry.");
    }

    return data;
};


export const getUserBOQ = (
    userId,
    setServiceRequests,
    setBOQLoading,
    setBOQError
) => {
    if (!userId) {
        setBOQLoading(false);
        return;
    }
    setBOQLoading(true);
    setBOQError("");

    let isCurrent = true;
    const fetchUserBOQ = async () => {
        try {
            const userBOQs = await getEntryById(userId, "boq");

            if (!Array.isArray(userBOQs)) {
                throw new Error("Service requests response was not a list.");
            }

            if (isCurrent) setServiceRequests(userBOQs);
        } catch (error) {
            if (isCurrent) {
                setBOQError(
                    error instanceof Error
                        ? error.message
                        : "Unable to load your service requests."
                );
            }
        } finally {
            if (isCurrent) setBOQLoading(false);
        }
    };

    fetchUserBOQ();
    return () => {
        isCurrent = false;
    };
};


//-----------Get the user infor who is logged in---------------
export const getUserInfo = (
    userId,
    setProfileUser,
    setLoading,
    setError
) => {
    if (!userId) {
        setLoading(false);
        return undefined;
    }

    let isCurrent = true;
    const fetchUser = async () => {
        setLoading(true);
        setError("");

        try {
            const data = await getEntryById(userId, "users");
            if (isCurrent) setProfileUser(data);
        } catch (error) {
            if (isCurrent) {
                setError(error instanceof Error ? error.message : "Unable to load your profile.");
            }
        } finally {
            if (isCurrent) setLoading(false);
        }
    };

    fetchUser();

    return () => {
        isCurrent = false;
    };
};

export const deleteRequest = async (requestId) => {
    if (!Number.isInteger(Number(requestId)) || Number(requestId) <= 0) {
        throw new Error("Invalid service request ID.");
    }

    const token = window.localStorage.getItem("zowa-token");
    if (!token) {
        throw new Error("Please sign in before deleting a service request.");
    }

    const response = await fetch(
        `${API_URL}/servicerequests/${encodeURIComponent(requestId)}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Unable to delete this service request.");
    }

    return data;
};
