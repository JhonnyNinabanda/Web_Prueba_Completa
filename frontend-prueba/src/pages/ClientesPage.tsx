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

import type { Cliente } from "../models/Cliente";

import {
    getClientes,
    createCliente,
    deleteCliente,
    updateCliente
} from "../api/clienteApi";

export default function ClientesPage() {

    const [clientes, setClientes] = useState<Cliente[]>([]);

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [direccion, setDireccion] = useState("");

    useEffect(() => {
        cargarClientes();
    }, []);

    const cargarClientes = async () => {
        const data = await getClientes();
        setClientes(data);
    };

    const [clienteEditando, setClienteEditando] =
        useState<Cliente | null>(null);

    const guardarCliente = async () => {

        const cliente = {
            nombre,
            apellido,
            direccion,
        };

        if (clienteEditando) {
            await updateCliente(
                clienteEditando.id!,
                cliente
            );
        } else {
            await createCliente(cliente);
        }
        setNombre("");
        setApellido("");
        setDireccion("");
        setClienteEditando(null);
        cargarClientes();
    };

    const editarCliente = (cliente: Cliente) => {
        setClienteEditando(cliente);
        setNombre(cliente.nombre);
        setApellido(cliente.apellido);
        setDireccion(cliente.direccion);
    };

    const eliminarCliente = async (id: number) => {
        await deleteCliente(id);
        cargarClientes();
    };

    return (
        <Container sx={{ mt: 3 }}>

            <Typography variant="h4" gutterBottom>
                Clientes
            </Typography>

            <Paper sx={{ p: 2, mb: 2 }}>

                <TextField
                    label="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    sx={{ mr: 2 }}
                />

                <TextField
                    label="Apellido"
                    value={apellido}
                    onChange={(e) => setApellido(e.target.value)}
                    sx={{ mr: 2 }}
                />

                <TextField
                    label="Dirección"
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    sx={{ mr: 2 }}
                />

                <Button
                    variant="contained"
                    onClick={guardarCliente}
                >
                    {clienteEditando ? "Actualizar" : "Guardar"}
                </Button>

            </Paper>

            <Paper>

                <Table>

                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Nombre</TableCell>
                            <TableCell>Apellido</TableCell>
                            <TableCell>Dirección</TableCell>
                            <TableCell>Acciones</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>

                        {clientes.map((cliente) => (

                            <TableRow key={cliente.id}>

                                <TableCell>{cliente.id}</TableCell>

                                <TableCell>{cliente.nombre}</TableCell>

                                <TableCell>{cliente.apellido}</TableCell>

                                <TableCell>{cliente.direccion}</TableCell>

                                <TableCell>

                                    <Button
                                        color="warning"
                                        variant="contained"
                                        sx={{ mr: 1 }}
                                        onClick={() =>
                                            editarCliente(cliente)
                                        }
                                    >
                                        Editar
                                    </Button>

                                    <Button
                                        color="error"
                                        variant="contained"
                                        onClick={() =>
                                            eliminarCliente(cliente.id!)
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