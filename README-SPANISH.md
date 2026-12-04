# Directorio de Canales de YouTube - Geometry Dash

> **Read this in English:** [README.md](README.md).

Aplicación web de una sola página (SPA) que muestra un directorio de canales de YouTube relacionados con Geometry Dash, con funcionalidades de búsqueda, paginación y cambio de tema.

## ⚠️ Aviso

Este directorio es una **lista basada en estadísticas**, no un ranking de quién es "bueno" o "malo" ni un respaldo a nadie.

- **Todos los creadores se tratan por igual.** Los canales aparecen por datos objetivos (suscriptores y país), no por opiniones sobre la persona que está detrás.
- **Aparecer en la lista no es un respaldo, y no aparecer no es un juicio.** Un canal puede faltar simplemente porque todavía no se ha añadido.
- **Se pueden añadir más canales.** La lista está abierta a crecer, siempre con el mismo enfoque objetivo y basado en estadísticas.
- **Algunos creadores son polémicos en la comunidad** (casos de conocimiento público). Por eso el directorio incluye un interruptor de **BLACK LIST** (ver las preguntas frecuentes más abajo). Viene **activado por defecto**.
- Los datos y avatares de los canales pertenecen a sus respectivos creadores.

## Índice

- [Aviso](#-aviso)
- [Características Principales](#características-principales)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Instalación y Ejecución](#instalación-y-ejecución)
- [Funcionalidades Detalladas](#funcionalidades-detalladas)
- [Variables CSS](#variables-css)
- [Datos de los Canales](#datos-de-los-canales)
- [Personalización](#personalización)
- [Notas Importantes](#notas-importantes)
- [Uso](#uso)
- [Preguntas frecuentes](#-preguntas-frecuentes)
- [Licencia](#licencia)
- [Desarrollo](#desarrollo)
- [Ampliaciones (idioma, Black List, exportación, temas)](#ampliaciones-idioma-black-list-exportación-temas)
- [Scripts de ayuda (`tools/`)](#scripts-de-ayuda-tools)

## Características Principales

- **Directorio de canales**: Listado completo de canales de YouTube de Geometry Dash con información detallada
- **Búsqueda en tiempo real**: Filtrado por nombre del canal (el país tiene su propio filtro)
- **Paginación inteligente**: Sistema de paginación de 100 elementos por página que se adapta a los resultados de búsqueda
- **Tres temas**: Vanilla (estética de Geometry Dash, el predeterminado), claro y oscuro, a elegir desde la cabecera
- **Avatares circulares**: Integración profesional de avatares de perfil con diseño moderno
- **Diseño responsive**: Interfaz adaptable a dispositivos móviles y de escritorio
- **Scroll suave**: Navegación fluida con botón de volver al inicio
- **Tipografía personalizada**: Fuentes locales Neon y Minsk para identidad visual única

## 📁 Estructura del Proyecto

```
Proyecto-GD-YoutubeStats/
├── index.html                # Estructura principal de la aplicación
├── styles.css                # Estilos originales y temas (claro/oscuro)
├── styles-features.css       # Estilos de idioma, Black List, exportación, filtros, créditos, flechas SVG claro/oscuro y ajustes responsive
├── styles-vanilla.css        # Tema Vanilla (estética de GD, popup de filtros, animaciones de menús)
├── app.js                    # Lógica de la aplicación
├── js/
│   ├── canales-index.js      # Datos de los canales
│   ├── historico-saved/      # Copias anteriores de los datos de canales
│   ├── i18n.js               # English / Español / Русский
│   ├── blacklist.js          # BLACK LIST (filtro visual)
│   ├── filters.js            # Filtros del embudo: país + hitos de suscriptores (bloquea las opciones que no combinan)
│   ├── anim.js               # Ayudas de animación de menús + el interruptor de Animaciones (Vanilla)
│   ├── export.js             # Exportación PDF / CSV / JSON
│   ├── theme-manager.js      # Selector de temas (Vanilla por defecto)
│   ├── vanilla-title.js      # Título con el logo bitmap de Vanilla
│   ├── fontlogo-data.js      # Métricas de la fuente bitmap del logo
│   └── credits.js            # Popup de créditos + botones de la esquina
├── vendor/
│   ├── jspdf.umd.min.js      # Generación del PDF
│   └── html2canvas.min.js    # Captura de la página para el PDF
├── assets/
│   ├── favicon_website-x64.ico  # Icono de la página (pestaña del navegador)
│   ├── favicon_website-x64.png  # Icono de la página (versión PNG)
│   └── vanilla/              # Texturas, iconos, imágenes sociales y fuentes de Vanilla (.woff2)
│       ├── logo/             # Páginas de la fuente bitmap del título
│       ├── credits/          # Iconos de créditos (Colon, HJfod, BoomyBoomer, Asterveila, RobTop)
│       └── not-used/         # Fuentes originales .otf/.ttf (el CSS carga las .woff2)
├── pfp/
│   └── avatars/              # Avatares de los canales (.jpg)
├── tools/                    # Scripts de Python de ayuda usados al construir el proyecto (la app no los necesita)
├── .gitignore                # Reglas de git
├── Neon.woff2                # Fuente para títulos
├── Minsk-regular.woff        # Fuente para cuerpo de texto
├── README.md                 # Documentación del proyecto (inglés)
└── README-SPANISH.md         # Documentación del proyecto (español)
```

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Variables CSS, Grid, Flexbox, transiciones
- **JavaScript Vanilla**: Sin frameworks; las únicas librerías son `jsPDF` y `html2canvas` (incluidas en `vendor/`) para exportar a PDF
- **Fuentes Web**: Neon.woff2 y Minsk-regular.woff

## Instalación y Ejecución

1. **Clonar o descargar el proyecto**
2. **Abrir `index.html`** en un navegador web moderno
   - No requiere servidor local (funciona con protocolo file://)
   - Compatible con Chrome, Firefox, Safari, Edge

## Funcionalidades Detalladas

### 1. Sistema de Búsqueda
- Filtrado en tiempo real por nombre del canal
- Búsqueda case-insensitive
- Reinicio automático a página 1 al buscar
- Mensaje de "No se encontraron resultados" cuando no hay coincidencias

### 2. Paginación Dinámica
- 100 canales por página por defecto
- Recálculo automático del número de páginas según resultados de búsqueda
- Botones de navegación (Anterior/Siguiente) con estado deshabilitado
- Indicador visual de página actual
- Scroll suave al cambiar de página

### 3. Sistema de Temas
- **Vanilla** (predeterminado): estética de Geometry Dash
- **Modo claro**: Colores claros para ambientes iluminados
- **Modo oscuro**: Colores oscuros para ambientes con poca luz
- **Elección recordada**: La página arranca en Vanilla hasta que elijas otro tema
- **Cambio manual**: Menú "Cambiar Tema" en la cabecera
- **Transiciones suaves**: Cambios de color fluidos (0.3s ease)

### 4. Avatares de Canales
- Carga automática desde `pfp/avatars/`
- Formato circular con `border-radius: 50%`
- `object-fit: cover` para mantener proporciones
- Diseño superpuesto al borde superior de la tarjeta
- Tamaño uniforme: 72px (64px en móvil)
- Manejo de errores: oculta avatar si no existe

### 5. Diseño Responsive
- **Escritorio**: Grid de tarjetas con múltiples columnas
- **Móvil**: Una sola columna para mejor legibilidad
- **Header fijo**: Navegación siempre visible
- **Botón scroll-to-top**: Aparece al hacer scroll hacia abajo

## Variables CSS

El proyecto utiliza variables CSS para facilitar el cambio de temas:

```css
:root, html[data-theme="light"] {
  --bg-color: #ffffff;
  --text-color: #1a1a1a;
  --card-bg: #f5f5f5;
  --button-bg: #e0e0e0;
  --accent-color: #ff0000;
}

html[data-theme="dark"] {
  --bg-color: #121212;
  --text-color: #ffffff;
  --card-bg: #1e1e1e;
  --button-bg: #2a2a2a;
  --accent-color: #ff4444;
}
```

## Datos de los Canales

Cada canal contiene la siguiente información:
- `nombreCanal`: Nombre del canal de YouTube
- `canalBuscado`: Término de búsqueda utilizado
- `suscriptores`: Número de suscriptores
- `origen`: País de origen
- `link`: Enlace directo al canal

## Personalización

### Cambiar tamaño de avatares
En `styles.css`, modificar:
```css
.channel-avatar {
  width: 72px;  /* Cambiar este valor */
  height: 72px; /* Cambiar este valor */
}
```

### Cambiar elementos por página
En `app.js`, modificar:
```javascript
const ITEMS_PER_PAGE = 100; // Cambiar este valor
```

### Modificar colores del tema
En `styles.css`, ajustar las variables CSS en `:root` y `html[data-theme="dark"]`

## Notas Importantes

- Los avatares se cargan desde `pfp/avatars/` con formato `.jpg`
- El nombre del archivo debe coincidir exactamente con `nombreCanal`
- La aplicación funciona sin servidor local (protocolo file://)
- Sin frameworks y sin nada que instalar: las dos librerías del PDF vienen en `vendor/`
- Compatible con navegadores modernos que soportan ES6+

## Uso

1. **Navegar**: Usar los botones de paginación para ver más canales
2. **Buscar**: Escribir en el campo de búsqueda para filtrar por nombre (el embudo sirve para país y suscriptores)
3. **Cambiar tema**: Click en el botón "Cambiar Tema" en el header
4. **Ver canal**: Click en "Ver canal" para abrir el canal de YouTube
5. **Volver al inicio**: Click en el botón de flecha ↑ (aparece al hacer scroll)

## ❓ Preguntas frecuentes

**¿Cómo se eligieron los canales?**
Con un enfoque objetivo y basado en estadísticas: el directorio reúne canales de Geometry Dash y muestra sus suscriptores y su país. Nadie se añadió ni se dejó fuera por gustos personales.

**¿Cada cuánto se actualizan los datos?**
Preferiblemente cada 2 semanas, aunque puede variar. Por ahora `js/canales-index.js` se actualiza con un script de Python que refresca todos los canales a partir de una hoja de cálculo/CSV.

**¿Se pueden añadir más canales?**
Sí. La lista puede crecer, siempre que los canales se añadan con ese mismo criterio objetivo basado en estadísticas.

**¿Por qué aparece un creador que no me gusta (o que no quiero ver)?**
Porque todos los creadores se tratan por igual. Si prefieres no ver a alguien, activa el interruptor de **BLACK LIST**: los creadores de esa lista se ocultan de la búsqueda, la paginación, las tarjetas y las exportaciones. Viene activado por defecto, así que basta con dejarlo como está.

**¿Por qué no aparece mi creador favorito?**
Hay dos posibles razones. O el canal todavía no se ha añadido, o está en el directorio pero oculto por la **BLACK LIST**, que viene activada por defecto. Si quieres ver a todos, apaga el interruptor de la BLACK LIST: es decisión tuya, y el filtro es solo una opción visual, no una opinión ni un juicio sobre nadie. Estar oculto, o no estar en la lista, no dice nada sobre un creador, y aparecer tampoco es un respaldo.

**¿Qué hace exactamente la BLACK LIST?**
Es solo un filtro visual: oculta los canales de la lista pero nunca borra datos. Puedes apagarla cuando quieras con el interruptor de la cabecera (la elección se recuerda), y la lista en sí está en `BLACKLIST_NAMES` dentro de `js/blacklist.js`.

**¿Por qué no todas las imágenes aparecen de inmediato?**
Cada página carga unos 100 avatares desde internet, así que en la primera visita aparecen de a pocos y no todos a la vez. Es normal y mejora después, porque tu navegador los guarda. Si generas el PDF mientras todavía cargan algunas imágenes, esas pueden salir vacías: espera unos segundos y vuelve a intentarlo. Si un avatar nunca aparece, lo más probable es que el nombre de su archivo no coincida exactamente con el del canal (el sitio publicado distingue mayúsculas de minúsculas); `tools/check_avatars.py` los encuentra.

**¿Por qué mi PDF muestra iniciales en vez de avatares?**
Solo pasa cuando `index.html` se abre con doble clic (`file://`), porque el navegador bloquea la lectura de las imágenes. En el sitio publicado, o a través de un servidor local, el PDF incluye los avatares reales.

## Licencia

Este proyecto es un directorio informativo de canales de YouTube. Los datos y avatares son propiedad de sus respectivos creadores.

## Desarrollo

Desarrollado como aplicación SPA con HTML, CSS y JavaScript Vanilla, enfocado en rendimiento, accesibilidad y experiencia de usuario.


## Ampliaciones (idioma, Black List, exportación, temas)

- **Idioma** (`js/i18n.js`): selector English (por defecto) / Русский / Español. Traduce la interfaz y el campo `origen`; nombres de canal, enlaces y datos no se tocan. Se guarda en `localStorage` (`gd_lang`).
- **BLACK LIST** (`js/blacklist.js`): lista editable en `BLACKLIST_NAMES` (se compara con `nombreCanal`, sin importar mayúsculas/acentos/espacios). Interruptor global en la cabecera (activada por defecto, guardado en `gd_blacklist_enabled`). Filtra de forma solo visual: búsqueda, paginación, tarjetas y exportaciones; `CANALES_INDEX` nunca se modifica.
- **Exportar esta página** (`js/export.js`): PDF (slider 1-100 canales; usa `vendor/jspdf` + `vendor/html2canvas`), CSV (UTF-8 con BOM) y JSON. Siempre sobre los canales visibles de la página actual. Para incluir los avatares reales en el PDF abre la app con un servidor local, desde la carpeta del proyecto y con el puerto que prefieras: `python -m http.server <puerto>` (por ejemplo `python -m http.server 8000`) y entra a `http://localhost:<puerto>`. Abierta con doble clic (`file://`) el navegador impide leer las imágenes y el PDF usa la inicial de cada canal.
- **Temas** (`js/theme-manager.js`): Light theme y Dark theme (`styles.css`, sin cambios) y **Vanilla** (`styles-vanilla.css`, estética de Geometry Dash con texturas y fuentes en `assets/vanilla/`). Vanilla es el tema por defecto; la elección se guarda en `gd_theme`. El título de Vanilla se dibuja con la fuente de bitmap del logo (`js/vanilla-title.js`). Por defecto la página arranca en inglés y con la BLACK LIST activada.
- **Créditos** (`js/credits.js`): dos botones en la esquina inferior izquierda en todos los temas; aparecen con fade (subiendo) al llegar al fondo de la página y se desvanecen al salir. Créditos abre un popup con Dielth (sitio web, GitHub), Colon (assets de Vanilla; YouTube, Twitter, GitHub), [HJfod](https://github.com/HJfod) (animaciones; YouTube, Twitter, Twitch, GitHub), [BoomyBoomer](https://github.com/Boomyboomer123) (animaciones; GitHub), [Asterveila](https://packgenweb.pages.dev/) (GD.css; web, YouTube, Twitter, GitHub) y RobTop (todo lo demás; YouTube, Twitter, Twitch), cada uno con su icono de `assets/vanilla/credits/`. Colon, HJfod, BoomyBoomer y Asterveila solo aparecen en Vanilla. Tiene flechas anterior/siguiente; se cierra con Esc o pulsando fuera. El botón de GD abre https://geometrydash.com/. El popup sigue el tema activo; en Vanilla usa la caja marrón, el botón de cerrar y las flechas de GD. Los botones de redes sociales usan las imágenes de Vanilla en todos los temas.
- **Partes de GD.css** (solo Vanilla, al final de `styles-vanilla.css`): el rebote al presionar botones, el rebote de los popups, la fuente dorada de los títulos de Filtros y Créditos, las cajas dibujadas en CSS (tarjetas, popups, menús) y las flechas rosas están adaptados de [GD.css de Asterveila](https://packgenweb.pages.dev/). El rebote al presionar respeta el interruptor de Animaciones. Las versiones anteriores en PNG de cajas y flechas quedan comentadas con `[PNG-OFF]`.
- **Filtros** (`js/filters.js`): botón de embudo a la izquierda del buscador (Vanilla, claro y oscuro). Abre un popup con checks para los hitos de suscriptores (<10K, 10K, 20K, 50K, 100K, 250K, 500K, 750K, +1M; cada uno llega hasta el siguiente) y para el país (nombres en el idioma actual, "no especificado" al final). Dentro de un grupo los checks se suman (O), los dos grupos se combinan (Y) y un grupo vacío no filtra. Las opciones que no se pueden combinar con lo ya marcado se bloquean (en gris) y los conteos siguen la selección del otro grupo, así solo llegas a combinaciones que tienen canales. Se engancha a la misma lista visible que la búsqueda y la BLACK LIST, así que la paginación y las exportaciones lo respetan. Vanilla usa las imágenes de check de GD (`check-on/off.png`); claro y oscuro usan un interruptor de píldora negra con perilla de check/cruz.
- **Animaciones de menús** (solo Vanilla, `js/anim.js` + `styles-vanilla.css`): basadas en Fod's Menu Animations de HJfod para Geode y en el pack de texturas Menu Animations de BoomyBoomer (los dos con crédito en el popup de Créditos): el selector de idioma, la BLACK LIST, el botón de tema, el del filtro, el buscador y el de exportar parten de escala 0, entran girando con back-out uno tras otro y luego dan un pequeño pulso; las tarjetas de canal hacen lo mismo en cascada (alternando el sentido, y se repite al cambiar de página o de filtro). Los popups y desplegables aparecen con rebote, las opciones del filtro entran girando una por una y los botones de la esquina rebotan un poco. Un interruptor con check ("Animaciones", justo a la derecha del botón de tema, solo visible en Vanilla) las activa/desactiva y recuerda la elección (`gd_anim`). Se ignora a propósito el ajuste "reducir movimiento" del sistema (son cortas, decorativas y solo en Vanilla).
- Estilos nuevos en `styles-features.css`.

## Scripts de ayuda (`tools/`)

Scripts pequeños de Python 3 usados al construir el proyecto. La app no los necesita; se ejecutan desde cualquier carpeta con `python tools/<nombre>.py` (encuentran solos la carpeta del proyecto).

- `check_readme_tree.py`: compara el árbol de carpetas de ambos README con los archivos reales y lista lo que falta. Útil tras añadir o quitar archivos.
- `check_avatars.py`: comprueba que cada canal tenga su `pfp/avatars/<nombreCanal>.jpg` con el nombre exactamente igual (mayúsculas incluidas, porque GitHub Pages distingue y Windows no). Ejecútalo después de añadir canales o avatares.
- `scan_js_comments.py`: busca restos de español en los comentarios de `app.js` y `js/*.js`.
- `translate_comments_root.py` / `translate_comments_js.py`: traducen comentarios de español a inglés a partir de una lista de pares de texto exacto. Los pares ya están aplicados, así que ahora solo imprimen `MISSING`; se dejan como plantillas (edita los pares para reutilizarlos).
