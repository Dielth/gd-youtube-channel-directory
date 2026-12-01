"""Spanish -> English comment translation for app.js and the css files (exact-text replace pairs). Already applied: edit the pairs to reuse it."""
import os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))  # project root, wherever it lives

def sub(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s:
            print('MISSING', path, a[:60])
            continue
        s = s.replace(a, b, 1)
    open(path, 'w', encoding='utf-8').write(s)

sub('app.js', [
("// búsqueda + Black List aplicadas (lista VISIBLE; no toca CANALES_INDEX)", "// search + Black List applied (the VISIBLE list, CANALES_INDEX stays untouched)"),
("// Construye la tarjeta de un canal (reutilizada por la página y por el PDF).", "// Builds one channel card (page and PDF both use it)."),
("// Pone el texto del botón y envuelve la flecha (← / →) en un <span> para que el tema Vanilla pueda sustituirla por una imagen.", "// Sets the button text and wraps the arrow in a <span> so Vanilla can swap it for an image."),
("// Texto informativo: cuántos canales de la búsqueda actual oculta la Black List.", "// Info text: how many results the Black List is hiding."),
("// Fuente única de verdad de los canales visibles: búsqueda + Black List.", "// Single source of truth for visible channels: search + Black List."),
("  // Los temas y su selector los gestiona js/theme-manager.js (por defecto: Vanilla).\n  // Se fija aquí también para que no haya parpadeo si el gestor tarda en cargar.", "  // theme-manager.js handles themes (Vanilla by default).\n  // Also set here so there's no flash if it loads late."),
("// Cambio de idioma: se vuelve a pintar sin recargar la página.", "// Language change: just re-render, no reload."),
("// la búsqueda también considera el país traducido", "// search also matches the translated country"),
("// Black List global: recalcula la lista visible compartida.", "// Global Black List: recompute the shared visible list."),
("// API para otros módulos (exportación).", "// API for other modules (export)."),
])

sub('styles.css', [
("/* Colores por defecto (Modo Claro) */", "/* Default colors (light mode) */"),
("/* Modo Oscuro (Si el sistema lo prefiere O si se activa manualmente) */", "/* Dark mode (system preference or manual toggle) */"),
])

sub('styles-features.css', [
("""/*
 * Estilos de las funciones nuevas (idioma, Black List, exportación, selector de temas).
 * Solo usa las variables existentes (--card-bg, --border-color, ...), por lo que hereda
 * automáticamente cualquiera de los tres temas. No modifica reglas de styles.css.
 */""", """/*
 * Styles for the new stuff (language, Black List, export, theme picker).
 * Only uses the existing variables (--card-bg, --border-color, ...) so it picks up
 * whatever theme is active. Doesn't touch styles.css rules.
 */"""),
("/* Menús desplegables */", "/* Dropdown menus */"),
("/* Fila buscador + exportación */", "/* Search + export row */"),
("/* Superficie fuera de pantalla para renderizar el PDF (hereda el tema activo) */", "/* Offscreen surface used to render the PDF (inherits the active theme) */"),
("/* se dibujan luego sobre el canvas (ver export.js) */", "/* drawn later on the canvas (see export.js) */"),
("/* ---------- Tablet / portátil pequeño ---------- */", "/* ---------- Tablet / small laptop ---------- */"),
("/* ---------- Móvil ---------- */", "/* ---------- Mobile ---------- */"),
("/* Los menús del encabezado ocupan el ancho de la pantalla, bajo la cabecera */", "/* Header menus go full width, right under the header */"),
("/* ---------- Móvil grande / tablet vertical: 2 columnas en vez de 1 ---------- */", "/* ---------- Big phone / portrait tablet: 2 columns instead of 1 ---------- */"),
("/* ---------- Móvil pequeño ---------- */", "/* ---------- Small phone ---------- */"),
("/* ---------- Pantallas muy anchas ---------- */", "/* ---------- Very wide screens ---------- */"),
("/* ---------- Horizontal en móvil (poca altura) ---------- */", "/* ---------- Phone in landscape (not much height) ---------- */"),
])

sub('styles-vanilla.css', [
("""/*
 * Tema "Vanilla" — estética del Geometry Dash original (menús de la versión base).
 * Texturas: cajas 9-slice marrón/azul y botones verdes/cian de GD; fuente Pusab con contorno negro.
 * Todo está bajo html[data-theme="vanilla"], así que los demás temas no se ven afectados.
 */""", """/*
 * "Vanilla" theme - the look of the original Geometry Dash menus.
 * Textures: brown/blue 9-slice boxes and green/cyan buttons from GD; Pusab font with a black outline.
 * Everything lives under html[data-theme="vanilla"], so the other themes are safe.
 */"""),
("""/* Títulos, botones y cifras: Pusab con contorno negro centrado fino y sombra, igual que en las herramientas de GDColon.
   El contorno se mide en em para que escale con el tamaño (≈0.045em); más grueso se empasta en tamaños pequeños. */""", """/* Titles, buttons and numbers: Pusab, thin centered black outline + shadow, same as GDColon's tools.
   Outline is in em so it scales (~0.045em); thicker gets muddy at small sizes. */"""),
("/* Texto secundario: sans-serif legible, sin contorno (como el cuerpo de texto de GDColon) */", "/* Secondary text: readable sans-serif, no outline (like GDColon's body text) */"),
("/* Cabecera y pie: barra azul oscura con filo negro */", "/* Header and footer: dark blue bar with a black edge */"),
("/* Botones: caja verde de GD (9-slice) */", "/* Buttons: GD green box (9-slice) */"),
("/* Buscador: campo oscuro translúcido */", "/* Search: dark translucent field */"),
("/* Tarjetas de canal: caja marrón de GD (9-slice) */", "/* Channel cards: GD brown box (9-slice) */"),
("/* Menús desplegables: caja azul de GD */", "/* Dropdown menus: GD blue box */"),
("/* Slider del PDF: igual que en GDColon — barra 9-slice (border-image) y perilla dorada; la perilla recorre toda la caja interior */", "/* PDF slider: same as GDColon - 9-slice track (border-image) + gold thumb; thumb travels the whole inner box */"),
("/* Volver arriba: icono keyframeIcon_001 de GJ_GameSheet02 (flecha incluida en la imagen) */", "/* Back to top: keyframeIcon_001 from GJ_GameSheet02 (the arrow is part of the image) */"),
("/* PDF: fondo degradado azul como la pantalla del juego */", "/* PDF: blue gradient background like the game screen */"),
('/* Flechas desplegables: botón btn_down de GD (gdcolon.com/assets/gdfont/btn_down.png) en lugar de "▾" */', '/* Dropdown arrows: GD\'s btn_down (gdcolon.com/assets/gdfont/btn_down.png) instead of "▾" */'),
("/* Opciones de exportación (PDF/CSV/JSON): botón de descarga de GD a la izquierda */", "/* Export options (PDF/CSV/JSON): GD download button on the left */"),
("/* Selector de tema: casillas de GD (check_on / check_off) en lugar de la palomita de texto */", "/* Theme picker: GD checkboxes (check_on / check_off) instead of the text checkmark */"),
("/* Anterior / Siguiente: flechas de GD (arrow_left / arrow_right) en lugar de ← →  */", "/* Previous / Next: GD arrows (arrow_left / arrow_right) instead of ← → */"),
('/* "Change Theme": icono de colores de GD (iconkit colors.png) en lugar de la flecha; solo en ese botón */', '/* "Change Theme": GD colors icon (iconkit colors.png) instead of the arrow, only on that button */'),
("/* Título: Oxygene con relleno verde en degradado duro (claro arriba, oscuro abajo), contorno negro + blanco fino y sombra, como el generador de fuentes de GD */", "/* Title: Oxygene, green hard-stop gradient (light top, dark bottom), black + thin white outline and shadow, like GD's font generator */"),
("/* BLACK LIST: icono accountBtn_blocked_001 (GJ_GameSheet03) a la izquierda del texto */", "/* BLACK LIST: accountBtn_blocked_001 (GJ_GameSheet03) icon to the left of the text */"),
("""/* Título en bitmap (js/vanilla-title.js): el <canvas> solo existe visualmente en Vanilla; el <h1> queda oculto para lectores de pantalla.
   Si el canvas no se puede dibujar (p. ej. cirílico) el <h1> con Oxygene sigue visible como respaldo. */""", """/* Bitmap title (js/vanilla-title.js): the <canvas> only shows in Vanilla, the <h1> stays for screen readers.
   If the canvas can't draw the text (e.g. Cyrillic), the Oxygene <h1> stays visible as a fallback. */"""),
("/* Ruso: la fuente del logo no tiene cirílico, así que el título vuelve a Pusab dorada con contorno (como antes) */", "/* Russian: the logo font has no Cyrillic, so the title goes back to gold Pusab with outline (like before) */"),
])
print('done')
