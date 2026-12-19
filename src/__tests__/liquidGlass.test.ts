// Vitest ejecuta este archivo en Node; el repo no incluye @types/node (fuera de alcance LG-1).
// @ts-expect-error módulo nativo disponible en runtime, sin declaraciones de tipo instaladas
import { readFileSync } from "node:fs";
// @ts-expect-error módulo nativo disponible en runtime, sin declaraciones de tipo instaladas
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  CLAVE_NIVEL_ANIMACION,
  esNivelAnimacion,
  resolverNivelInicial,
} from "../hooks/useNivelAnimacion";

const css = readFileSync(resolve("src/styles/liquidGlass.css"), "utf8");
const animationsCss = readFileSync(resolve("src/styles/animations.css"), "utf8");
const html = readFileSync(resolve("index.html"), "utf8");
const archivosActivos = [
  "src/App.tsx",
  "src/components/BarraCumpleanos.tsx",
  "src/components/OverlayCumpleanos.tsx",
  "src/components/Visor.tsx",
  "src/components/GaleriaMaryMCP.tsx",
  "src/components/BentoEspecial.tsx",
  "src/components/CartaCumpleanos.tsx",
  "src/components/MazoFotosMary.tsx",
  "src/components/PastelInteractivo.tsx",
  "src/components/AlbumSeccion.tsx",
] as const;

function leerFuenteActiva(ruta: (typeof archivosActivos)[number]): string {
  return readFileSync(resolve(ruta), "utf8");
}

type Regla = { selector: string; cuerpo: string };

function reglasDe(texto: string): Regla[] {
  return Array.from(texto.matchAll(/([^{}]+)\{([^{}]*)\}/g), (coincidencia) => ({
    selector: (coincidencia[1] ?? "").trim(),
    cuerpo: coincidencia[2] ?? "",
  }));
}

