# nosotros 💌

SPA mobile-first (React + TypeScript + Tailwind v4). La experiencia está organizada por componentes y archivos de contenido.

## Personalizar
- Textos de la carta, pregunta y reconciliación: `src/data/carta.ts`.
- Canciones, citas y playlist: `src/data/musica.ts`.
- Fotos destacadas y capítulos del álbum: `src/data/album.ts`.
- Mensajes del gatito: `src/components/MascotaChibi.tsx`.
- `MODO_AUTOMATICO_INICIAL`: `true` (Modo Cine automático con soporte de scroll manual libre).
- Audio y transición: `DURACION_FADE_MS`, `VOLUMEN_FINAL`, `DURACION_TRANSICION_MS`.

## Archivos en `public/`
- `chipinque.mp3` y `afliccion.mp3` (canciones completas de fondo)
- `foto1.webp` … `foto4.webp` (Polaroids principales)
- `album/` (sección independiente del álbum completo)

## Comandos
```bash
npm run dev      # desarrollo (accesible desde el celular en tu red)
npm run build    # genera dist/
```
