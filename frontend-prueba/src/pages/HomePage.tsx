import {
    Card,
    CardContent,
    Container,
    Grid,
    Typography,
} from "@mui/material";

import { useEffect, useState } from "react";

import { getClientes } from "../api/clienteApi";
import { getProductos } from "../api/productoApi";
import { getOrdenes } from "../api/ordenApi";

export default function HomePage() {

    const [totalClientes, setTotalClientes] = useState(0);
    const [totalProductos, setTotalProductos] = useState(0);
    const [totalOrdenes, setTotalOrdenes] = useState(0);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const clientes = await getClientes();
            const productos = await getProductos();
            const ordenes = await getOrdenes();

            setTotalClientes(clientes.length);
            setTotalProductos(productos.length);
            setTotalOrdenes(ordenes.length);

        } catch (error) {
            console.error("Error cargando dashboard:", error);
        }
    };

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                Sistema de Compras
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6">
                                Clientes
                            </Typography>

                            <Typography variant="h3">
                                {totalClientes}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6">
                                Productos
                            </Typography>

                            <Typography variant="h3">
                                {totalProductos}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6">
                                Órdenes
                            </Typography>

                            <Typography variant="h3">
                                {totalOrdenes}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );
}