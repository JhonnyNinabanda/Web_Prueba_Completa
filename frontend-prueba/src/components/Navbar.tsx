import {
    AppBar,
    Toolbar,
    Typography,
    Button,
} from "@mui/material";

import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <AppBar position="static">
            <Toolbar>
                <Typography
                    variant="h6"
                    sx={{ flexGrow: 1 }}
                >
                    Sistema Compras
                </Typography>

                <Button
                    component={Link}
                    to="/"
                    color="inherit"
                >
                    Inicio
                </Button>

                <Button
                    component={Link}
                    to="/clientes"
                    color="inherit"
                >
                    Clientes
                </Button>

                <Button
                    component={Link}
                    to="/productos"
                    color="inherit"
                >
                    Productos
                </Button>

                <Button
                    component={Link}
                    to="/ordenes"
                    color="inherit"
                >
                    Órdenes
                </Button>
            </Toolbar>
        </AppBar>
    );
}