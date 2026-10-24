import { describe, expect, it } from "vitest";
import { ALBUM, FOTOS_PLANAS, RECUERDOS } from "../data/album";
import { CANCIONES, PLAYLIST_POR_DEFECTO } from "../data/musica";
import { CARTA_PARRAFOS, CARTA_SALUDO } from "../data/carta";
import { MENSAJES_MASCOTA } from "../data/textos";
import { recurso } from "../utils/ruta";

describe("Verificación de datos e integridad del proyecto", () => {
  it("La función recurso resuelve rutas relativas con base", () => {
    expect(recurso("foto1.webp")).toBe(`${import.meta.env.BASE_URL}foto1.webp`);
    expect(recurso("/chipinque.mp3")).toBe(`${import.meta.env.BASE_URL}chipinque.mp3`);
  });

  it("Las canciones de la playlist existen y tienen datos válidos", () => {
    expect(PLAYLIST_POR_DEFECTO.length).toBeGreaterThanOrEqual(2);
    for (const key of PLAYLIST_POR_DEFECTO) {
      const cancion = CANCIONES[key];
      expect(cancion).toBeDefined();
      expect(cancion.src).toContain(".mp3");
      expect(cancion.titulo.length).toBeGreaterThan(0);
      expect(cancion.autor.length).toBeGreaterThan(0);
    }
  });

  it("Los recuerdos destacados tienen título, fecha y dedicatoria", () => {
    expect(RECUERDOS.length).toBe(4);
    for (const r of RECUERDOS) {
      expect(r.src).toContain(".webp");
      expect(r.fecha.length).toBeGreaterThan(0);
      expect(r.pie.length).toBeGreaterThan(0);
    }
  });

  it("El álbum contiene 39 fotos distribuidas en capítulos", () => {
    expect(ALBUM.length).toBeGreaterThan(0);
    expect(FOTOS_PLANAS.length).toBe(39);
    for (const f of FOTOS_PLANAS) {
      expect(f.id.length).toBeGreaterThan(0);
      expect(f.capitulo.length).toBeGreaterThan(0);
      expect(f.frase.length).toBeGreaterThan(0);
    }
  });

  it("La carta tiene saludo y párrafos bien formados", () => {
    expect(CARTA_SALUDO.length).toBeGreaterThan(0);
    expect(CARTA_PARRAFOS.length).toBeGreaterThanOrEqual(3);
    for (const p of CARTA_PARRAFOS) {
      expect(p.length).toBeGreaterThan(20);
    }
  });

  it("Los mensajes de la mascota están definidos para todos los estados", () => {
    expect(MENSAJES_MASCOTA.saludo.length).toBeGreaterThan(0);
    expect(MENSAJES_MASCOTA.feliz.length).toBeGreaterThan(0);
    expect(MENSAJES_MASCOTA.triste.length).toBeGreaterThan(0);
    expect(MENSAJES_MASCOTA.fiesta.length).toBeGreaterThan(0);
  });
});
