import { describe, expect, it, vi } from "vitest";
import {
  anteriorIndiceCircular,
  calcularDelayFraseDestacada,
  calcularIndiceAnterior,
  calcularIntensidadLuzVelas,
  determinarAccionToque,
  formatearTiempoAudio,
  resolverIndicePalabraInterludio,
  siguienteIndiceCircular,
} from "../utils/navegacionCine";
import { solicitarPantallaCompleta } from "../utils/pantallaCompleta";

describe("Lógica pura de navegación y ritmo cinematográfico", () => {
  it("determinarAccionToque mapea zonas izquierda, centro y derecha", () => {
    expect(determinarAccionToque(0.1)).toBe("anterior");
    expect(determinarAccionToque(0.29)).toBe("anterior");
    expect(determinarAccionToque(0.5)).toBe("ninguna");
    expect(determinarAccionToque(0.66)).toBe("siguiente");
    expect(determinarAccionToque(0.95)).toBe("siguiente");
    expect(determinarAccionToque(Number.NaN)).toBe("ninguna");
  });

  it("calcularIndiceAnterior nunca baja de 0", () => {
    expect(calcularIndiceAnterior(0)).toBe(0);
    expect(calcularIndiceAnterior(-3)).toBe(0);
    expect(calcularIndiceAnterior(1)).toBe(0);
    expect(calcularIndiceAnterior(7)).toBe(6);
  });

  it("calcularDelayFraseDestacada respeta nivel de animación y longitud de texto", () => {
    expect(calcularDelayFraseDestacada("Una frase breve", "none")).toBe(0);
    expect(calcularDelayFraseDestacada("Una frase breve", "low")).toBe(0.38);

    const corto = calcularDelayFraseDestacada("Hola Mary", "high");
    const largo = calcularDelayFraseDestacada(
      "Eres una de las mejores personas que he conocido. Hay algo muy valioso en tu forma de ser y en todo lo que representas.",
      "high",
    );
    expect(corto).toBeGreaterThanOrEqual(0.55);
    expect(largo).toBeGreaterThan(corto);
    expect(largo).toBeLessThanOrEqual(1.45);
  });

  it("resolverIndicePalabraInterludio acota y avanza proporcionalmente", () => {
    expect(resolverIndicePalabraInterludio(0, 5)).toBe(0);
    expect(resolverIndicePalabraInterludio(0.19, 5)).toBe(0);
    expect(resolverIndicePalabraInterludio(0.21, 5)).toBe(1);
    expect(resolverIndicePalabraInterludio(0.99, 5)).toBe(4);
    expect(resolverIndicePalabraInterludio(1.4, 5)).toBe(4);
    expect(resolverIndicePalabraInterludio(-0.5, 5)).toBe(0);
  });

  it("calcularIntensidadLuzVelas decrece conforme se apagan velas", () => {
    expect(calcularIntensidadLuzVelas([true, true, true, true, true])).toBe(1);
    expect(calcularIntensidadLuzVelas([true, false, true, false, false])).toBe(0.4);
    expect(calcularIntensidadLuzVelas([false, false, false, false, false])).toBe(0);
    expect(calcularIntensidadLuzVelas([])).toBe(0);
  });

  it("formatearTiempoAudio formatea segundos válidos e inválidos", () => {
    expect(formatearTiempoAudio(0)).toBe("0:00");
    expect(formatearTiempoAudio(-5)).toBe("0:00");
    expect(formatearTiempoAudio(Number.NaN)).toBe("0:00");
    expect(formatearTiempoAudio(9)).toBe("0:09");
    expect(formatearTiempoAudio(65.8)).toBe("1:05");
    expect(formatearTiempoAudio(268)).toBe("4:28");
  });

  it("siguienteIndiceCircular y anteriorIndiceCircular rotan dentro del rango", () => {
    expect(siguienteIndiceCircular(0, 9)).toBe(1);
    expect(siguienteIndiceCircular(8, 9)).toBe(0);
    expect(anteriorIndiceCircular(0, 9)).toBe(8);
    expect(anteriorIndiceCircular(4, 9)).toBe(3);
    expect(siguienteIndiceCircular(0, 0)).toBe(0);
  });

  it("solicitarPantallaCompleta invoca requestFullscreen de forma segura sin lanzar errores", () => {
    const requestFullscreen = vi.fn().mockResolvedValue(undefined);
    const fakeDoc = {
      fullscreenElement: null,
      documentElement: { requestFullscreen },
    } as unknown as Document;

    solicitarPantallaCompleta(fakeDoc);
    expect(requestFullscreen).toHaveBeenCalledWith({ navigationUI: "hide" });

    // Si ya está en pantalla completa no vuelve a invocarla
    const alreadyFullDoc = {
      fullscreenElement: {},
      documentElement: { requestFullscreen: vi.fn() },
    } as unknown as Document;
    solicitarPantallaCompleta(alreadyFullDoc);
    expect(
      (alreadyFullDoc.documentElement as unknown as { requestFullscreen: ReturnType<typeof vi.fn> })
        .requestFullscreen,
    ).not.toHaveBeenCalled();

    // Si el navegador rechaza o lanza error, no rompe la reproducción
    const failingDoc = {
      fullscreenElement: null,
      documentElement: {
        requestFullscreen: vi.fn().mockRejectedValue(new Error("blocked")),
      },
    } as unknown as Document;
    expect(() => solicitarPantallaCompleta(failingDoc)).not.toThrow();
  });
});
