# Guía de pruebas de Barro y Grano

Esta guía resume **qué se ha comprobado, cómo, con qué límites y qué falta**, y explica cómo repetir las comprobaciones. No es una auditoría completa ni una certificación: un resultado correcto aquí no equivale a conformidad con WCAG ni a un rendimiento validado en producción.

Para no dar por hecho más de lo comprobado, cada resultado indica sobre qué versión se obtuvo:

- **Versión definitiva:** comprobado sobre los archivos actuales del proyecto (o sobre archivos idénticos a ellos, salvo que se indique otra cosa).
- **Histórico:** comprobado sobre versiones anteriores (antes del menú nativo, de las fuentes WOFF2 o de la corrección del foco) y no repetido. Sirve de referencia, no demuestra el estado actual.
- **No realizada:** no debe darse por hecha.

## 1. Entorno

- **Servidor:** web servida en local (`http://127.0.0.1:5500/`). Las pruebas son en local y, salvo la carga con red limitada (Slow 4G) de la revisión manual (3.6), sin limitación de red.
- **Web publicada:** el 16/12/2026 se hizo una pasada de comprobaciones sobre <https://nay1905.github.io/barro-y-grano/> (GitHub Pages), descrita en 3.8, con un navegador automatizado cuya versión no se registró.
- **Navegadores:** Chrome 159, Firefox 162 y WebKit 27.2 (el motor de Safari, no Safari real), controlados con automatización de navegador, más una revisión manual en Chrome.
- **Teclado:** en Chrome y Firefox las pulsaciones de Tab las envía la herramienta de automatización, no un teclado físico. En WebKit la herramienta no mueve el foco con Tab, así que allí se usó foco programático (`.focus()`).
- **Sistema:** Windows.
- **Pruebas automáticas:** son scripts puntuales que no se guardan en el proyecto, que no contiene pruebas automatizadas. Para repetirlas hay que seguir la lista manual de la sección 5.
- **Mediciones:** los contrastes se calcularon con la fórmula de WCAG a partir de los colores reales, y la estabilidad visual con `PerformanceObserver` (`layout-shift`).

## 2. Resumen

| Área | Estado | Sobre la versión definitiva |
|---|---|---|
| Rutas, enlaces y recursos | Realizada | Parcial: ver 3.1 |
| Consola y errores de red | Realizada | Sí: Inicio en los tres motores; las cuatro páginas en Chrome |
| Responsive de 320 a 1920 px | Realizada | Parcial: ver 3.2 |
| Menú de navegación y teclado | Parcial | Parcial: ver 3.4 |
| Accesibilidad básica | Parcial | Parcial: ver 3.5 |
| Carga de fuentes e imágenes | Realizada | Parcial: ver 3.3 |
| Estabilidad visual | Parcial | Solo revisión manual: ver 3.6 |
| Navegación sin JavaScript | Parcial | Web publicada, en un iframe sin permiso de scripts: ver 3.8 |
| Safari real, dispositivos físicos, lectores de pantalla | **No realizada** | — |
| Validador W3C de HTML y CSS | Realizada | Web publicada: HTML 0 mensajes y CSS con 1 error del validador (ver 3.8). El HTML no se revalidó tras añadir canonical y Open Graph |
| Lighthouse y axe | **No realizada** | — |
| Web publicada: HTTPS, cabeceras y carga | Parcial | Una sola pasada (ver 3.8) |
| Rendimiento con herramientas dedicadas o datos de usuarios reales | **No realizada** | — |

## 3. Qué se ha comprobado

### 3.1 Páginas, rutas y consola
- **Versión definitiva:**
  - Inicio carga sin errores ni avisos de consola en Chrome, Firefox y WebKit.
  - Las cuatro páginas cargan sin errores de consola, sin desbordamiento horizontal y con los enlaces entre ellas correctos en Chrome (390 y 1280 px). Esta comprobación se hizo con los HTML y el CSS actuales y el script anterior a la corrección del foco (ver 3.4).
  - `aria-current="page"` marca solo la página actual en las cuatro páginas (Chrome).
