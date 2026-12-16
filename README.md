# Barro y Grano

Web de presentación de una cafetería **ficticia** que diseñé como proyecto de aprendizaje y para mi portfolio. Está hecha con **HTML, CSS y JavaScript**, sin frameworks, librerías ni proceso de compilación, y el diseño de partida está en Figma (versiones de escritorio y móvil).

**Ver la web:** <https://nay1905.github.io/barro-y-grano/> (publicada con GitHub Pages).

> **Proyecto ficticio.** Barro y Grano no es un negocio real. La dirección, el horario, los precios, la carta y el mapa son datos de demostración, y las fotografías ilustran ambientes que no corresponden a ningún local de la marca.

## Qué incluye

| Página | Archivo | Contenido |
|---|---|---|
| Inicio | `index.html` | Mensaje de bienvenida con imagen principal y una presentación breve |
| Carta | `pages/carta.html` | Cafés y dulces, con descripción y precio |
| Nosotros | `pages/nosotros.html` | Presentación del local y tres valores: cercanía, calidad y tranquilidad |
| Ubicación | `pages/ubicacion.html` | Dirección y horario ficticios, con un mapa ilustrativo |

## Tecnologías

- **HTML5** semántico (`header`, `nav`, `main`, `section`, `article`, `footer`).
- **CSS3** en una sola hoja: variables CSS, Flexbox, Grid y media queries.
- **JavaScript** sin dependencias (`js/main.js`) para mejorar el menú de navegación.
- **Tipografías** Lora (títulos) y Nunito (texto), alojadas en el propio proyecto.
- **Figma** para el diseño y **Visual Studio Code** para el desarrollo.

## Decisiones de diseño y desarrollo

- **Menú móvil con `<details>` y `<summary>`.** Es un elemento nativo: se abre y se cierra sin JavaScript. El script solo añade mejoras: cerrar con Escape o al pulsar fuera, cerrar al cambiar entre móvil y escritorio, y devolver el foco al botón cuando hace falta.
- **Una sola hoja de estilos y un solo script.** El sitio es pequeño y así es más fácil de mantener.
- **Tipografías alojadas localmente en WOFF2**, con `font-display: swap` y precarga de Lora y de Nunito (latin), para evitar peticiones a servicios externos y reducir el cambio de tipografía al cargar.
- **Imagen principal adaptada al móvil.** En pantallas de hasta 600 px se carga una versión recortada y más ligera.
- **Iconos SVG en línea** (Lucide). Heredan el color del texto y no añaden peticiones de red.
- **Fotografías en WebP**, ajustadas a su tamaño de uso.
- **Accesibilidad básica:** enlace para saltar al contenido, foco visible, página actual marcada con `aria-current`, textos alternativos, respeto a `prefers-reduced-motion` y contrastes revisados. No he hecho una auditoría completa de accesibilidad.
- **Transparencia sobre el contenido:** un aviso fijo en la cabecera, el pie de cada página y el pie del mapa indican que se trata de un proyecto ficticio.

## Qué he practicado

- Pasar un diseño de Figma a una web con estructura semántica.
- Maquetación responsive con Flexbox, Grid y media queries.
- Un menú accesible con elementos nativos, con JavaScript solo como mejora.
- Accesibilidad básica: contraste, teclado, foco y textos alternativos.
- Optimización de imágenes y fuentes, y revisión de cómo afectan a la carga.
- Pruebas manuales y automáticas en varios navegadores.
- Documentar recursos de terceros, licencias y atribuciones.

## Cómo verlo en local

Es una web estática: basta con servir la carpeta del proyecto con un servidor local y abrir `index.html` desde él. Abrir los archivos directamente con doble clic (`file://`) no lo he comprobado.

## Estructura

```text
Barro y Grano/
├── index.html
├── pages/
│   ├── carta.html
│   ├── nosotros.html
│   └── ubicacion.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── fonts/        Lora y Nunito (WOFF2) y sus licencias
│   └── images/
│       ├── photos/   fotografías de Inicio, Nosotros y la imagen principal (escritorio y móvil)
│       ├── logos/    logotipos y favicon
│       └── map/      mapa ilustrativo (SVG)
├── docs/
│   ├── ASSET-CREDITS.md
│   ├── DESIGN-SYSTEM.md
│   └── TESTING-GUIDE.md
├── .gitattributes
├── .gitignore
└── README.md
```

## Documentación

- [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md): colores, tipografías, componentes y criterios responsive.
- [`docs/TESTING-GUIDE.md`](docs/TESTING-GUIDE.md): qué se ha comprobado, qué no y cómo repetirlo.
- [`docs/ASSET-CREDITS.md`](docs/ASSET-CREDITS.md): origen, autoría, licencias y atribuciones de fotografías, iconos, logotipos, mapa y tipografías.

## Créditos

Proyecto personal de aprendizaje realizado con asistencia de herramientas de inteligencia artificial.

La procedencia, autoría y licencias de los recursos gráficos, fotografías, iconos y tipografías se recogen en [`docs/ASSET-CREDITS.md`](docs/ASSET-CREDITS.md).

## Estado

El desarrollo de las cuatro páginas está terminado y la web está **publicada** en <https://nay1905.github.io/barro-y-grano/>. Las comprobaciones que no se han realizado están en la guía de pruebas, y las limitaciones conocidas, en los créditos.

## Licencia

El código del proyecto no tiene una licencia abierta: todos los derechos reservados, sin perjuicio de lo que permitan las condiciones de la plataforma donde se aloje el repositorio. Los recursos de terceros mantienen sus propias licencias (ver los créditos).
