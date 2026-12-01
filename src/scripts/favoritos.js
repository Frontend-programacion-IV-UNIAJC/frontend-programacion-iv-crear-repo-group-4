// favoritos.js
// Guarda los favoritos en localStorage: un "cajón" del navegador que sobrevive
// aunque se cierre la pestaña. Solo guarda texto, por eso usamos JSON.
// Lo usan Card.astro (el corazón), catalogo/[id].astro (♡ Guardar) y favoritos.astro (la página).

// Todos los proyectos del curso comparten el dominio (y el localStorage):
// el prefijo con el nombre del proyecto evita leer los favoritos de otro grupo.
const CLAVE = "bitacora:favoritos";

/** @returns {string[]} los id de las imágenes guardadas */
export function leerFavoritos() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? "null");
    return Array.isArray(guardado) ? guardado.filter((id) => typeof id === "string") : [];
  } catch {
    // Texto dañado o navegador que bloquea el almacenamiento: empezamos sin favoritos
    return [];
  }
}

/** @param {string[]} ids */
function guardarFavoritos(ids) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(ids));
  } catch {
    // Modo privado o almacenamiento lleno: la página sigue funcionando, solo no se recuerda
  }
}

/**
 * Si la imagen estaba guardada la quita; si no, la agrega.
 * @param {string} id
 * @returns {boolean} true si quedó guardada
 */
export function alternarFavorito(id) {
  const ids = leerFavoritos();
  const nuevos = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  guardarFavoritos(nuevos);
  // Aviso para quien quiera enterarse (la página de favoritos se redibuja con esto)
  document.dispatchEvent(new CustomEvent("favoritos:cambio", { detail: nuevos }));
  return nuevos.includes(id);
}
