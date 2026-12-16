# Créditos y licencias de Barro y Grano

Este documento recoge el **origen, la autoría y las condiciones de uso** de las fotografías, los iconos, los logotipos, el mapa y las tipografías de la web. Documentar el origen de un recurso no equivale a confirmar que todos sus usos estén autorizados, y no es asesoramiento legal: donde la conclusión depende de la ley o de las condiciones de un servicio, se deja como pendiente.

Las fuentes citadas se consultaron en diciembre de 2026 y pueden cambiar.

## 1. Resumen

| Recurso | Archivos | Origen | Licencia o condiciones | Estado de la comprobación |
|---|---|---|---|---|
| Fotografías | `photos/hero-desktop.webp`, `photos/img_inicio.webp`, `photos/nosotros-desktop.webp` | Tres fotografías de terceros, recortadas y recodificadas a WebP | CC0 (sin atribución obligatoria; autores citados por cortesía) | **Documentada** en las páginas de origen. **Pendiente** la revisión de la etiqueta CC0 del hero en Wikimedia Commons y los derechos de terceros sobre lo que aparece |
| Variantes móviles de la imagen principal | `photos/hero-mobile-1200.webp`, `photos/hero-mobile-1556.webp` | Se consideran derivadas de la foto del hero; el procedimiento no está documentado | CC0, heredada de la foto de origen | **Pendiente** de confirmar la derivación |
| Iconos | SVG en línea en el HTML (6 iconos) | Biblioteca Lucide 1.91.0 | ISC; hay que conservar los avisos (sección 4) | **Documentada y comprobada** en el `LICENSE` oficial |
| Logotipos y favicon | `logos/logo-barro-y-grano.png`, `logos/logov2-barro-y-grano.png`, `logos/favicon.png` | **Generados o adaptados con IA** | Sin licencia de terceros; condiciones de uso de las herramientas de IA | Condiciones de uso **revisadas** (diciembre de 2026): no exigen atribución pública. Titularidad y coincidencias con obras de terceros: **no verificables** |
| Mapa ilustrativo | `map/mapa-barro-y-grano.svg` | **Ilustración creada con asistencia de IA** | Sin licencia de terceros; condiciones de uso de las herramientas de IA; marcador adaptado de Lucide (ISC) | Condiciones de uso **revisadas** (diciembre de 2026), igual que arriba; el marcador, **comprobado** |
| Tipografías | `fonts/*.woff2` | Lora y Nunito | SIL Open Font License 1.1 (textos en `fonts/OFL-*.txt`) | **Licencia documentada.** **Pendiente** el origen exacto de los WOFF2 y, por tanto, el nombre reservado de Lora |

Todos los archivos están en `assets/images/` o `assets/fonts/`. Estados que se usan abajo: **declarado** (información que yo aporto, sin evidencia técnica adicional), **comprobado** (verificado en una fuente oficial) y **pendiente**.

## 2. Fotografías

Las tres fotografías proceden de bancos de imágenes con licencia CC0. CC0 no exige atribución, pero se reconoce aquí a cada autor. Las fotografías ilustran ambientes: **no son locales de Barro y Grano**, que es ficticio.

**Modificaciones documentadas** de `hero-desktop.webp`, `img_inicio.webp` y `nosotros-desktop.webp`: recorte, reducción de tamaño y conversión a WebP. Sin retoque de color ni de luminosidad (el oscurecimiento de la imagen principal es una capa CSS).

| Archivo | Uso | Autor | Página de origen | Licencia |
|---|---|---|---|---|
| `hero-desktop.webp` (2400×933 px) | Imagen principal de Inicio en escritorio | Drew Coffman | <https://commons.wikimedia.org/wiki/File:Empty_coffee_shop_interior_with_wooden_table_and_water_skis.jpg> (publicada originalmente en Unsplash en 2016) | CC0 1.0, según Wikimedia Commons |
| `hero-mobile-1200.webp` y `hero-mobile-1556.webp` | Imagen principal en pantallas de hasta 600 px | Drew Coffman (si, como se considera, derivan de la foto del hero) | Igual que la anterior | CC0 1.0, heredada de la foto de origen |
| `img_inicio.webp` (1120×840 px) | Presentación de Inicio | Bhuwan Bdr. Rokaha | <https://wordpress.org/photos/photo/639657ae1d/> (WordPress Photo Directory) | CC0 |
| `nosotros-desktop.webp` (1056×680 px) | Foto principal de Nosotros | Bijay Kumal | <https://wordpress.org/photos/photo/74069319ca/> (WordPress Photo Directory) | CC0 |

