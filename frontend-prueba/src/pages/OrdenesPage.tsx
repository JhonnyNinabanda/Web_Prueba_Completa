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

import type { OrdenCompra } from "../models/OrdenCompra";

import {
    getOrdenes,
    createOrden,
    updateOrden,
    deleteOrden,
} from "../api/ordenApi";

export default function OrdenesPage() {

    const [ordenes, setOrdenes] =
        useState<OrdenCompra[]>([]);

    const [clienteId, setClienteId] =
        useState("");

    const [productoId, setProductoId] =
        useState("");

    const [precio, setPrecio] =
        useState("");

    const [ordenEditando, setOrdenEditando] =
        useState<OrdenCompra | null>(null);

    useEffect(() => {
        cargarOrdenes();
    }, []);

    const cargarOrdenes = async () => {

        const data = await getOrdenes();

        setOrdenes(data);
    };

    const guardarOrden = async () => {

        const orden = {
            clienteId: Number(clienteId),
            productoId: Number(productoId),
            precio: Number(precio),
        };

        if (ordenEditando) {

            await updateOrden(
                ordenEditando.id!,
                orden
            );

        } else {

            await createOrden(orden);

        }

        setClienteId("");
        setProductoId("");
        setPrecio("");

        setOrdenEditando(null);

        cargarOrdenes();
    };

    const editarOrden = (
        orden: OrdenCompra
    ) => {

        setOrdenEditando(orden);

        setClienteId(
            orden.clienteId.toString()
        );

        setProductoId(
            orden.productoId.toString()
        );

        setPrecio(
            orden.precio.toString()
        );
    };

    const eliminarOrden = async (
        id: number
    ) => {

        await deleteOrden(id);

        cargarOrdenes();
    };

    const cancelarEdicion = () => {

        setOrdenEditando(null);

        setClienteId("");
        setProductoId("");
        setPrecio("");
    };

    return (
        <Container sx={{ mt: 3 }}>

            <Typography
                variant="h4"
                gutterBottom
            >
                Órdenes
            </Typography>

            <Paper sx={{ p: 2, mb: 2 }}>

                <TextField
                    label="Cliente ID"
                    value={clienteId}
                    onChange={(e) =>
                        setClienteId(
                            e.target.value
                        )
                    }
                    sx={{ mr: 2 }}
                />

                <TextField
                    label="Producto ID"
                    value={productoId}
                    onChange={(e) =>
                        setProductoId(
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
                    onClick={guardarOrden}
                >
                    {ordenEditando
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
                            <TableCell>Cliente</TableCell>
                            <TableCell>Producto</TableCell>
                            <TableCell>Precio</TableCell>
                            <TableCell>Acciones</TableCell>
                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {ordenes.map((orden) => (

                            <TableRow
                                key={orden.id}
                            >

                                <TableCell>
                                    {orden.id}
                                </TableCell>

                                <TableCell>
                                    {orden.clienteId}
                                </TableCell>

                                <TableCell>
                                    {orden.productoId}
                                </TableCell>

                                <TableCell>
                                    ${orden.precio}
                                </TableCell>

                                <TableCell>

                                    <Button
                                        color="warning"
                                        variant="contained"
                                        sx={{ mr: 1 }}
                                        onClick={() =>
                                            editarOrden(
                                                orden
                                            )
                                        }
                                    >
                                        Editar
                                    </Button>

                                    <Button
                                        color="error"
                                        variant="contained"
                                        onClick={() =>
                                            eliminarOrden(
                                                orden.id!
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