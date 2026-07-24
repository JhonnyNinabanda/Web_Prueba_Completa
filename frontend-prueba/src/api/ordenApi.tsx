import api from "./axiosConfig";
import type {OrdenCompra} from "../models/OrdenCompra";

export const getOrdenes = async (): Promise<OrdenCompra[]> => {
    const response = await api.get("/ordenes");
    return response.data;
};

export const createOrden = async (
    orden: OrdenCompra
) => {

    const response = await api.post(
        "/ordenes",
        orden
    );

    return response.data;
};

export const updateOrden = async (
    id: number,
    orden: OrdenCompra
) => {

    const response = await api.put(
        `/ordenes/${id}`,
        orden
    );

    return response.data;
};

export const deleteOrden = async (
    id: number
) => {
    await api.delete(`/ordenes/${id}`);
};