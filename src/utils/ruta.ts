/**
 * Resuelve la ruta de un archivo de /public respetando la base de Vite.
 * Así la página funciona igual en la raíz de un dominio que en un subdirectorio
 * (por ejemplo GitHub Pages en /nosotros/).
 *   recurso("album/01.webp")  →  "<base>album/01.webp"
 */
export function recurso(ruta: string): string {
  return `${import.meta.env.BASE_URL}${ruta.replace(/^\/+/, "")}`;
}

