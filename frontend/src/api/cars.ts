import api from "./axios";

export const getCars = async () => {
    const res = await api.get("/cars");
    return res.data;
};