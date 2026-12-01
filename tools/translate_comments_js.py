"""Spanish -> English comment translation for the js/ files (exact-text replace pairs). Already applied: edit the pairs to reuse it."""
import os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js'))  # js/ folder

def sub(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s:
            print('MISSING', path, a[:70])
            continue
        s = s.replace(a, b, 1)
    open(path, 'w', encoding='utf-8').write(s)

sub('blacklist.js', [
("""/*
 * BLACK LIST — fuente de datos compartida y única.
 *
 * Para ampliarla o modificarla basta con añadir/quitar nombres en BLACKLIST_NAMES
 * (se compara contra `nombreCanal`, sin distinguir mayúsculas, acentos ni espacios/signos).
 * El filtrado es solo visual: window.CANALES_INDEX nunca se modifica.
 */""", """/*
 * BLACK LIST - the one shared source.
 *
 * To change it, just add/remove names in BLACKLIST_NAMES
 * (matched against `nombreCanal`, ignoring case, accents, spaces and symbols).
 * Filtering is visual only: window.CANALES_INDEX is never touched.
 */"""),
('// Normaliza: minúsculas, sin acentos y solo letras/números (así "Clay Fuzzy" = "ClayFuzzy", "LufeGamer!" = "lufegamer").',
 '// Lowercase, no accents, letters/numbers only ("Clay Fuzzy" = "ClayFuzzy", "LufeGamer!" = "lufegamer").'),
("// activada por defecto", "// on by default"),
("// Devuelve la lista sin los canales de la Black List (si está activa). No modifica el original.",
 "// Returns the list without blacklisted channels (if enabled). Doesn't touch the original."),
])

sub('export.js', [
("""/*
 * Exportación de la página actual: PDF (visual), CSV y JSON (datos reales).
 * Siempre parte de GDApp.getPageChannels(): canales visibles de la página actual,
 * con búsqueda y BLACK LIST ya aplicadas.
 */""", """/*
 * Export of the current page: PDF (visual), CSV and JSON (real data).
 * Always starts from GDApp.getPageChannels(): the visible channels of this page,
 * with search and BLACK LIST already applied.
 */"""),
("// BOM UTF-8 para que Excel conserve acentos y caracteres especiales.", "// UTF-8 BOM so Excel keeps accents and special characters."),
("// campos y valores originales, sin tocar", "// original fields and values, untouched"),
("// proporción A4", "// A4 ratio"),
("""  // Desde file:// el navegador no permite leer imágenes en un canvas: se descarta la <img>
  // y se dibuja un avatar con la inicial del canal.""", """  // From file:// the browser won't let us read images into a canvas: drop the <img>
  // and draw an avatar with the channel's initial instead."""),
("""  // html2canvas no recorta bien imágenes circulares ni respeta el apilado del avatar sobre la tarjeta,
  // así que los avatares (la <img> está oculta en la captura) se dibujan después sobre el canvas.""", """  // html2canvas can't clip round images or keep the avatar stacked over the card,
  // so avatars (the <img> is hidden in the capture) get drawn on the canvas afterwards."""),
("// html2canvas deja aplicada su propia escala", "// html2canvas leaves its own scale applied"),
("      // Anillo del color de la tarjeta (completo, por encima del fondo de la tarjeta).\n", ""),
("// Anillo: el color del borde del avatar (negro en Vanilla; en los otros temas coincide con la tarjeta).",
 "// Ring: the avatar's border color (black in Vanilla, same as the card in the other themes)."),
("// Reparte las tarjetas en páginas sin cortarlas: si una tarjeta desborda la página, pasa a la siguiente.",
 "// Splits cards into pages without cutting any: if a card overflows, it goes to the next page."),
("// margen inferior reservado para el pie", "// bottom margin kept for the footer"),
("// exactamente los N primeros visibles (Black List ya aplicada)", "// exactly the first N visible ones (Black List already applied)"),
("// file:// impide leer imágenes en canvas", "// file:// blocks reading images into a canvas"),
("// Esperar a las imágenes (avatares) antes de capturar.", "// Wait for the images (avatars) before capturing."),
("// permite repintar el estado", "// lets the status repaint"),
('// Enlaces "Ver canal" clicables dentro del PDF.', '// Clickable "View channel" links inside the PDF.'),
])

sub('i18n.js', [
("""/*
 * Sistema de idiomas: English (predeterminado), Русский, Español.
 * Solo se traduce el texto de interfaz (y el campo `origen`, que está escrito en español en los datos).
 * Nombres de canal, enlaces, números y demás datos NO se traducen.
 */""", """/*
 * Language system: English (default), Español, Русский.
 * Only UI text gets translated (plus the `origen` field, which is written in Spanish in the data).
 * Channel names, links, numbers and the rest of the data are NOT translated.
 */"""),
("""  // `origen` está escrito en español en los datos originales; se traduce solo para mostrarlo.
  // Cualquier valor que no esté en el mapa se muestra tal cual (nunca se altera).""", """  // `origen` is in Spanish in the original data; we only translate it for display.
  // Anything not in the map is shown as is (never changed)."""),
])

sub('theme-manager.js', [
("""/*
 * Gestor de temas.
 *   - "Light theme"  = data-theme="light"   (styles.css, intacto)
 *   - "Dark theme"   = data-theme="dark"    (styles.css, intacto)
 *   - "Vanilla"      = data-theme="vanilla" (styles-vanilla.css) — tema por defecto
 *
 * La elección se guarda en localStorage ('gd_theme'). Si no hay nada guardado (o el valor ya no existe,
 * p. ej. el antiguo tema personalizado), se usa Vanilla.
 */""", """/*
 * Theme manager.
 *   - "Light theme"  = data-theme="light"   (styles.css, untouched)
 *   - "Dark theme"   = data-theme="dark"    (styles.css, untouched)
 *   - "Vanilla"      = data-theme="vanilla" (styles-vanilla.css) - the default
 *
 * The choice is saved in localStorage ('gd_theme'). If nothing is saved (or the value no longer exists,
 * e.g. the old custom theme), Vanilla is used.
 */"""),
("// Arranque: tema guardado o Vanilla; se limpia lo que dejó el antiguo tema personalizado.",
 "// Startup: saved theme or Vanilla; also cleans up what the old custom theme left behind."),
])

sub('vanilla-title.js', [
("""/*
 * Título del tema Vanilla: dibuja el texto con la fuente de bitmap "fontlogo" (Oxygene One estilo GD) del
 * generador de GDColon, con contorno blanco y sombra (misma técnica: 8 desplazamientos + source-in).
 * Es un <canvas> hermano del <h1>; solo se muestra con html[data-theme="vanilla"] (ver styles-vanilla.css).
 * Si el texto contiene letras que la fuente no tiene (p. ej. cirílico), se deja el <h1> normal como respaldo.
 */""", """/*
 * Vanilla title: draws the text with the "fontlogo" bitmap font (GD-style Oxygene One) from
 * GDColon's font generator, with a white outline and shadow (same trick: 8 offsets + source-in).
 * It's a <canvas> next to the <h1>, only shown with html[data-theme="vanilla"] (see styles-vanilla.css).
 * If the text has letters the font doesn't have (e.g. Cyrillic), the normal <h1> stays as a fallback.
 */"""),
("// tamaño del texto respecto a la fuente original (198 px de alto de línea)", "// text size vs the original font (198 px line height)"),
("// grosor del contorno blanco en px de la fuente original", "// white outline width, in original font px"),
("// desplazamiento de la sombra, px de la fuente original", "// shadow offset, in original font px"),
("// ancho máximo del título en px CSS", "// max title width in CSS px"),
("// letra que la fuente no tiene", "// letter the font doesn't have"),
("/* el tamaño es fijo en CSS px; solo se reescala por CSS */", "/* size is fixed in CSS px, CSS handles the rescale */"),
])

p = 'fontlogo-data.js'
s = open(p, encoding='utf-8').read()
a = '/* Métricas de la fuente de bitmap "fontlogo" (Oxygene One estilo GD) del generador de GDColon: id -> [x,y,w,h,xoffset,yoffset,xadvance,página] */'
if a in s:
    s = s.replace(a, '/* Metrics of the "fontlogo" bitmap font (GD-style Oxygene One) from GDColon\'s generator: id -> [x,y,w,h,xoffset,yoffset,xadvance,page] */', 1)
    open(p, 'w', encoding='utf-8').write(s)
else:
    print('MISSING fontlogo-data header')
print('done')
