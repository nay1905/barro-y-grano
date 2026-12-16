# Sistema de diseño de Barro y Grano

Este documento describe el sistema visual **tal como está implementado** en `css/style.css`. No sustituye al diseño de Figma: recoge lo que hay en el código. Si el CSS cambia, conviene actualizarlo.

## 1. Concepto

Identidad **rústica, cálida y cercana**, pensada para un pequeño refugio donde tomar un café sin prisas:

- Paleta de marrones, terracota y crema, sin colores fríos ni saturados.
- Títulos con una tipografía con serifa (Lora) y texto en una sans-serif redondeada (Nunito).
- Fotografías cálidas, con un velo oscuro suave sobre la imagen principal.
- Composición sencilla, con pocos elementos por pantalla y mucho espacio libre.

## 2. Colores

Definidos como variables en `:root`.

| Variable | HEX | Uso |
|---|---|---|
| `--color-marron` | `#4A3328` | Títulos, navegación, logo y fondo del pie |
| `--color-terracota` | `#A76545` | Etiquetas de sección y contorno de foco |
| `--color-terracota-oscuro` | `#93593D` | Hover de los enlaces de navegación en escritorio |
| `--color-crema` | `#F3E8D8` | Fondo de la cabecera y del menú móvil, texto e iconos del pie |
| `--color-beige` | `#D8C2A5` | Hover y estado activo de la navegación, y fondo del aviso de proyecto |
| `--color-texto` | `#2E2925` | Texto de párrafos |
| `--color-blanco` | `#FFFFFF` | Fondo de página y texto sobre la imagen principal |

Otros valores: velo sobre la imagen principal `rgba(0, 0, 0, 0.58)` y el mapa, que lleva sus propios colores dentro del SVG (crema, beige, blanco, marrón y dos verdes suaves para parques y árboles).

### Contrastes

Calculados con la fórmula de contraste de WCAG a partir de los colores reales. No son una evaluación completa de WCAG.

| Combinación | Contraste | Dónde se usa |
|---|---|---|
| Texto principal sobre blanco | 14,38:1 | Párrafos y pie del mapa |
| Terracota sobre blanco | 4,57:1 | Etiquetas de sección |
| Terracota oscuro sobre crema | 4,64:1 | Hover de la navegación |
| Marrón sobre beige | 6,78:1 | Hover y activo de la navegación, y aviso de proyecto |
| Terracota sobre crema | 3,78:1 | Solo contorno de foco (elemento no textual) |

El texto blanco de la imagen principal, con el velo del 58 %, se midió sobre el renderizado real en varios anchos (320 a 1920 px, en Chromium) y queda por encima de 4,5:1. El resto del texto fijo medido en 375 y 1280 px queda en 4,57:1 o más.

## 3. Tipografías

Dos tipografías variables alojadas en `assets/fonts/`, en formato WOFF2 y declaradas con `@font-face` y `font-display: swap`.

| Familia | Archivos | Pesos declarados | Uso |
|---|---|---|---|
| Lora | `Lora-VariableFont_wght.woff2` | 400–700 | Logo y títulos (`h1` y `h2`) |
| Nunito | `Nunito-latin-v32.woff2` y `Nunito-latin-ext-v32.woff2` | 200–1000 | Texto, navegación, etiquetas, precios y `h3` |

- Nunito se divide en dos archivos con `unicode-range`: el navegador solo descarga el de caracteres latinos ampliados si la página los usa.
- Pilas de fuentes: `"Lora", Georgia, serif` y `"Nunito", Arial, sans-serif` (variables `--font-titulos` y `--font-texto`).
- Pesos usados: Lora 500 y 600; Nunito 400, 500, 600 y 700.
- Las cuatro páginas precargan Lora y Nunito (latin).

### Jerarquía tipográfica

