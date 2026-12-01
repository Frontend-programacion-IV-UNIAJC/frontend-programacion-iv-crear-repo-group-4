# Bitácora Espacial · Archivo NASA

Buscador de imágenes astronómicas de la NASA con carga optimizada de medios y
truncado de metadatos en el frontend.

**Grupo 8** · Henry Valencia · Lisehd Zarate · Programación IV, UNIAJC, 2026-2

- Sitio publicado: https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-4/
- Catálogo: https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-4/catalogo
- Favoritos: https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-4/favoritos
- Datos: [API de imágenes de la NASA](https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf) (`images-api.nasa.gov`)

## Qué se puede hacer en el catálogo

| Qué se puede buscar | Qué filtros hay | Qué se guarda en favoritos |
| --- | --- | --- |
| Texto libre sobre el **título**, las **palabras clave** (keywords) y el **centro** de cada imagen. Sin importar mayúsculas ni tildes, mientras se escribe | **Centro de la NASA** (JPL, GSFC, MSFC…) con el desplegable "Centro: Todos", como en el mockup. Se combina con el buscador | El **id** de cada imagen marcada con el corazón (en la tarjeta o con "♡ Guardar" en el detalle), en el `localStorage` del navegador con la clave `bitacora:favoritos` |

- **Paginación:** 3 imágenes por página (una fila del mockup), con números, Anterior y Siguiente. Al buscar o filtrar vuelve a la página 1; con una sola página se esconde.
- **Conteo y estado vacío:** el conteo cambia con cada búsqueda; sin resultados aparece el estado vacío con "Ver todas las imágenes", que limpia todo.
- **Favoritos:** sobreviven a una recarga; en `/favoritos` se ven solo las guardadas y quitar una la esconde sin recargar.

## Rutas

| Ruta | Página |
| --- | --- |
| `/` | Inicio con imágenes destacadas |
| `/catalogo` | Catálogo con buscador, filtro, paginación y favoritos |
| `/catalogo/<id>` | Detalle de cada imagen |
| `/favoritos` | Imágenes guardadas |
| `/estados` | Referencia de los cuatro estados de la interfaz |

## Comandos

| Comando | Qué hace |
| :-- | :-- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Construye el sitio en `./dist/` |
| `npm run preview` | Prueba el sitio construido, como quedará publicado |
| `npm run deploy` | Construye y publica en GitHub Pages (rama `gh-pages`), siempre desde `main` |

## Estructura

```text
src/
├── components/   catalogo/ (Card, CardGrid, Filtros, Paginacion…), layout/, ui/
├── data/         datos de prueba (red de seguridad si la API falla)
├── layouts/      Layout.astro
├── pages/        index, catalogo, catalogo/[id], favoritos, estados
├── scripts/      favoritos.js (localStorage)
├── services/     api.js (todo lo que habla con la NASA)
└── styles/       variables.css, global.css
docs/             briefing, acta y wireframes
```
