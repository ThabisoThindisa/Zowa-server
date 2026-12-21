// Retrieve the logged-in user
export const getUser = () => {
    return JSON.parse(localStorage.getItem("zowa-user") || "null");
};

// Retrieve the logged-in user's ID
export const getUserId = () => {
    const user = getUser();
    return user?.id;
};