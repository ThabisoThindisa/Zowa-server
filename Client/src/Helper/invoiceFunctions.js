
export const createBOQItem = () => ({
    //VehicleID	VehicleName	VehicleType	VehicleDescription	VehicleImage	RatePerDay	VehicleQuantity	AvailabilityStatus
    VehicleID: "",
    VehicleType: "Plant Hire",
    VehicleDescription: "",
    unit: 1,
    VehicleQuantity: 1,
    RatePerDay: 0
});

//Store the information of the BOQ created
export const CreateBOQForm = () => ({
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

export const updateBOQItem = (items, index, field, value) => {
    const updatedItems = [...items];

    updatedItems[index] = {
        ...updatedItems[index],
        [field]: value
    };

    return updatedItems;
};

export const removeBOQItem = (items, index) => {
    return items.filter((_, i) => i !== index);
};

export const calculateBOQTotals = (items, vatRate) => {
    const subtotal = items.reduce(
        (total, item) =>
            total + Number(item.VehicleQuantity) * Number(item.RatePerDay) * Number(item.unit),
        0
    );

    const vat = subtotal * (Number(vatRate) / 100);

    return {
        subtotal,
        vat,
        grandTotal: subtotal + vat
    };
};
