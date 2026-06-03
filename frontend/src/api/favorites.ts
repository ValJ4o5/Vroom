import api from "./axios";

export const getFavorites = async () => {
    const res = await api.get("/favorites");
    return res.data;
};

export const addFavorite = async (data: any, token: string) => {
    const res = await api.post("/favorites", data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return res.data;
};

export const deleteFavorite = async (id: string, token: string) => {
    const res = await api.delete(`/favorites/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return res.data;
};