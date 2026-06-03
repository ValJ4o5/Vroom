import api from "./axios";

export const getListings = async () => {
    const res = await api.get("/listings");
    return res.data;
};

export const getListingById = async (id: string) => {
    const res = await api.get(`/listings/${id}`);
    return res.data;
};

export const createListing = async (data: any, token: string) => {
    const res = await api.post("/listings", data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return res.data;
};