- **Histórico:** recuento de las URLs locales de enlaces, CSS, JS, imágenes y fuentes (todas con respuesta 200) y búsqueda de rutas antiguas en el código, hechos antes de las últimas modificaciones.

### 3.2 Responsive
- **Versión definitiva:**
  - Chrome: las cuatro páginas a 390 y 1280 px, y Inicio a 900 y 901 px (cambio de breakpoint). Sin desbordamiento horizontal.
  - Firefox y WebKit: solo Inicio, a 390 y 1280 px (y a 900 y 901 px para el foco, ver 3.4). Geometría del menú abierto y cerrado idéntica a la de Chrome. Las otras tres páginas no se probaron en estos motores.
- **Histórico:** las cuatro páginas en Chrome a 320, 375, 768, 899, 900, 901, 1024, 1280 y 1920 px, y un barrido del logo de 1 en 1 px entre 320 y 1920 px (el nombre no se partía en escritorio ni había desbordamiento). No se ha repetido con la versión definitiva.

### 3.3 Fuentes e imágenes
- **Versión definitiva:**
  - Las cuatro páginas precargan Lora y Nunito (latin) y declaran `font-display: swap`.
  - En Inicio se descargan dos archivos de fuente y el script en Chrome, Firefox y WebKit.
- **Histórico:** regresión visual al sustituir las fotografías por WebP (cuatro páginas por nueve anchos en Chrome, sin cambios de maquetación atribuibles) y comparaciones de carga de las fuentes anteriores. La compatibilidad de WebP en Safari real no está verificada.
- La versión móvil de la imagen principal (hasta 600 px) no se ha medido en rendimiento real.

### 3.4 Menú y teclado
- **Versión definitiva** (Inicio, tres motores salvo que se indique):
  - **Abrir y cerrar:** el botón abre y cierra el menú; Escape lo cierra y deja el foco en el botón; un clic fuera lo cierra. Enter en Chrome; Enter y Espacio en Firefox y WebKit.
  - **Cambio de breakpoint** (900 ↔ 901 px, con el script corregido): al pasar a móvil con un enlace del menú enfocado, el foco pasa al botón; al pasar a escritorio, el foco se conserva en el enlace. Hecho con automatización en Chrome y Firefox, y con foco programático en WebKit. **No comprobado a mano.**
  - **Casos aceptados:** si el botón tiene el foco y se pasa a escritorio, el botón desaparece y el foco pasa al documento. Si el foco no está en el menú (por ejemplo, en el enlace para saltar al contenido), cruzar el breakpoint no lo mueve.
  - **Tabulación:** en Firefox, Tab llega al primer enlace del menú, y el enlace para saltar al contenido lleva al `main`. En Chrome, a 901 px, Tab alcanza los enlaces. El foco real del enlace para saltar al contenido no se comprobó en Chrome ni en WebKit.
  - **Revisión manual en Chrome (móvil, 390×844):** abrir, cerrar y cerrar con un clic fuera funcionan.
- **Histórico:** el recorrido completo de Tab con el menú abierto (logo, botón y enlaces) y la salida sin trampas de foco se comprobaron en una versión anterior del menú y en un prototipo; no se han repetido con la versión definitiva. El foco visible de los elementos enfocables se comprobó en Chrome con versiones anteriores.
- **No concluyente:** la navegación real con teclado en WebKit.

### 3.5 Accesibilidad básica (medida, no auditoría completa)
- **Versión definitiva (por lectura del código):** idioma `es`, un solo `h1` por página, jerarquía de encabezados correcta, landmarks `header`, `nav`, `main` y `footer`, imágenes con `alt` (las decorativas con `alt=""`), iconos ocultos a los lectores de pantalla, botón del menú de 44×44 px y enlaces del menú móvil de 44 px de alto como mínimo.
- **Histórico:** contraste del texto fijo medido en 375 y 1280 px (4,57:1 o más; detalle en `DESIGN-SYSTEM.md`), y colores forzados solo emulados en Chrome, no con el modo de alto contraste real de Windows.
- No se afirma conformidad con WCAG.