describe("Sistema Soft Liquid Glass (Amatista Nocturna)", () => {
  it("no usa Backlight ni refracción SVG en componentes activos", () => {
    for (const ruta of archivosActivos) {
      const fuente = leerFuenteActiva(ruta);
      expect(fuente, ruta).not.toContain("Backlight");
      expect(fuente, ruta).not.toContain("filter: url(#");
    }
  });

  it("mantiene .tarjeta-editorial sólida y contenida", () => {
    const tarjetaEditorial = animationsCss.match(/\.tarjeta-editorial\s*\{([^}]*)\}/);
    expect(tarjetaEditorial).not.toBeNull();
    expect(tarjetaEditorial?.[1]).not.toContain("backdrop-filter");
    expect(tarjetaEditorial?.[1]).toContain("var(--surface-bg, #150e22)");
    expect(tarjetaEditorial?.[1]).toContain(
      "var(--surface-border, rgba(196, 181, 253, 0.22))",
    );
    expect(tarjetaEditorial?.[1]).toContain(
      "var(--surface-shadow, 0 1px 2px rgb(5 2 14 / 0.36))",
    );
  });

  it("reserva surface-glass para la capa funcional y no deja blur residual", () => {
    for (const ruta of [
      "src/components/BarraCumpleanos.tsx",
      "src/components/OverlayCumpleanos.tsx",
      "src/components/Visor.tsx",
    ] as const) {
      const fuente = leerFuenteActiva(ruta);
      expect(fuente, ruta).toContain("surface-glass");
      expect(fuente, ruta).not.toContain("backdrop-blur-");
    }
  });

  it("mantiene sólidas las tarjetas de contenido sin utilidades de blur", () => {
    for (const ruta of [
      "src/components/CartaCumpleanos.tsx",
      "src/components/BentoEspecial.tsx",
      "src/components/GaleriaMaryMCP.tsx",
      "src/components/MazoFotosMary.tsx",
      "src/components/AlbumSeccion.tsx",
      "src/components/PastelInteractivo.tsx",
    ] as const) {
      const fuente = leerFuenteActiva(ruta);
      expect(fuente, ruta).toContain("surface-solid");
      expect(fuente, ruta).not.toContain("backdrop-blur-");
    }
  });

  it("monta una sola preferencia de nivel de animación en App", () => {
    expect(leerFuenteActiva("src/App.tsx")).toMatch(
      /const\s+\{\s*nivel:\s*nivelAnimacion,\s*cambiarNivel:\s*cambiarNivelAnimacion\s*\}\s*=\s*useNivelAnimacion\(\)/,
    );
  });

  it("define los tokens de radios, superficie sólida y vidrio con opacidad >= 0.84", () => {
    for (const token of [
      "--radius-surface",
      "--surface-bg",
      "--liquid-bg",
      "--liquid-blur",
      "--liquid-saturate",
    ]) {
      expect(css).toContain(`${token}:`);
    }

    const coincidencia = css.match(/--liquid-bg:\s*rgba\(([^)]+)\)/);
    expect(coincidencia).not.toBeNull();
    const partes = (coincidencia?.[1] ?? "").split(",");
    const alfa = Number.parseFloat(partes[partes.length - 1] ?? "");
    expect(alfa).toBeGreaterThanOrEqual(0.84);
  });

  it("activa blur y saturación únicamente en [data-animation-level='high'] .surface-glass", () => {
    const conBlur = reglasDe(css).filter((regla) =>
      regla.cuerpo.includes("blur(var(--liquid-blur))"),
    );
    expect(conBlur).toHaveLength(1);
    expect(conBlur[0]?.selector).toContain("[data-animation-level='high'] .surface-glass");
    expect(conBlur[0]?.cuerpo).toContain(
      "backdrop-filter: blur(var(--liquid-blur)) saturate(var(--liquid-saturate));",
    );
  });

  it("desactiva backdrop-filter en none, low y móvil", () => {
    const reglas = reglasDe(css);
    expect(
      reglas.some(
        (regla) =>
          regla.selector.includes("[data-animation-level='none']") &&
          regla.cuerpo.includes("backdrop-filter: none !important"),
      ),
    ).toBe(true);
    expect(
      reglas.some(
        (regla) =>
          regla.selector.includes("[data-animation-level='low']") &&
          regla.cuerpo.includes("backdrop-filter: none !important"),
      ),
    ).toBe(true);
    expect(
      /@media \(max-width: 767px\)\s*\{[\s\S]*?\[class\*='backdrop-blur'\][\s\S]*?backdrop-filter: none !important/.test(
        css,
      ),
    ).toBe(true);
  });

  it("incluye las 6 degradaciones obligatorias", () => {
    for (const degradacion of [
      "@media (max-width: 767px)",
      "@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))",
      "@media (prefers-reduced-transparency: reduce)",
      "@media (prefers-contrast: more)",
      "@media (forced-colors: active)",
      "@media (prefers-reduced-motion: reduce)",
    ]) {
      expect(css).toContain(degradacion);
    }
    expect(css).toContain("border: 2px solid #F5F2FF");
    expect(css).toContain("color: CanvasText");
  });

  it("G6: low desactiva las animaciones decorativas infinitas", () => {
    const reglaG6 = reglasDe(css).find(
      (regla) =>
        regla.selector.includes("[data-animation-level='low']") &&
        regla.cuerpo.includes("animation: none !important"),
    );
    expect(reglaG6).toBeDefined();
    for (const clase of [
      "animate-aurora",
      "animate-shimmer-slide",
      "animate-spin-around",
      "animate-meteor",
      "animate-marquee",
      "animate-marquee-vertical",
      "animate-shine",
      "destello-flotante",
    ]) {
      expect(reglaG6?.selector).toContain(clase);
    }
  });

  it("prohíbe will-change: backdrop-filter y filtros SVG de refracción", () => {
    expect(css).not.toContain("will-change: backdrop-filter");
    expect(css).not.toContain("filter: url(#");
  });

  it("index.html fija el nivel de forma síncrona antes de montar React (G8)", () => {
    expect(html).toContain('localStorage.getItem("animation_level")');
    expect(html).toContain('window.matchMedia("(prefers-reduced-motion: reduce)").matches');
    expect(html).toContain("document.documentElement.dataset.animationLevel = nivel;");
    expect(html.indexOf("<script>")).toBeGreaterThan(-1);
    expect(html.indexOf('<script type="module"')).toBeGreaterThan(html.indexOf("<script>"));
  });
});

describe("resolverNivelInicial (lógica pura, entorno Node)", () => {
  it("usa la clave canónica y valida los niveles", () => {
    expect(CLAVE_NIVEL_ANIMACION).toBe("animation_level");
    expect(esNivelAnimacion("none")).toBe(true);
    expect(esNivelAnimacion("low")).toBe(true);
    expect(esNivelAnimacion("high")).toBe(true);
    expect(esNivelAnimacion("invalido")).toBe(false);
    expect(esNivelAnimacion(null)).toBe(false);
  });

  it("respeta cualquier valor guardado válido aunque el sistema pida reducir movimiento", () => {
    expect(resolverNivelInicial({ guardado: "low", reduceMotion: true })).toBe("low");
    expect(resolverNivelInicial({ guardado: "none", reduceMotion: false })).toBe("none");
    expect(resolverNivelInicial({ guardado: "high", reduceMotion: false })).toBe("high");
  });

  it("cae a none con reduceMotion y a high en caso contrario", () => {
    expect(resolverNivelInicial({ guardado: "invalido", reduceMotion: false })).toBe("high");
    expect(resolverNivelInicial({ guardado: null, reduceMotion: true })).toBe("none");
    expect(resolverNivelInicial({ guardado: null, reduceMotion: false })).toBe("high");
  });
});
