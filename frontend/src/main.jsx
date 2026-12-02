import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router";
import './index.css'
import App from './App.jsx'
import Login from './pages/global/login.jsx';
import Home from './pages/ventaExterna/home.jsx';
import ReloadPrompt from './components/ReloadPrompt.jsx';
import AvisoAmbienteDemo from './components/global/AvisoAmbienteDemo.jsx';
import Proceso from './pages/ventaExterna/Proceso.jsx';
import { ConnectionProvider } from './context/ConnectionContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { TourProvider } from '@reactour/tour'
import { TourContextProvider } from './context/TourContext.jsx';
import InfoProducto from './pages/external/InfoProducto.jsx';
import ReporteEstados from './pages/ventaExterna/ReporteEstados.jsx';
import CargaMasiva from './pages/ventaExterna/CargaMasiva.jsx';
import RecibosCaja from './pages/ventaExterna/RecibosCaja.jsx';
import PedidosNube from './pages/ventaExterna/PedidosNube.jsx';
const root = document.getElementById('root');
// Steps vacíos - se manejan desde el TourContext
const initialSteps = [];
createRoot(root).render(
  <ConnectionProvider>
      <TourProvider steps={initialSteps}>
        <TourContextProvider>
            <AuthProvider>
                <BrowserRouter>
                    <Routes>
                      <Route path="/" element={<Login />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/home" element={<Home />} />
                      <Route path="/proceso/:tipoProceso/:idProceso?" element={<Proceso />} />
                      <Route path="/infoProducto/:bodega/:producto" element={<InfoProducto />} />
                      <Route path="/reporte-estados" element={<ReporteEstados />} />
                      <Route path="/carga-masiva" element={<CargaMasiva />} />
                      <Route path="/recibos-caja" element={<RecibosCaja />} />
                      <Route path="/pedidos-nube" element={<PedidosNube />} />

                    </Routes>
                </BrowserRouter>
                <ReloadPrompt />
                <AvisoAmbienteDemo />
            </AuthProvider>
        </TourContextProvider>
      </TourProvider>
  </ConnectionProvider>
);