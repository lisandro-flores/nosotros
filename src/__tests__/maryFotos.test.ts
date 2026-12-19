import { describe, expect, it } from "vitest";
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

describe("Integridad del dataset de fotos de Mary", () => {
  it("contiene exactamente las 9 fotos con identificadores 01..09", () => {
    expect(FOTOS_MARY).toHaveLength(9);
    expect(FOTOS_MARY.map((f) => f.id)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
    ]);
  });

  it("cada foto tiene dimensiones válidas y orientación coherente", () => {
    for (const foto of FOTOS_MARY) {
      expect(foto.w).toBeGreaterThan(0);
      expect(foto.h).toBeGreaterThan(0);
      expect(foto.orientacion).toBe(foto.h > foto.w ? "vertical" : "horizontal");
    }
  });

  it("las rutas de imagen y miniatura corresponden a cada identificador", () => {
    for (const foto of FOTOS_MARY) {
      expect(foto.src).toContain(`mary/${foto.id}.webp`);
      expect(foto.thumb).toContain(`mary/thumbs/${foto.id}.webp`);
    }
  });

  it("hay al menos una foto destacada", () => {
    expect(FOTOS_MARY.some((f) => f.destacada === true)).toBe(true);
  });

  it("usa la foto 01 como portada vertical 720x1280", () => {
    expect(FOTOS_MARY[0]).toMatchObject({
      w: 720,
      h: 1280,
      orientacion: "vertical",
      destacada: true,
    });
  });

  it("usa los títulos, etiquetas y pies de foto del JSON", () => {
    expect(
      FOTOS_MARY.map(({ id, titulo, etiqueta, pie }) => ({ id, titulo, etiqueta, pie })),
    ).toEqual(
      contenidoMary.fotos.map(({ id, titulo, etiqueta, pie }) => ({
        id,
        titulo,
        etiqueta,
        pie,
      })),
    );
  });

  it("los textos tienen contenido y respetan el tono anti-romance", () => {
    for (const foto of FOTOS_MARY) {
      for (const texto of [foto.titulo, foto.etiqueta, foto.pie]) {
        expect(texto.trim().length).toBeGreaterThan(0);
        const normalizado = texto.toLowerCase();
        for (const termino of TERMINOS_PROHIBIDOS) {
          expect(normalizado).not.toContain(termino);
        }
      }
    }
  });
});
