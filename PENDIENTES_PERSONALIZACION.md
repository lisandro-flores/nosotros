# Pendientes de personalización 💌

La experiencia está completamente refactorizada en módulos limpios y compila al 100% sin advertencias.
Ahora todos los textos, fotos y música están organizados en archivos dedicados dentro de `src/data/` para que personalizarlos sea sumamente fácil.

## 📁 Dónde editar cada cosa:
- 💌 **Textos de la carta, pregunta y epílogo:** [`src/data/carta.ts`](./src/data/carta.ts)
- 📷 **Fotos y capítulos del álbum:** [`src/data/album.ts`](./src/data/album.ts)
- 🎵 **Música y playlist:** [`src/data/musica.ts`](./src/data/musica.ts)
- 🐱 **Mensajes de la mascota Chibi:** [`src/components/MascotaChibi.tsx`](./src/components/MascotaChibi.tsx)

---

## Imprescindibles

- [x] Confirmar que el apodo **Mary** es el correcto.
  - Ubicación: `CARTA_SALUDO` y textos de `CARTA_PARRAFOS` en [`src/data/carta.ts`](./src/data/carta.ts).

- [x] Confirmar o cambiar la firma **Lisandro**.
  - Ubicación: `CARTA_FIRMA` en [`src/data/carta.ts`](./src/data/carta.ts).

- [x] Confirmar o cambiar las iniciales **L & M** del sello.
  - Ubicación: `CARTA_SELLO` en [`src/data/carta.ts`](./src/data/carta.ts).

- [x] Revisar las fechas y títulos de las cuatro fotos principales de la historia.
  - Ubicación: `RECUERDOS` en [`src/data/album.ts`](./src/data/album.ts).
  - Estructura limpia (sin duplicidades):
    - `fecha`: mes y año para la línea de tiempo (ej. `"Junio 2023"`).
    - `titulo`: título del momento en la Polaroid (ej. `"Al principio"`).
    - `pie`: dedicatoria personal bajo la foto.

## Muy recomendables

- [x] Personalizar los tres párrafos de la carta y frases doradas.
  - Ubicación: `CARTA_PARRAFOS` y `FRASES_SUBRAYADAS` en [`src/data/carta.ts`](./src/data/carta.ts).

- [ ] Revisar las frases de cada capítulo del álbum.
  - Ubicación: propiedad `frase` dentro de `ALBUM` en [`src/data/album.ts`](./src/data/album.ts).
  - Recomendación: cambiar frases generales por recuerdos concretos de cada etapa.

- [x] Elegir el orden o pistas de la playlist continua.
  - Ubicación: `PLAYLIST_POR_DEFECTO` en [`src/data/musica.ts`](./src/data/musica.ts).
  - Opciones disponibles: `"CHIPINQUE"`, `"AFLICCION"`.

- [x] Revisar el segundo en que inicia cada canción.
  - Ubicación: propiedad `segundoInicio` dentro de `CANCIONES` en [`src/data/musica.ts`](./src/data/musica.ts).

- [x] Revisar el mensaje que aparece en la tarjeta de promesa / tras decir que sí.
  - Ubicación: `TEXTO_FINAL` y `TEXTO_BOTON_SI` en [`src/data/carta.ts`](./src/data/carta.ts).

- [x] Revisar el mensaje final del epílogo.
  - Ubicación: `TEXTO_EPILOGO_MENSAJE` en [`src/data/carta.ts`](./src/data/carta.ts).

## Opcionales

- [x] Confirmar la frase del pie de página.
  - Ubicación: `TEXTO_PIE` en [`src/data/textos.ts`](./src/data/textos.ts).

- [ ] Añadir notas íntimas a fotos individuales del álbum.
  - Ubicación: propiedad opcional `nota` dentro de cada elemento de `ALBUM` en [`src/data/album.ts`](./src/data/album.ts).

- [ ] Revisar que las fotos principales estén en `/public/`:
  - `/public/foto1.webp`
  - `/public/foto2.webp`
  - `/public/foto3.webp`
  - `/public/foto4.webp`

- [ ] Confirmar que las 39 fotos del álbum están en `/public/album/`.

## Revisión final antes de compartir

- [ ] Ejecutar `npm run build` (probado y listo con 0 errores).
- [ ] Abrir la página desde un celular (`npm run dev -- --host`).
- [ ] Probar el botón de bienvenida y la transición inicial cinematográfica.
- [ ] Probar el audio y la playlist continua (crossfade).
- [ ] Probar el modo automático y el modo manual.
- [ ] Leer la carta completa y la animación del sello de cera / vela.
- [ ] Revisar el botón `[ ❤️ Mi promesa ]` en la cabecera del epílogo (despejado al entrar, accesible a un toque).
- [ ] Probar la respuesta afirmativa y la lluvia de confeti de corazones.
- [ ] Abrir y explorar el visor del álbum a pantalla completa.
