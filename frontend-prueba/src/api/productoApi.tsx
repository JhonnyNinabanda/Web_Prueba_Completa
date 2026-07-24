import api from "./axiosConfig";
import type {Producto} from "../models/Producto";

export const getProductos = async (): Promise<Producto[]> => {
    const response = await api.get("/productos");
    return response.data;
};

export const createProducto = async (
    producto: Producto
) => {
    const response = await api.post(
        "/productos",
        producto
    );

    return response.data;
};

export const updateProducto = async (
    id: number,
    producto: Producto
) => {

    const response = await api.put(
        `/productos/${id}`,
        producto
    );

    return response.data;
};

export const deleteProducto = async (
    id: number
) => {
    await api.delete(`/productos/${id}`);
};