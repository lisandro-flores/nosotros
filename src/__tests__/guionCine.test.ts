// Vitest ejecuta este archivo en Node; el repo no incluye @types/node (fuera de alcance EF-1).
// @ts-expect-error módulo nativo disponible en runtime, sin declaraciones de tipo instaladas
import { statSync } from "node:fs";
// @ts-expect-error módulo nativo disponible en runtime, sin declaraciones de tipo instaladas
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  AUDIO_CINE,
  DURACION_TOTAL_CINE_MS,
  ESCENAS_CINE,
  TELON_INICIAL,
  calcularProgresoCine,
  type EscenaCine,
} from "../data/guionCine";
import { FOTOS_MARY } from "../data/maryFotos";
import contenidoMary from "../data/mary-cumpleanos.json";

const TERMINOS_PROHIBIDOS = [
  "te quiero",
  "mi amor",
  "novios",
  "❤️",
  "💖",
  "💌",
  "l & m",
  "envejecer",
  "enamor",
  "beso",
];

function textosDeEscena(escena: EscenaCine): string[] {
  switch (escena.tipo) {
    case "apertura":
      return [escena.etiqueta, escena.lineaPrincipal, escena.lineaSecundaria];
    case "verso":
      return [escena.etiqueta ?? "", escena.texto, escena.fraseDestacada ?? ""];
    case "retrato":
      return [];
    case "interludio":
      return [escena.etiqueta, ...escena.palabras];
    case "deseo":
      return [escena.etiqueta, escena.titulo, escena.instruccion, escena.celebracion];
    case "cierre":
      return [escena.titulo, escena.mensaje, escena.firma, escena.notaEfimera];
  }
}

describe("Guion efímero: Noche de brujas", () => {
  it("apunta al mp3 real y el archivo existe en disco con contenido", () => {
    expect(AUDIO_CINE.src).toContain("noche-de-brujas.mp3");
    const estadistica = statSync(resolve("public/noche-de-brujas.mp3"));
    expect(estadistica.size).toBeGreaterThan(0);
  });

  it("carga el telón, la banda sonora y las escenas desde el JSON de Mary", () => {
    expect(TELON_INICIAL).toEqual(contenidoMary.telonInicial);
    expect(AUDIO_CINE).toMatchObject(contenidoMary.bandaSonora);
    expect(ESCENAS_CINE).toHaveLength(contenidoMary.escenas.length);

    for (const [indice, escena] of contenidoMary.escenas.entries()) {
      expect(ESCENAS_CINE[indice]).toMatchObject(escena);
    }
  });

  it("tiene exactamente 16 escenas válidas con ids únicos", () => {
    expect(ESCENAS_CINE).toHaveLength(16);
    const ids = ESCENAS_CINE.map((escena) => escena.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const escena of ESCENAS_CINE) {
      expect(escena.duracionMs).toBeGreaterThan(0);
    }
  });

  it("las escenas de retrato cubren las 9 fotos una sola vez y en orden", () => {
    const indices = ESCENAS_CINE.filter(
      (escena): escena is Extract<EscenaCine, { tipo: "retrato" }> =>
        escena.tipo === "retrato",
    ).map((escena) => escena.fotoIndex);

    expect(indices).toHaveLength(FOTOS_MARY.length);
    expect(indices).toEqual(FOTOS_MARY.map((_, indice) => indice));
    expect(new Set(indices).size).toBe(FOTOS_MARY.length);
  });

  it("el progreso está acotado y es estrictamente creciente", () => {
    expect(DURACION_TOTAL_CINE_MS).toBe(
      ESCENAS_CINE.reduce((acc, escena) => acc + escena.duracionMs, 0),
    );
    expect(calcularProgresoCine(0, 0)).toBe(0);
    expect(calcularProgresoCine(ESCENAS_CINE.length - 1, 1)).toBe(1);
    expect(calcularProgresoCine(-1, 0.5)).toBe(0);
    expect(calcularProgresoCine(ESCENAS_CINE.length, 0.5)).toBe(1);

    const valores = ESCENAS_CINE.map((_, indice) => calcularProgresoCine(indice, 0.5));
    valores.push(calcularProgresoCine(ESCENAS_CINE.length - 1, 1));
    for (let indice = 1; indice < valores.length; indice += 1) {
      expect(valores[indice]!).toBeGreaterThan(valores[indice - 1]!);
    }
  });

  it("el telón y todos los textos respetan el tono anti-romance", () => {
    const textos = [
      ...Object.values(TELON_INICIAL),
      ...ESCENAS_CINE.flatMap(textosDeEscena),
    ];
    expect(textos.length).toBeGreaterThan(0);

    for (const texto of textos) {
      const normalizado = texto.toLowerCase();
      for (const termino of TERMINOS_PROHIBIDOS) {
        expect(normalizado, `texto: "${texto}" / término: "${termino}"`).not.toContain(
          termino,
        );
      }
    }
  });
});
