import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Cadastro from "../pages/Cadastro";

import Dashboard from "../pages/dashboard/Dashboard"
import MinhaLoja from "../pages/dashboard/MinhaLoja"
import Configuracao from "../pages/dashboard/Configuracao"
import Configuracoes from "../pages/dashboard/Configuracoes"
import Produtos from "../pages/dashboard/Produtos";
import NovoProduto from "../pages/dashboard/NovoProduto";

export default function AppRoutes() {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                {/* <Route path="/register" element={<Register />}></Route>  */}

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/dashboard/minha-loja" element={<MinhaLoja />} />

                <Route path="/dashboard/configuracao" element={<Configuracao/>} />

                <Route path="/dashboard/configuracoes"     element={<Configuracoes />} />

                <Route path="/dashboard/produtos" element={<Produtos />} />

                <Route path="/dashboard/produtos/novo" element={<NovoProduto />} />

                <Route path="/cadastro" element={<Cadastro />} />
            </Routes>
        </BrowserRouter>
    )
}