Texto de la licencia CC0 1.0: <https://creativecommons.org/publicdomain/zero/1.0/legalcode>. Condiciones de la fototeca de WordPress: <https://wordpress.org/photos/license/>.

**Límites**
- Los dos archivos `hero-mobile-*` se consideran versiones para pantallas pequeñas de la fotografía del hero, por su aspecto y por su nombre. El procedimiento exacto de recorte y recodificación no está documentado y la derivación no se ha confirmado.
- La etiqueta CC0 del archivo del hero en Wikimedia Commons no ha sido revisada por un revisor de Commons. Se apoya en que la foto se publicó en Unsplash en mayo de 2016 (antes del cambio de licencia de Unsplash de junio de 2017) y en capturas de la época en Internet Archive.
- CC0 no cubre derechos de terceros sobre lo que aparece (marcas, obras, decoración o propiedades). Esta documentación no afirma que no existan; en las tres fotografías principales, a tamaño real, no se distinguen personas identificables ni marcas legibles.
- Los tres archivos principales no contienen datos EXIF ni de ubicación; no se ha comprobado en las dos variantes móviles.

## 3. Logotipos, favicon y mapa

Estos recursos se generaron o adaptaron con herramientas de IA. Por eso se identifican aquí y no se presentan como creación manual.

| Archivo | Uso | Origen | Estado |
|---|---|---|---|
| `logos/logo-barro-y-grano.png` (594×623 px) | Logo de la cabecera (emblema principal) | Generado con IA | Declarado |
| `logos/logov2-barro-y-grano.png` (180×134 px) | Logo del pie | Adaptación del logo principal con IA (cambio de formato y de color para dar contraste sobre el fondo marrón), reducida de tamaño | Declarado |
| `logos/favicon.png` (64×64 px) | Favicon | Adaptación gráfica del logo principal: emblema simplificado y recoloreado con los colores del proyecto, procesado con un script de imagen | Declarado |
| `map/mapa-barro-y-grano.svg` | Mapa ilustrativo de Ubicación | Ilustración ficticia con geometría propia, generada con un script creado con asistencia de IA; el marcador está adaptado de dos iconos de Lucide (`map-pin` y `coffee`, licencia ISC) | Declarado |

- **Declarado:** el origen de los logotipos y del favicon es el que yo indico; los archivos activos no contienen metadatos que lo confirmen. No he usado imágenes, iconos ni logotipos de terceros como referencia.
- **Credenciales de contenido:** el SVG del mapa incluye credenciales de contenido (C2PA) incrustadas. Se conservan sin modificar. Su firma no se ha validado, y estas credenciales indican qué herramienta procesó el archivo, no su autoría ni su titularidad.
- **Mapa ficticio:** no representa ninguna ubicación real ni usa plantillas, capturas o datos de servicios cartográficos. La web lo presenta como imagen decorativa con el pie visible «Mapa y datos de ubicación ficticios. Proyecto de portfolio.».
- **Límites:** no se ha podido verificar de forma independiente que estos resultados no coincidan con obras o marcas de terceros, ni la titularidad o protección por derechos de autor de contenido generado con IA.

## 4. Iconos (Lucide)

