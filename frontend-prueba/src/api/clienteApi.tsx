import api from "./axiosConfig";
import type {Cliente} from "../models/Cliente";

export const getClientes = async (): Promise<Cliente[]> => {
    const response = await api.get("/clientes");
    return response.data;
};

export const createCliente = async (
    cliente: Cliente
) => {

    const response = await api.post(
        "/clientes",
        cliente
    );

    return response.data;
};


export const deleteCliente = async (
    id: number
) => {
    await api.delete(`/clientes/${id}`);
};

export const updateCliente = async (
    id: number,
    cliente: Cliente
) => {

    const response = await api.put(
        `/clientes/${id}`,
        cliente
    );

    return response.data;
};