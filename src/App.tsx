import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";

import type { SeccionCumpleanos, Vista } from "./types";
import { TEXTO_PIE } from "./data/cumpleanos";
import { dispararChispaSuave, dispararConfetiCumpleanos } from "./utils/confetti";
import {
  tocarDestello,
  tocarFanfarriaCumpleanos,
  tocarSoplido,
} from "./utils/sonidoFestivo";
import { useHistorialCapas } from "./hooks/useHistorialCapas";

import { DestellosDeFondo } from "./components/DestellosDeFondo";
import { BarraCumpleanos } from "./components/BarraCumpleanos";
import { PortadaCumpleanos } from "./components/PortadaCumpleanos";
import { CartaCumpleanos } from "./components/CartaCumpleanos";
import { BentoEspecial } from "./components/BentoEspecial";
import { RecuerdosCumpleanos } from "./components/RecuerdosCumpleanos";
import { PastelInteractivo } from "./components/PastelInteractivo";
import { AlbumSeccion } from "./components/AlbumSeccion";
import { Visor } from "./components/Visor";

export default function App() {
  const [vista, setVista] = useState<Vista>("celebracion");
  const [seccionActiva, setSeccionActiva] = useState<SeccionCumpleanos>("portada");
  const [visor, setVisor] = useState<number | null>(null);
  const [silenciado, setSilenciado] = useState(false);

  // Gestión del botón/gesto "atrás" en móvil para cerrar visor o álbum
  const capasAbiertas = (visor !== null ? 1 : 0) + (vista === "album" ? 1 : 0);
  useHistorialCapas(capasAbiertas, () => {
    if (visor !== null) setVisor(null);
    else if (vista === "album") cambiarVista("celebracion");
  });

  // Evita scroll de fondo cuando el visor está abierto
  useEffect(() => {
    document.body.style.overflow = visor === null ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visor]);

  // Seguimiento de sección activa en la barra editorial
  useEffect(() => {
    if (vista !== "celebracion") return;

    const actualizarSeccion = () => {
      const umbral = window.innerHeight * 0.42;
      const orden: SeccionCumpleanos[] = ["deseo", "recuerdos", "especial", "mensaje"];
      for (const id of orden) {
        const el = document.getElementById(`seccion-${id}`);
        if (el && el.getBoundingClientRect().top <= umbral) {
          setSeccionActiva(id);
          return;
        }
      }
      setSeccionActiva("portada");
    };

    actualizarSeccion();
    window.addEventListener("scroll", actualizarSeccion, { passive: true });
    return () => window.removeEventListener("scroll", actualizarSeccion);
  }, [vista]);

  const cambiarVista = (nuevaVista: Vista) => {
    setVisor(null);
    setVista(nuevaVista);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const irASeccion = (seccion: SeccionCumpleanos) => {
    if (seccion === "portada") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(`seccion-${seccion}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const abrirFelicitacion = () => {
    dispararChispaSuave();
    tocarDestello(silenciado);
    irASeccion("mensaje");
  };

  const lanzarConfeti = () => {
    dispararConfetiCumpleanos();
    tocarFanfarriaCumpleanos(silenciado);
  };

  const celebrarDeseoBento = () => {
    dispararChispaSuave();
    tocarDestello(silenciado);
  };

  const manejarSoplarVela = () => {
    tocarSoplido(silenciado);
  };

  const manejarCelebrarVelas = () => {
    dispararConfetiCumpleanos();
    tocarFanfarriaCumpleanos(silenciado);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="fondo-editorial relative min-h-dvh overflow-x-hidden font-sans text-[#F6F2EA] antialiased">
        <DestellosDeFondo count={16} />

        <BarraCumpleanos
          vista={vista}
          seccionActiva={seccionActiva}
          silenciado={silenciado}
          onAlternarSonido={() => setSilenciado((s) => !s)}
          onCambiarVista={cambiarVista}
          onIrASeccion={irASeccion}
        />

        <main
          className={`relative z-10 mx-auto px-4 pt-20 pb-14 sm:px-6 sm:pt-24 sm:pb-16 ${
            vista === "album" ? "max-w-6xl" : "max-w-4xl"
          }`}
        >
          {vista === "celebracion" ? (
            <>
              <PortadaCumpleanos
                onAbrirFelicitacion={abrirFelicitacion}
                onLanzarConfeti={lanzarConfeti}
                onIrASeccion={irASeccion}
              />
              <CartaCumpleanos />
              <BentoEspecial onNuevoDeseo={celebrarDeseoBento} />
              <RecuerdosCumpleanos onAbrirAlbum={() => cambiarVista("album")} />
              <PastelInteractivo
                onSoplarVela={manejarSoplarVela}
                onCelebrarVelas={manejarCelebrarVelas}
                onAbrirAlbum={() => cambiarVista("album")}
              />
            </>
          ) : (
            <AlbumSeccion onAbrir={setVisor} onVolver={() => cambiarVista("celebracion")} />
          )}

          <footer className="mt-8 border-t border-amber-200/12 pt-6 text-center text-xs text-[#A8A29E]">
            {TEXTO_PIE}
          </footer>
        </main>

        {visor !== null && (
          <Visor indice={visor} onCambiar={setVisor} onCerrar={() => setVisor(null)} />
        )}
      </div>
    </MotionConfig>
  );
}
