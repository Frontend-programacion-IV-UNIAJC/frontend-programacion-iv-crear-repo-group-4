# 06 · Guía de interfaz
 
Todo sale de `src/styles/variables.css`. Tema oscuro, sobrio e institucional.
 
## Color
 
| Variable | Valor | Uso |
| --- | --- | --- |
| `--color-marca` | #3d4bff | Botones primarios y elementos activos |
| `--color-marca-oscuro` | #2c38d6 | Hover de botones primarios |
| `--color-marca-suave` | #1b1e3d | Fondos de marca y avisos |
| `--color-sobre-marca` | #ffffff | Texto sobre fondos de marca |
| `--color-enlace` | #5b9cf5 | Enlaces |
| `--color-texto` | #ffffff | Texto principal |
| `--color-texto-suave` | #b5b5b5 | Texto secundario |
| `--color-fondo` | #232323 | Fondo de la página |
| `--color-error` | #ff5c5c | Errores |
| `--color-exito` | #2ecc71 | Confirmaciones |
 
## Tipografía
 
- Títulos: `--fuente` (Iowan Old Style, Palatino, Georgia, serif).
- Texto: `--fuente-texto` (fuente del sistema).
- Escala: xs 0.75rem · s 0.875rem · base 1rem · m 1.125rem · l 1.5rem · xl 2rem · xxl 2.75rem.
 
## Espaciado y forma
 
- Espaciado: de `--esp-1` (0.25rem) a `--esp-7` (4.5rem).
- Radios: s 8px · m 14px · l 22px · píldora 999px.
 
## Componentes
 
Boton, Etiqueta, Estado (vacío y error), Esqueleto, Card, CardGrid, BarraDeBusqueda, Filtros,
Paginacion, Header y Footer. Están en `src/components/`.
 
## Estados
 
Cargando (esqueleto), sin resultados, vacío (favoritos sin imágenes) y error.
Referencia visual en la ruta `/estados`.
 
## Accesibilidad
 
Foco visible, enlace "Saltar al contenido", `aria-pressed` en los botones de guardar,
etiquetas en todos los campos y contraste revisado con Lighthouse.