import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

export interface LensProps {
  children: ReactNode;
  zoomFactor?: number;
  lensSize?: number;
  position?: { x: number; y: number };
  defaultPosition?: { x: number; y: number };
  isStatic?: boolean;
  duration?: number;
  lensColor?: string;
  ariaLabel?: string;
}

/** Lupa que amplifica el contenido bajo el cursor y se cierra con Escape. */
export function Lens({
  children,
  zoomFactor = 1.3,
  lensSize = 170,
  position,
  defaultPosition = { x: 200, y: 200 },
  isStatic = false,
  duration = 0.3,
  lensColor = "#A78BFA",
  ariaLabel = "Lupa de ampliación",
}: LensProps) {
  const reduceMotion = useReducedMotion();
  const contenedor = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [medidas, setMedidas] = useState({ ancho: 0, alto: 0 });

  const zoom = Number.isFinite(zoomFactor) ? Math.max(1, zoomFactor) : 1.3;
  const tamano = Number.isFinite(lensSize) ? Math.max(48, lensSize) : 170;
  const duracion = Math.max(0, Number.isFinite(duration) ? duration : 0.3);

  const x = useMotionValue(defaultPosition.x);
  const y = useMotionValue(defaultPosition.y);
  const suaveX = useSpring(x, { stiffness: 220, damping: 28 });
  const suaveY = useSpring(y, { stiffness: 220, damping: 28 });
  const transformarZoom = useMotionTemplate`scale(${zoom})`;

  useEffect(() => {
    const objetivo = position ?? defaultPosition;
    if (Number.isFinite(objetivo.x)) x.set(objetivo.x);
    if (Number.isFinite(objetivo.y)) y.set(objetivo.y);
  }, [position, defaultPosition, x, y]);

  useEffect(() => {
    if (!isStatic || !contenedor.current) return;
    const rect = contenedor.current.getBoundingClientRect();
    setMedidas({ ancho: rect.width, alto: rect.height });
  }, [isStatic]);

  const actualizar = (evento: MouseEvent<HTMLDivElement>) => {
    if (isStatic) return;
    const rect = evento.currentTarget.getBoundingClientRect();
    setMedidas({ ancho: rect.width, alto: rect.height });
    x.set(evento.clientX - rect.left);
    y.set(evento.clientY - rect.top);
  };

  const cerrarConTeclado = (evento: KeyboardEvent<HTMLDivElement>) => {
    if (evento.key === "Escape") setHover(false);
  };

  const visible = isStatic || hover;

  return (
    <div
      ref={contenedor}
      className="relative overflow-hidden"
      onMouseEnter={(evento) => {
        actualizar(evento);
        setHover(true);
      }}
      onMouseLeave={() => setHover(false)}
      onMouseMove={actualizar}
      onKeyDown={cerrarConTeclado}
    >
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            key="lupa"
            role="img"
            aria-label={ariaLabel}
            className="pointer-events-none absolute z-50 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 shadow-xl"
            style={{
              left: suaveX,
              top: suaveY,
              width: tamano,
              height: tamano,
              borderColor: lensColor,
            }}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.6 }}
            transition={{ duration: reduceMotion ? 0 : duracion, ease: "easeOut" }}
          >
            <div
              aria-hidden="true"
              className="absolute left-0 top-0"
              style={{ width: medidas.ancho, height: medidas.alto }}
            >
              <motion.div
                className="absolute left-0 top-0"
                style={{
                  width: medidas.ancho,
                  height: medidas.alto,
                  transform: transformarZoom,
                  transformOrigin: `${tamano / 2}px ${tamano / 2}px`,
                }}
              >
                {children}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