| Elemento | Fuente | Escritorio | Móvil (≤ 900 px) | Peso |
|---|---|---|---|---|
| Logo de la cabecera | Lora | 32 px (26 px entre 901 y 1150 px) | 24 px | 500 |
| `h1` de la imagen principal | Lora | 52 px | 32 px | 600 |
| `h1` de Carta, Nosotros y Ubicación | Lora | 32 px | 28 px | 600 |
| `h2` de Inicio | Lora | 32 px | 28 px | 600 |
| `h2` de Ubicación | Lora | 28 px | 24 px | 600 |
| `h2` de Carta y de «Lo que nos define» | Lora | 26 px | 24 px | 600 |
| `h3` de valores | Nunito | 20 px | 18 px | 700 |
| `h3` de productos y precio | Nunito | 16 px | 15 px | 700 / 600 |
| `h3` de Dirección y Horario | Nunito | 16 px | 16 px | 700 |
| Subtítulo de la imagen principal | Nunito | 20 px | 16 px | 400 |
| Párrafo de Inicio | Nunito | 16 px, interlineado 1,8 | 16 px | 400 |
| Párrafos de Nosotros | Nunito | 16 px, interlineado 1,6 | 16 px, interlineado 1,7 | 400 |
| Descripción de valor | Nunito | 15 px | 14 px | 400 |
| Descripción de producto | Nunito | 14 px | 14 px | 400 |
| Subtítulo de Carta y Ubicación | Nunito | 16 px | 14 px | 400 |
| Datos de Ubicación | Nunito | 15 px | 15 px | 400 |
| Enlaces de navegación | Nunito | 16 px | 16 px | 500 |
| Etiquetas de sección | Nunito | 13–14 px, espaciado de letras | igual | 600 |
| Aviso de proyecto | Nunito | 14 px | 14 px | 600 |
| Texto del logo del pie | Lora | 18 px | 16 px | 500 |
| Copyright | Nunito | 14 px | 11 px | 500 |
| Pie del mapa | Nunito | 14 px | 14 px | 400 |

## 4. Maquetación y espaciado

- Contenido centrado con `width: min(1120px, 100% - 80px)`. En móvil ocupa todo el ancho con márgenes laterales de 20 px.
- Cabecera: altura mínima de 100 px y márgenes laterales de 70 px (24 px entre 901 y 1150 px; 70 px de alto y 16 px de margen en móvil).
- Imagen principal: 560 px de alto en escritorio y 360 px en móvil, con `background-size: cover`.
- Separaciones entre columnas: 64 px (Inicio y Nosotros), 48 px (Ubicación y valores) y 100 px (categorías de Carta). En móvil, las rejillas pasan a una columna con separaciones de 28 a 36 px.
- Imágenes de contenido con proporción 4:3, `object-fit: cover` y esquinas de 8 px.

## 5. Componentes

### Aviso de proyecto
Franja beige encima de la navegación, en las cuatro páginas, con el texto «Cafetería ficticia · Proyecto de portfolio».

### Enlace para saltar al contenido
Oculto fuera de pantalla hasta que recibe el foco; entonces aparece arriba a la izquierda, con fondo marrón y texto crema, y lleva al `main`.

### Cabecera y navegación
- Fondo crema. Logo (imagen de 100×100 px y el nombre en Lora) a la izquierda y cuatro enlaces a la derecha, cada uno con un icono de 30×30 px (SVG en línea de Lucide con `stroke="currentColor"`) y el texto en marrón.
- Los enlaces tienen `padding: 8px 12px` y esquinas de 6 px.
- La página actual lleva `aria-current="page"` y su texto va subrayado (2 px).

### Menú móvil (≤ 900 px)
- Es un `<details>` con un `<summary>` como botón. El botón mide 44×44 px y sus tres barras (18×2 px) se convierten en una X cuando el menú está abierto.
- Al abrirse, la lista ocupa el ancho de la pantalla bajo la cabecera, con fondo crema. Cada enlace es una tarjeta de 44 px de alto como mínimo, con borde marrón semitransparente, esquinas de 8 px y una sombra baja.
- Se cierra con el botón, con Escape (el foco vuelve al botón) o al pulsar fuera.
- En escritorio, si el navegador admite `::details-content`, el botón se oculta y los enlaces se muestran siempre; si no lo admite, el botón sigue visible y el menú funciona como desplegable.

### Imagen principal (Inicio)
Foto de fondo con un velo negro al 58 % y título y subtítulo en blanco, centrados (ancho máximo de 900 px). Hasta 600 px de ancho se usa una versión recortada y más ligera (`hero-mobile-1200.webp`, y `hero-mobile-1556.webp` para pantallas de más densidad).

### Presentación (Inicio)
Imagen al 50 % y bloque de texto centrado con etiqueta, título y párrafo.

### Valores (Nosotros)
Tres tarjetas de texto en una rejilla de tres columnas (una en móvil), cada una con `h3` y descripción.

### Producto de la carta
Título, línea de puntos y precio en una sola fila, con la descripción debajo. La línea de puntos es decorativa (`aria-hidden="true"`).

