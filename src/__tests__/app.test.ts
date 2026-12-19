import { describe, expect, it } from "vitest";
import {
  ALBUM,
  CARTA_DESPEDIDA,
  CARTA_PARRAFOS,
  CARTA_SALUDO,
  CUALIDADES_ESPECIALES,
  DESEOS_SORPRESA,
  DURACION_FADE_OVERLAY_MS,
  DURACION_TRANSICION_MS,
  FIRMA_AUTOR,
  FOTOS_PLANAS,
  FRASES_ROTATIVAS_HOY,
  FRASES_DESTACADAS,
  PASTEL_CONFIG,
  PAUSA_EN_CADA_FOTO_MS,
  RECUERDOS,
  SUBTITULO_PORTADA,
  TEXTO_BOTON_RECORRIDO,
  TEXTO_BOTON_SALTAR_INTRO,
  TEXTO_PIE,
  TEXTO_PROLOGO_TRANSICION,
  TIEMPO_LECTURA_FIRMA_MS,
  TIEMPO_POR_PARRAFO_MS,
  TITULO_PORTADA,
  VELOCIDAD_AUTOSCROLL_PX_SEG,
} from "../data/cumpleanos";
import { recurso } from "../utils/ruta";
import { FOTOS_MARY } from "../data/maryFotos";

describe("Verificación de datos e integridad de la propuesta de cumpleaños", () => {
  it("La función recurso resuelve rutas relativas con base", () => {
    expect(recurso("mary/01.webp")).toBe(`${import.meta.env.BASE_URL}mary/01.webp`);
    expect(recurso("/mary/01.webp")).toBe(`${import.meta.env.BASE_URL}mary/01.webp`);
  });

  it("La portada, el prólogo y la carta tienen textos válidos y frases destacadas reales", () => {
    expect(TITULO_PORTADA.length).toBeGreaterThan(5);
    expect(SUBTITULO_PORTADA.length).toBeGreaterThan(20);
    expect(TEXTO_BOTON_RECORRIDO.length).toBeGreaterThan(5);
    expect(TEXTO_BOTON_SALTAR_INTRO.length).toBeGreaterThan(2);
    expect(TEXTO_PROLOGO_TRANSICION.length).toBeGreaterThan(15);
    expect(FRASES_ROTATIVAS_HOY.length).toBeGreaterThanOrEqual(4);
    expect(FRASES_ROTATIVAS_HOY.every((frase) => frase.trim().length > 0)).toBe(true);
    expect(CARTA_SALUDO.length).toBeGreaterThan(0);
    expect(CARTA_PARRAFOS.length).toBeGreaterThanOrEqual(3);
    expect(FIRMA_AUTOR.length).toBeGreaterThan(0);

    const textoCompletoCarta = CARTA_PARRAFOS.join(" ").toLowerCase();
    for (const frase of FRASES_DESTACADAS) {
      expect(textoCompletoCarta).toContain(frase.toLowerCase());
    }
  });

  it("Los tiempos calibrados del recorrido cinematográfico son positivos", () => {
    expect(DURACION_TRANSICION_MS).toBeGreaterThanOrEqual(3500);
    expect(DURACION_FADE_OVERLAY_MS).toBeGreaterThan(0);
    expect(TIEMPO_POR_PARRAFO_MS).toBeGreaterThan(0);
    expect(TIEMPO_LECTURA_FIRMA_MS).toBeGreaterThan(0);
    expect(VELOCIDAD_AUTOSCROLL_PX_SEG).toBeGreaterThan(0);
    expect(PAUSA_EN_CADA_FOTO_MS).toBeGreaterThan(0);
  });

  it("El Bento incluye al menos 5 cualidades especiales y 5 deseos sorpresa", () => {
    expect(CUALIDADES_ESPECIALES.length).toBeGreaterThanOrEqual(5);
    for (const c of CUALIDADES_ESPECIALES) {
      expect(c.titulo.length).toBeGreaterThan(0);
      expect(c.descripcion.length).toBeGreaterThan(15);
    }

    expect(DESEOS_SORPRESA.length).toBeGreaterThanOrEqual(5);
    for (const d of DESEOS_SORPRESA) {
      expect(d.length).toBeGreaterThan(15);
    }
  });

  it("Los recuerdos destacados y el álbum de Mary tienen integridad completa", () => {
    expect(RECUERDOS.length).toBe(4);
    for (const r of RECUERDOS) {
      expect(r.src).toContain("/mary/");
      expect(r.fecha.length).toBeGreaterThan(0);
      expect(r.etiqueta.length).toBeGreaterThan(0);
      expect(r.titulo.length).toBeGreaterThan(0);
      expect(r.pie.length).toBeGreaterThan(0);
    }

    expect(ALBUM.length).toBe(1);
    expect(FOTOS_PLANAS.length).toBe(9);
    for (const f of FOTOS_PLANAS) {
      expect(f.id.length).toBeGreaterThan(0);
      expect(f.capitulo.length).toBeGreaterThan(0);
      expect(f.frase.length).toBeGreaterThan(0);
      expect(f.src).toContain("/mary/");
      expect(f.thumb).toContain("/mary/thumbs/");
    }
    expect(FOTOS_PLANAS.map((foto) => foto.src)).toEqual(FOTOS_MARY.map((foto) => foto.src));
  });

  it("Regresión anti-romance: ningún texto contiene referencias románticas o corazones", () => {
    const todoElCopy = [
      TITULO_PORTADA,
      SUBTITULO_PORTADA,
      ...FRASES_ROTATIVAS_HOY,
      TEXTO_BOTON_RECORRIDO,
      TEXTO_BOTON_SALTAR_INTRO,
      TEXTO_PROLOGO_TRANSICION,
      CARTA_SALUDO,
      ...CARTA_PARRAFOS,
      CARTA_DESPEDIDA,
      ...CUALIDADES_ESPECIALES.flatMap((c) => [c.etiqueta, c.titulo, c.descripcion]),
      ...DESEOS_SORPRESA,
      ...RECUERDOS.flatMap((r) => [r.etiqueta, r.titulo, r.pie]),
      ...ALBUM.flatMap((a) => [a.titulo, a.frase]),
      ...FOTOS_MARY.flatMap((foto) => [foto.titulo, foto.etiqueta, foto.pie]),
      PASTEL_CONFIG.titulo,
      PASTEL_CONFIG.subtitulo,
      PASTEL_CONFIG.brindisTitulo,
      PASTEL_CONFIG.brindisMensaje,
      TEXTO_PIE,
    ]
      .join(" ")
      .toLowerCase();

    const terminosProhibidos = [
      "te quiero",
      "mi amor",
      "novios",
      "❤️",
      "💖",
      "💌",
      "l & m",
      "envejecer",
      "corazón",
      "enamor",
      "beso",
    ];

    for (const termino of terminosProhibidos) {
      expect(todoElCopy).not.toContain(termino);
    }
  });
});
