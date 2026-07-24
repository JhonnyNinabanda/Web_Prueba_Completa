import { useEffect, useState } from "react";

import {
    Button,
    Container,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";

import type { Producto } from "../models/Producto";

import {
    getProductos,
    createProducto,
    updateProducto,
    deleteProducto,
} from "../api/productoApi";

export default function ProductosPage() {

    const [productos, setProductos] =
        useState<Producto[]>([]);

    const [nombre, setNombre] =
        useState("");

    const [precio, setPrecio] =
        useState("");

    const [productoEditando, setProductoEditando] =
        useState<Producto | null>(null);

    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = async () => {
        const data = await getProductos();
        setProductos(data);
    };

    const guardarProducto = async () => {

        const producto = {
            nombre,
            precio: Number(precio),
        };

        if (productoEditando) {

            await updateProducto(
                productoEditando.id!,
                producto
            );

        } else {

            await createProducto(producto);

        }

        setNombre("");
        setPrecio("");
        setProductoEditando(null);

        cargarProductos();
    };

    const editarProducto = (
        producto: Producto
    ) => {

        setProductoEditando(producto);

        setNombre(producto.nombre ?? "");

        setPrecio(
            producto.precio?.toString() ?? ""
        );
    };

    const eliminarProducto = async (
        id: number
    ) => {

        await deleteProducto(id);

        cargarProductos();
    };

    const cancelarEdicion = () => {

        setProductoEditando(null);

        setNombre("");
        setPrecio("");
    };

    return (
        <Container sx={{ mt: 3 }}>

            <Typography
                variant="h4"
                gutterBottom
            >
                Productos
            </Typography>

            <Paper sx={{ p: 2, mb: 2 }}>

                <TextField
                    label="Nombre"
                    value={nombre}
                    onChange={(e) =>
                        setNombre(
                            e.target.value
                        )
                    }
                    sx={{ mr: 2 }}
                />

                <TextField
                    label="Precio"
                    type="number"
                    value={precio}
                    onChange={(e) =>
                        setPrecio(
                            e.target.value
                        )
                    }
                    sx={{ mr: 2 }}
                />

                <Button
                    variant="contained"
                    onClick={guardarProducto}
                >
                    {productoEditando
                        ? "Actualizar"
                        : "Guardar"}
                </Button>

                <Button
                    sx={{ ml: 1 }}
                    onClick={cancelarEdicion}
                >
                    Cancelar
                </Button>

            </Paper>

            <Paper>

                <Table>

                    <TableHead>

                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Nombre</TableCell>
                            <TableCell>Precio</TableCell>
                            <TableCell>Acciones</TableCell>
                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {productos.map((producto) => (

                            <TableRow
                                key={producto.id}
                            >

                                <TableCell>
                                    {producto.id}
                                </TableCell>

                                <TableCell>
                                    {producto.nombre}
                                </TableCell>

                                <TableCell>
                                    {producto.precio}
                                </TableCell>

                                <TableCell>

                                    <Button
                                        color="warning"
                                        variant="contained"
                                        sx={{ mr: 1 }}
                                        onClick={() =>
                                            editarProducto(
                                                producto
                                            )
                                        }
                                    >
                                        Editar
                                    </Button>

                                    <Button
                                        color="error"
                                        variant="contained"
                                        onClick={() =>
                                            eliminarProducto(
                                                producto.id!
                                            )
                                        }
                                    >
                                        Eliminar
                                    </Button>

                                </TableCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </Table>

            </Paper>

        </Container>
    );
}