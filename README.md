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

## Qué problema resuelve
 
Quien explora imágenes astronómicas suele encontrar textos larguísimos sin jerarquía y fotos
pesadas que tardan en cargar, sobre todo en el celular. Bitácora Espacial muestra primero
miniaturas ligeras con la fecha, el centro y las palabras clave a la vista, y deja el detalle
completo para cuando se necesita.
 
## Captura del sitio
 
![Catálogo de Bitácora Espacial](docs/evidencias/capturas/catalogo-escritorio.png)
 
## Integrantes
 
| Nombre completo | Usuario de GitHub | Qué hizo |
| --- | --- | --- |
| HENRY VALENCIA LOPEZ | [Hvalencia0614](https://github.com/Hvalencia0614) | Páginas de contacto, acerca de y 404; mejoras de estilos; documentación |
| LISEHD ANGELICA ZARATE MARTINEZ | [lzaratem](https://github.com/lzaratem) | Conexión con la API, catálogo, buscador, filtro, paginación, favoritos y publicación |

## Rutas

| Ruta | Página |
| --- | --- |
| `/` | Inicio con imágenes destacadas |
| `/catalogo` | Catálogo con buscador, filtro, paginación y favoritos |
| `/catalogo/<id>` | Detalle de cada imagen |
| `/favoritos` | Imágenes guardadas |
| `/estados` | Referencia de los cuatro estados de la interfaz |
| `/contacto` | Formulario de contacto con validación |
| `/acerca-de` | Qué es el proyecto, el problema, las decisiones y el equipo |
| Cualquier otra | Página 404 |

## La API
Los datos vienen de la [API de imágenes de la NASA](https://images-api.nasa.gov)
(`images-api.nasa.gov`), pública y gratuita. De cada imagen se usan: título, descripción,
fecha, centro, palabras clave y miniatura.
Si la API no responde en 8 segundos o falla, el sitio usa los datos de prueba de
`src/data/datos-de-prueba.js` y sigue funcionando.

## JavaScript en el navegador
- **Buscador:** filtra mientras se escribe, sin distinguir mayúsculas ni tildes.
- **Filtro por centro** de la NASA, combinable con el buscador.
- **Paginación** de 3 imágenes por página, con conteo de resultados y estado vacío.
- **Favoritos** guardados en `localStorage` (clave `bitacora:favoritos`); sobreviven a una recarga.
- **Formulario de contacto** validado: los errores salen al enviar, con el foco en el primer
  campo con error. El envío es simulado: no se manda a ningún servidor.

## Comandos

| Comando | Qué hace |
| :-- | :-- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Construye el sitio en `./dist/` |
| `npm run preview` | Prueba el sitio construido, como quedará publicado |
| `npm run deploy` | Construye y publica en GitHub Pages (rama `gh-pages`), siempre desde `main` |

## Cómo se publica
 
El sitio se publica desde la rama `gh-pages`, que se genera con:
 
```bash
npm run deploy
```
 
Ese comando construye el sitio y sube la carpeta `dist/` a `gh-pages`. En `astro.config.mjs`
están `site` y `base`, necesarios porque el sitio vive en una subcarpeta de GitHub Pages.
`public/.nojekyll` evita que GitHub Pages ignore carpetas que empiezan por guion bajo.
 
En Windows, si da "Filename too long", correr antes en PowerShell:
`$env:CACHE_DIR = "$env:TEMP\ghp"`.
 
## Accesibilidad
 
- Se puede navegar solo con teclado, con foco visible.
- Enlace "Saltar al contenido" al inicio de cada página.
- Todos los campos tienen etiqueta; los errores se anuncian con `aria-invalid` y `role="alert"`.
- Los botones de favorito usan `aria-pressed`.
- Los títulos siguen un orden (`h1`, `h2`, `h3`) sin saltos.
- Las imágenes tienen texto alternativo.
 
## Rendimiento
 
Medido con Lighthouse en modo móvil, sobre el sitio publicado:
 
| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --- | --- | --- | --- | --- |
| Inicio | 100 | 96 | 100 | 100 |
| Catálogo | 98 | 97 | 100 | 100 |
| Detalle | 88 | 96 | 100 | 100 |
| Favoritos | 100 | 96 | 100 | 100 |
| Contacto | 100 | 96 | 100 | 100 |
| Acerca de | 100 | 95 | 100 | 100 |
 
Informes completos en [docs/evidencias](docs/evidencias/).
 
Medidas que ayudan: miniaturas en lugar de imágenes grandes, `loading="lazy"` en las tarjetas
que no se ven al cargar y `loading="eager"` en las tres primeras.
 
## Decisiones de diseño
 
- **Miniaturas ligeras:** el catálogo no descarga imágenes de alta resolución.
- **Descripciones cortas:** cada tarjeta recorta el texto a tres líneas.
- **Pensado para el celular:** el diseño parte de la pantalla pequeña.
- **Sitio sobrio:** colores oscuros y datos clave a la vista.
 
## Créditos
 
- Imágenes y metadatos: [API de imágenes de la NASA](https://images.nasa.gov). Este proyecto no
  está afiliado ni respaldado por la NASA.
- Proyecto académico de Programación IV, UNIAJC, 2026-2.

## Estructura

```text
src/
├── components/   catalogo/ (Card, CardGrid, Filtros, Paginacion…), layout/, ui/
├── data/         datos de prueba (red de seguridad si la API falla)
├── layouts/      Layout.astro
├── pages/        index, catalogo, catalogo/[id], favoritos, contacto, acerca-de, 404, estados
├── scripts/      favoritos.js (localStorage)
├── services/     api.js (todo lo que habla con la NASA)
└── styles/       variables.css, global.css

docs/             briefing, acta, wireframe, mockup, prototipo, guía de interfaz y evidencias
```