### 3.6 Carga y estabilidad visual
- **Versión definitiva, revisión manual en Chrome**, en escritorio y en modo móvil (390×844):
  - Sin destello del contenido al recargar, sin desplazamiento horizontal de las letras ni vertical del contenido.
  - Sin destello del menú con carga normal, sin caché y con red limitada (Slow 4G).
  - Queda un destello muy leve de la imagen principal al cargar sin caché en móvil. Lo considero una limitación menor y no he determinado su causa.
- **Histórico:** mediciones de CLS y del cambio de tamaño del logo y del título al cargar, antes de la precarga de las fuentes y de las fuentes WOFF2.
- No se han medido FCP, LCP ni CLS reales sobre la versión definitiva.

### 3.7 Seguridad básica (lectura del código)
- **Versión definitiva:** sin formularios ni campos de entrada, sin `iframe`, sin scripts en línea ni de terceros y sin enlaces `mailto:` o `tel:`. `main.js` no usa `innerHTML`, `eval`, peticiones de red, cookies ni almacenamiento.
- **Histórico:** revisión manual de claves y datos personales en el código, hecha antes de las últimas modificaciones y sin herramienta de detección de secretos.

### 3.8 Web publicada (16/12/2026)
Una sola pasada sobre <https://nay1905.github.io/barro-y-grano/>, con un navegador automatizado. Es parcial: no sustituye a una auditoría ni a datos de usuarios reales.

- **Páginas y recursos (realizada):** las cuatro páginas responden 200 y los 18 archivos que referencian (páginas, CSS, JS, tres WOFF2, tres imágenes de marca, cinco fotografías y el SVG del mapa) también. No hay peticiones a terceros. Sin errores de consola de la web; los únicos 404 fueron dos peticiones de prueba a URL inexistentes.
- **HTTPS y cabeceras (realizada):** `http://` redirige a `https://`. Se observan HSTS (`max-age=31556952`), compresión gzip y `cache-control: max-age=600`. No se observan CSP ni `X-Frame-Options`; GitHub Pages no permite configurar cabeceras propias.
- **Sin JavaScript (parcial):** las cuatro páginas, a 390 y 1280 px, cargadas en un iframe sin permiso de scripts. Muestran el contenido y los cuatro enlaces del menú, y el `<details>` se abre al activar el `summary`. La activación se hizo por programa, no con teclado ni en un navegador real con JavaScript desactivado.
- **Validación (realizada, con matices):** el validador de HTML del W3C (Nu) no dio mensajes en las cuatro páginas. El validador de CSS del W3C marcó **1 error**: no reconoce `image-set()` como valor de `background-image` (el que carga la imagen principal en móvil, línea 340), y 9 avisos informativos (variables CSS y dos prefijos de proveedor). La validación de HTML se hizo antes de añadir canonical y Open Graph, y esa versión final no se ha vuelto a validar.
- **Responsive (parcial):** a 390 y 1280 px, en las cuatro páginas, sin desbordamiento horizontal ni imágenes rotas; el botón del menú aparece a 390 px y desaparece a 1280 px. Se midió con iframes de ese ancho, no con ventanas reales.
- **Rendimiento orientativo (puntual):** en una carga sin caché de Inicio, el primer byte llegó a los 178 ms, `DOMContentLoaded` a los 215 ms y la carga completa a los 383 ms, desde el equipo y la red de la autora. Es una medición única. El peso transferido, FCP y LCP no se midieron de forma fiable. El CLS fue 0 en una carga de Ubicación con caché, lectura no concluyente.
- **Metadatos y README (realizada):** cada página tiene un `canonical` y `og:url` iguales a su URL definitiva y `og:title` igual a su `<title>`, con seis etiquetas Open Graph y sin `og:image`. El README de GitHub enlaza la web y la da por publicada. No se probaron las vistas previas en servicios externos.

