import { useEffect } from "react";
import { ES_DEMO } from "../../config/config.jsx";

const PREFIJO_TITULO = "[DEMO] ";

/**
 * Marca visual del ambiente de pruebas: solo se muestra cuando VITE_ENV=demo.
 * En producción no renderiza nada.
 * - Pestaña vertical "DEMO" pegada al borde izquierdo, visible en todas las pantallas (incluido el login).
 * - Prefijo "[DEMO]" en el título de la pestaña del navegador.
 * No captura clics (pointer-events-none) para no tapar botones de la app.
 */
const AvisoAmbienteDemo = () => {
  useEffect(() => {
    if (!ES_DEMO || document.title.startsWith(PREFIJO_TITULO)) return;
    document.title = PREFIJO_TITULO + document.title;
  }, []);

  if (!ES_DEMO) return null;

  return (
    <div
      role="status"
      aria-label="Ambiente de pruebas DEMO"
      className="pointer-events-none fixed left-0 top-1/2 z-[9999] -translate-y-1/2 select-none rounded-r-lg bg-orange-500/90 px-1 py-3 text-xs font-extrabold tracking-[0.3em] text-white shadow-lg [writing-mode:vertical-rl]"
    >
      DEMO
    </div>
  );
};

export default AvisoAmbienteDemo;