Los seis iconos son SVG en línea de [Lucide](https://lucide.dev), versión 1.91.0 (commit `bc3f40176b3c9a1a1a926652a1c4de414d8d6356` del repositorio <https://github.com/lucide-icons/lucide>). Licencia ISC, © 2026 Lucide Icons and Contributors.

| Icono | Uso |
|---|---|
| `house`, `book-open-text`, `users-round`, `map-pin` | Navegación (Inicio, Carta, Nosotros, Ubicación), 30×30 px |
| `coffee`, `croissant` | Iconos decorativos del pie, 32×32 px (22×22 px en móvil) |

- **Modificaciones:** la geometría no se ha cambiado (comparada con los archivos oficiales). Se añadieron `aria-hidden="true"` y `focusable="false"`, y el tamaño y el color se controlan desde el CSS (`currentColor`).
- **Atribución:** la licencia no exige una mención visible, pero sí conservar el aviso de copyright y de permiso. Se incluyen aquí completos. El aviso MIT de Feather se conserva por precaución, porque `map-pin` y `coffee` constan en los metadatos oficiales con un contribuyente de ese proyecto; no implica que sea la licencia aplicable.

**Aviso ISC**

```text
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

**Aviso MIT** (de Feather, conservado por precaución)

```text
The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 5. Tipografías

| Familia | Autoría | Archivos en la web | Licencia |
|---|---|---|---|
| Lora | The Lora Project Authors (Cyreal) · <https://github.com/cyrealtype/Lora-Cyrillic> | `fonts/Lora-VariableFont_wght.woff2` | SIL OFL 1.1 · `fonts/OFL-Lora.txt` |
| Nunito | The Nunito Project Authors (Vernon Adams) · <https://github.com/googlefonts/nunito> | `fonts/Nunito-latin-v32.woff2` y `fonts/Nunito-latin-ext-v32.woff2` | SIL OFL 1.1 · `fonts/OFL-Nunito.txt` |

- `fonts/OFL-Lora.txt` y `fonts/OFL-Nunito.txt` son copias de los `OFL.txt` oficiales (distribución de <https://github.com/google/fonts>, `ofl/lora` y `ofl/nunito`), y se conservan junto a las fuentes. `fonts/FONTLOG-Lora.txt` es el FONTLOG oficial de Lora; su propio texto recomienda distribuirlo con la fuente, pero no es un requisito de la licencia.
- Resumen de la OFL 1.1 (no sustituye al texto): permite usar, estudiar, copiar, modificar y redistribuir las fuentes sin venderlas por sí solas, con el aviso de copyright y la licencia, y bajo la misma licencia. Los documentos creados con la fuente no quedan sujetos a ella. Texto oficial: <https://openfontlicense.org/open-font-license-official-text/>.
- **Origen de los WOFF2:** la web carga los archivos WOFF2 de la tabla. Sus nombres y la división de Nunito en *latin* y *latin-ext* son los de la distribución web de Google Fonts, pero **no tengo un registro que documente si son copias oficiales sin modificar o conversiones hechas durante el proyecto**. Comparados con los TTF oficiales: los dos WOFF2 de Nunito son subconjuntos (como los que sirve Google Fonts, sin nombre reservado), y el de Lora contiene el diseño completo, con las tablas de nombre, variación y composición idénticas byte a byte a las del TTF oficial. Los TTF oficiales no forman parte de la web.
- **Nombre reservado de Lora**, según el texto de `fonts/OFL-Lora.txt`:
  - Declara: *Copyright 2011 The Lora Project Authors (https://github.com/cyrealtype/Lora-Cyrillic), with Reserved Font Name "Lora".*
  - Define «Modified Version» como *"any derivative made by adding to, deleting, or substituting -- in part or in whole -- any of the components of the Original Version, by changing formats or by porting the Font Software to a new environment"*.
  - Y establece: *"No Modified Version of the Font Software may use the Reserved Font Name(s) unless explicit written permission is granted by the corresponding Copyright Holder. This restriction only applies to the primary font name as presented to the users."*
  - Dado que no está documentado si los WOFF2 son copias oficiales o conversiones, no puedo confirmar si les afecta esa restricción. La FAQ oficial de la OFL, consultada anteriormente y que no forma parte del archivo de licencia incluido, contempla una excepción para WOFF2 cuando solo cambia la compresión; no la he aplicado a este caso. **Queda pendiente**, sin conclusión jurídica.
  - El `OFL.txt` de Nunito no declara ningún nombre reservado.

## 6. Licencia del código

El código de Barro y Grano no tiene una licencia abierta: todos los derechos reservados, sin perjuicio de lo que permitan las condiciones de la plataforma donde se aloje el repositorio. Los recursos de terceros mantienen las condiciones descritas arriba.

## 7. Limitaciones conocidas

1. **WOFF2 y nombre reservado de Lora:** no hay registro que acredite si los WOFF2 son copias oficiales sin modificar o conversiones. Se conservan los textos de la licencia y los avisos de copyright junto a las fuentes y no se ha cambiado el nombre de la familia. No es una conclusión jurídica.
2. **Herramientas de IA:** las condiciones y políticas de uso consultadas en diciembre de 2026 no exigen una atribución pública concreta para los recursos de este proyecto. Alguna política habla de atribuir o indicar el uso de IA sin definir el alcance, y no es claro que se aplique a imágenes en un sitio web. Esta documentación identifica los recursos como generados o adaptados con IA y no los presenta como creación manual.
3. **Derechos de terceros** sobre lo que aparece en las fotografías y sobre los recursos generados con IA: no verificables.
4. **Licencia CC0 de la imagen principal:** etiqueta de Wikimedia Commons sin revisión de un revisor (ver sección 2).
5. **Credenciales de contenido del mapa:** firma no validada; se mantienen sin modificar.
6. **Variantes móviles del hero:** derivación de la foto del hero no confirmada documentalmente (ver sección 2).
7. **Licencia del código:** sin licencia abierta (sección 6).