## 4. Limitaciones y pruebas pendientes

**Limitaciones de lo hecho**
- Solo un sistema (Windows), un servidor local y una pasada puntual en producción; los resultados de WebKit no equivalen a Safari real.
- Firefox y WebKit se probaron solo en Inicio.
- Las mediciones de contraste y de estabilidad visual son propias y no sustituyen a herramientas dedicadas.
- Las pruebas de texto ampliado, espaciado de texto y colores forzados no se han repetido tras los últimos cambios del proyecto.

**No realizadas**
- Navegación sin JavaScript en un navegador real con JavaScript desactivado o con `main.js` bloqueado (solo se hizo en un iframe sin scripts, ver 3.8).
- Safari real (macOS e iOS), Chrome en Android y otros dispositivos físicos.
- Lectores de pantalla (NVDA, VoiceOver, TalkBack), sobre todo con el menú `details`/`summary`.
- Un navegador sin soporte de `::details-content`.
- Zoom al 200 % y al 400 % con la versión final.
- Comprobación manual del cambio de breakpoint con el foco en un enlace.
- Lighthouse y axe, y la revalidación del HTML tras añadir canonical y Open Graph.
- Rendimiento y estabilidad visual en la web publicada con herramientas dedicadas o datos de usuarios reales (solo hay una medición puntual, ver 3.8), y cabeceras de seguridad adicionales.
- Apertura con doble clic (`file://`).

## 5. Cómo repetir las pruebas manualmente

Con la web servida en local (por ejemplo, en `http://127.0.0.1:5500/`) y Chrome o Edge abiertos:

1. **Consola y red:** abre las herramientas de desarrollo (F12). En **Console** no debe haber errores ni avisos. En **Network**, recarga con «Disable cache» y comprueba que no hay respuestas 4xx.
2. **Imágenes y fuentes:** en **Network**, filtra por *Img* y *Font*. Todo debe dar 200 y cada fuente debe aparecer una sola vez por página.
3. **Responsive:** activa el modo dispositivo (Ctrl+Mayús+M) y revisa 320, 375, 768, 900, 901, 1024, 1280 y 1920 px en las cuatro páginas. No debe haber scroll horizontal.
4. **Menú móvil (≤ 900 px):** ábrelo y ciérralo con el botón, con Escape (el foco vuelve al botón) y pulsando fuera. Con el menú abierto, Tab desde el botón debe llegar a los enlaces.
5. **Cambio de tamaño:** con el menú abierto y un enlace enfocado, ensancha la ventana por encima de 900 px; el foco no debe perderse. Después, con el foco en un enlace en escritorio, estrecha la ventana por debajo de 901 px; el foco debe pasar al botón.
6. **Teclado en escritorio:** recorre cada página con Tab; el orden debe ser lógico, el foco debe verse siempre y el enlace para saltar al contenido debe llevar a `main`.
7. **Navegación:** pulsa cada enlace y el logo; comprueba la ruta, el título de la pestaña y `aria-current="page"` en la página actual (pestaña *Elements*).
8. **Estados:** pasa el ratón y mantén pulsado cada enlace y las tarjetas del menú móvil para comprobar hover y activo.
9. **Sin JavaScript:** en las herramientas de desarrollo, desactiva JavaScript o bloquea `main.js`, recarga y comprueba que el menú móvil sigue abriéndose y los enlaces siguen disponibles.
10. **Otros navegadores:** repite los pasos 3, 4 y 6 en Firefox y, si puedes, en Safari y en un móvil real.
11. **Contraste y rendimiento:** en **Elements**, selecciona un texto y consulta la ayuda de contraste. En **Lighthouse** se pueden medir accesibilidad básica y CLS; no se han usado en este proyecto.