### Mapa de Ubicación
`figure` con el mapa ilustrativo (SVG, decorativo, `alt=""`) y un pie visible: «Mapa y datos de ubicación ficticios. Proyecto de portfolio.». Proporción 4:3 y esquinas de 8 px.

### Identidad gráfica
- **Logo de la cabecera** (`logo-barro-y-grano.png`): 594×623 px, que se muestra a 100×100 px (80 px entre 901 y 1150 px y 70 px hasta 900 px). Va dentro de un enlace con texto, por eso lleva `alt=""`.
- **Logo del pie** (`logov2-barro-y-grano.png`): 180×134 px, que se muestra a 60×54 px (40×36 px hasta 900 px). Decorativo, con `alt=""`.
- **Favicon** (`favicon.png`): 64×64 px, marrón sobre crema.

### Pie de página
Fondo marrón con tres columnas: logo y nombre, copyright centrado y dos iconos decorativos de Lucide (`coffee` y `croissant`, de 32×32 px en crema). En móvil pasa a dos filas con logo de 40×36 px e iconos de 22×22 px. Los iconos no son enlaces, no reciben foco y están ocultos a los lectores de pantalla.

## 6. Estados interactivos

| Elemento | Hover | Foco (`:focus-visible`) | Activo |
|---|---|---|---|
| Enlace de navegación (escritorio) | Texto en terracota oscuro y `translateY(-2px)` | Contorno de 2 px terracota, separación de 3 px | Texto marrón y fondo beige |
| Tarjeta del menú móvil | Fondo beige, sombra algo mayor y `translateY(-1px)` | Fondo beige y contorno de 2 px terracota | Fondo beige y sombra mínima |
| Botón del menú | Sin cambio | Contorno de 2 px terracota | Sin estilo propio |
| Enlace para saltar al contenido | — | Aparece con contorno de 2 px terracota | — |
| Logo de la cabecera | Sin cambio | Anillo de foco por defecto del navegador | Sin cambio |

- Los efectos de hover solo se aplican en dispositivos con puntero (`@media (hover: hover)`).
- Las transiciones duran 0,2 s (0,25 s las barras del botón).
- Con `prefers-reduced-motion: reduce` se desactivan las transiciones del menú y los desplazamientos de hover.

## 7. Responsive

| Rango | Cambios principales |
|---|---|
| Escritorio (≥ 1151 px) | Cabecera con márgenes de 70 px, navegación de hasta 800 px y contenido de 1120 px como máximo |
| Intermedio (901–1150 px) | Márgenes de 24 px, logo de 26 px con imagen de 80 px y navegación más estrecha |
| Móvil (≤ 900 px) | Menú desplegable, imagen principal de 360 px, rejillas de una columna, textos algo menores y pie en dos filas |
| Pantallas pequeñas (≤ 600 px) | Versión móvil de la imagen principal |

El texto del logo no se parte en dos líneas en escritorio (`white-space: nowrap`); en móvil puede ajustarse para evitar desbordes.

## 8. Accesibilidad

- Contrastes de texto revisados (sección 2), sin afirmar conformidad completa con WCAG.
- Foco visible en enlaces y en el botón del menú, enlace para saltar al contenido y orden de tabulación lógico.
- Menú operable con teclado (Enter, Espacio y Escape).
- Estructura con `header`, `nav`, `main` y `footer`, un solo `h1` por página y `aria-current` en la página actual.
- Imágenes con texto alternativo; las decorativas (logos junto a texto, mapa, iconos) están ocultas a los lectores de pantalla.
- Objetivos táctiles de 44 px en el menú móvil.
- Respeto a `prefers-reduced-motion`. Con colores forzados, las barras del botón del menú toman el color de texto del sistema.
- No se han probado lectores de pantalla (ver `TESTING-GUIDE.md`).

## 9. Decisiones de diseño

- **Un único CSS y un único script**, sin versiones por página.
- **Terracota oscuro solo en el hover**, para llegar a un contraste de 4,5:1 sin perder la calidez de la paleta.
- **Velo del 58 % en la imagen principal**, para que el texto blanco tenga buen contraste sobre la foto.
- **Menú móvil con tarjetas**, para que cada destino sea un objetivo táctil grande.
- **Menú con elementos nativos** (`details` y `summary`), para que funcione aunque el script no cargue.
- **Fuentes alojadas en el proyecto**, con precarga de Lora y Nunito (latin).
- **Iconos SVG en línea**, que cambian de color junto con el texto.
- **Imágenes ajustadas a su uso**: fotografías en WebP, logos reducidos y una versión móvil de la imagen principal.
