import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Processos from "./pages/Processos";
import Andamentos from "./pages/Andamentos";
import EditarProcesso from "./pages/EditarProcesso";
import EditarAndamento from "./pages/EditarAndamento";
import Clientes from "./pages/Clientes";
import EditarCliente from "./pages/EditarCliente";
import Advogados from "./pages/Advogados";
import EditarAdvogado from "./pages/EditarAdvogado";

import Navbar from "./componentes/Navbar";
import ToastContainer from "./componentes/ToastContainer";
import ConfirmDialog from "./componentes/ConfirmDialog";

import "./index.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function toggleSidebar() {
    setSidebarOpen((o) => !o);
  }

  return (
    <BrowserRouter>
      <div className="app-layout">
        <div className="mobile-topbar">
          <button className="hamburger" onClick={toggleSidebar} aria-label="Menu">
            <span />
            <span />
            <span />
          </button>
          <span className="mobile-topbar-brand">⚖ ADV Pro</span>
        </div>

        <Navbar open={sidebarOpen} onToggle={toggleSidebar} />

        {sidebarOpen && (
          <div className="sidebar-overlay" onClick={toggleSidebar} />
        )}

        <main className="app-content">
          <ToastContainer />
          <ConfirmDialog />

          <Routes>
            <Route path="/" element={<Processos />} />
            <Route path="/andamentos" element={<Andamentos />} />
            <Route path="/processos/editar/:id" element={<EditarProcesso />} />
            <Route path="/andamentos/editar/:id" element={<EditarAndamento />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/clientes/editar/:id" element={<EditarCliente />} />
            <Route path="/advogados" element={<Advogados />} />
            <Route path="/advogados/editar/:id" element={<EditarAdvogado />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
