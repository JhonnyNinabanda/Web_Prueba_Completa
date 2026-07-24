import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ClientesPage from "../pages/ClientesPage";
import ProductosPage from "../pages/ProductosPage";
import OrdenesPage from "../pages/OrdenesPage";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/clientes" element={<ClientesPage />} />
            <Route path="/productos" element={<ProductosPage />} />
            <Route path="/ordenes" element={<OrdenesPage />} />
        </Routes>
    );
}