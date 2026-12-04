# YouTube Channel Directory - Geometry Dash

> **¿Prefieres leerlo en español?** La documentación completa está en [README-SPANISH.md](README-SPANISH.md).

Single-page web application (SPA) that shows a directory of Geometry Dash–related YouTube channels, with search, pagination and theme switching.

## ⚠️ Disclaimer

This directory is a **statistics-based list**, not a ranking of who is "good" or "bad" and not an endorsement of anyone.

- **Every creator is treated the same.** Channels are listed because of objective data (subscribers and country), not because of opinions about the person behind them.
- **Being listed is not an endorsement, and not being listed is not a judgment.** A channel may be missing simply because it hasn't been added yet.
- **More channels can be added.** The list is open to growing, always with the same objective, stats-first approach.
- **Some creators are controversial in the community** (publicly known cases). For that reason the directory includes a **BLACK LIST** switch (see the FAQ below). It is **on by default**.
- The channel data and avatars belong to their respective creators.

## Table of contents

- [Disclaimer](#-disclaimer)
- [Main Features](#main-features)
- [Project Structure](#-project-structure)
- [Technologies Used](#technologies-used)
- [Installation and Running](#installation-and-running)
- [Detailed Features](#detailed-features)
- [CSS Variables](#css-variables)
- [Channel Data](#channel-data)
- [Customization](#customization)
- [Important Notes](#important-notes)
- [Usage](#usage)
- [FAQ](#-faq)
- [License](#license)
- [Development](#development)
- [Additions (language, Black List, export, themes)](#additions-language-black-list-export-themes)
- [Helper scripts (`tools/`)](#helper-scripts-tools)

## Main Features

- **Directory of channels**: Full list of Geometry Dash YouTube channels with detailed information
- **Real-time search**: Filter by channel name (the country has its own filter)
- **Smart pagination**: 100 items per page, adapting to the search results
- **Three themes**: Vanilla (Geometry Dash look, the default), Light and Dark, picked from the header
- **Circular avatars**: Professional integration of profile pictures with a modern design
- **Responsive design**: Interface adapted to mobile and desktop devices
- **Smooth scrolling**: Fluid navigation with a back-to-top button
- **Custom typography**: Local Neon and Minsk fonts for a unique visual identity

## 📁 Project Structure

```
Proyecto-GD-YoutubeStats/
├── index.html                # Main structure of the application
├── styles.css                # Original styles and themes (light/dark)
├── styles-features.css       # Styles for language, Black List, export, filters, credits, Light/Dark SVG arrows and responsive tweaks
├── styles-vanilla.css        # Vanilla theme (GD look, filters popup, menu animations)
├── app.js                    # Application logic
├── js/
│   ├── canales-index.js      # Data of the channels
│   ├── historico-saved/      # Older snapshots of the channel data
│   ├── i18n.js               # English / Español / Русский
│   ├── blacklist.js          # BLACK LIST (visual filter)
│   ├── filters.js            # Funnel filters: country + subscriber milestones (blocks options that don't combine)
│   ├── anim.js               # Menu animation helpers + the Animations on/off switch (Vanilla)
│   ├── export.js             # PDF / CSV / JSON export
│   ├── theme-manager.js      # Theme picker (Vanilla by default)
│   ├── vanilla-title.js      # Bitmap logo title for Vanilla
│   ├── fontlogo-data.js      # Metrics of the logo bitmap font
│   └── credits.js            # Credits popup + corner buttons
├── vendor/
│   ├── jspdf.umd.min.js      # PDF generation
│   └── html2canvas.min.js    # Page capture for the PDF
├── assets/
│   ├── favicon_website-x64.ico  # Page icon (browser tab)
│   ├── favicon_website-x64.png  # Page icon (PNG version)
│   └── vanilla/              # Vanilla textures, icons, social images and fonts (.woff2)
│       ├── logo/             # Bitmap font pages for the title
│       ├── credits/          # Credit icons (Colon, HJfod, BoomyBoomer, Asterveila, RobTop)
│       └── not-used/         # Original .otf/.ttf fonts (the CSS loads the .woff2 ones)
├── pfp/
│   └── avatars/              # Channel avatars (.jpg)
├── tools/                    # Python helper scripts used while building the project (not needed to run the app)
├── .gitignore                # Git ignore rules
├── Neon.woff2                # Font for titles
├── Minsk-regular.woff        # Font for body text
├── README.md                 # Project documentation (English)
└── README-SPANISH.md         # Project documentation (Spanish)
```

## Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: CSS variables, Grid, Flexbox, transitions
- **Vanilla JavaScript**: No frameworks; the only libraries are `jsPDF` and `html2canvas` (bundled in `vendor/`) for the PDF export
- **Web Fonts**: Neon.woff2 and Minsk-regular.woff

## Installation and Running

1. **Clone or download the project**
2. **Open `index.html`** in a modern web browser
   - No local server required (works over the file:// protocol)
   - Compatible with Chrome, Firefox, Safari, Edge

## Detailed Features

### 1. Search System
- Real-time filtering by channel name
- Case-insensitive search
- Automatic reset to page 1 when searching
- "No results found" message when nothing matches

### 2. Dynamic Pagination
- 100 channels per page by default
- Automatic recalculation of the page count based on search results
- Navigation buttons (Previous/Next) with a disabled state
- Visual indicator of the current page
- Smooth scroll when changing page

### 3. Theme System
- **Vanilla** (default): Geometry Dash look
- **Light mode**: Light colors for bright environments
- **Dark mode**: Dark colors for low-light environments
- **Remembered choice**: The page starts in Vanilla until you pick another theme
- **Manual switching**: "Change Theme" menu in the header
- **Smooth transitions**: Fluid color changes (0.3s ease)

### 4. Channel Avatars
- Automatic loading from `pfp/avatars/`
- Circular shape with `border-radius: 50%`
- `object-fit: cover` to keep proportions
- Overlapping design on the top edge of the card
- Uniform size: 72px (64px on mobile)
- Error handling: hides the avatar if it does not exist

### 5. Responsive Design
- **Desktop**: Card grid with multiple columns
- **Mobile**: A single column for better readability
- **Fixed header**: Navigation always visible
- **Scroll-to-top button**: Appears when scrolling down

## CSS Variables

The project uses CSS variables to make theme changes easy:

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

## Channel Data

Each channel contains the following information:
- `nombreCanal`: YouTube channel name
- `canalBuscado`: Search term used
- `suscriptores`: Number of subscribers
- `origen`: Country of origin
- `link`: Direct link to the channel

## Customization

### Change avatar size
In `styles.css`, edit:
```css
.channel-avatar {
  width: 72px;  /* Change this value */
  height: 72px; /* Change this value */
}
```

### Change items per page
In `app.js`, edit:
```javascript
const ITEMS_PER_PAGE = 100; // Change this value
```

### Modify theme colors
In `styles.css`, adjust the CSS variables in `:root` and `html[data-theme="dark"]`

## Important Notes

- Avatars are loaded from `pfp/avatars/` in `.jpg` format
- The file name must match `nombreCanal` exactly
- The application works without a local server (file:// protocol)
- No frameworks and nothing to install: the two PDF libraries are included in `vendor/`
- Compatible with modern browsers that support ES6+

## Usage

1. **Browse**: Use the pagination buttons to see more channels
2. **Search**: Type in the search field to filter by name (use the funnel for country and subscribers)
3. **Change theme**: Click the "Change Theme" button in the header
4. **View channel**: Click "View channel" to open the YouTube channel
5. **Back to top**: Click the ↑ arrow button (appears when scrolling)

## ❓ FAQ

**How were the channels chosen?**
With an objective, stats-first approach: the directory collects Geometry Dash channels and shows their subscribers and country. Nobody was added or left out because of personal taste.

**How often is the data updated?**
Preferably every 2 weeks, though it can vary. For now `js/canales-index.js` is refreshed by a Python script that updates every channel from a spreadsheet/CSV.

**Can more channels be added?**
Yes. The list can grow, as long as the channels are added with that same objective, stats-based criteria.

**Why is a creator I dislike (or don't want to see) listed?**
Because every creator is treated equally. If you'd rather not see someone, just turn the **BLACK LIST** switch on: the creators on that list are hidden from the search, the pagination, the cards and the exports. It is on by default, so you only have to leave it as it is.

**Why isn't my favorite creator listed?**
There are two possible reasons. Either the channel hasn't been added yet, or it is in the directory but hidden by the **BLACK LIST**, which is on by default. If you'd like to see everyone, turn the BLACK LIST switch off: it's your choice, and the filter is only a visual option, not an opinion or a judgment about anyone. Being hidden, or not being listed, says nothing about a creator, and being listed is not an endorsement either.

**What does the BLACK LIST do exactly?**
It is a visual filter only: it hides the listed channels but never deletes data. You can turn it off at any time with the switch in the header (the choice is remembered), and the list itself lives in `BLACKLIST_NAMES` in `js/blacklist.js`.

**Why don't all the images show up right away?**
Each page loads around 100 avatars from the internet, so on the first visit they appear a few at a time instead of all at once. It's normal and gets faster after that, because your browser keeps them. If the PDF is generated while some images are still loading, those ones can come out missing: wait a few seconds and try again. If one avatar never shows up, its file name probably doesn't match the channel name exactly (the hosted site tells upper and lower case apart); `tools/check_avatars.py` finds those.

**Why does my PDF show initials instead of avatars?**
That only happens when `index.html` is opened by double-click (`file://`), because the browser blocks reading the images. On the hosted site, or through a local server, the PDF includes the real avatars.

## License

This project is an informational directory of YouTube channels. The data and avatars belong to their respective creators.

## Development

Built as an SPA with HTML, CSS and Vanilla JavaScript, focused on performance, accessibility and user experience.


## Additions (language, Black List, export, themes)

- **Language** (`js/i18n.js`): English (default) / Русский / Español selector. Translates the interface and the `origen` field; channel names, links and data are left untouched. Saved in `localStorage` (`gd_lang`).
- **BLACK LIST** (`js/blacklist.js`): editable list in `BLACKLIST_NAMES` (compared against `nombreCanal`, ignoring case/accents/spaces). Global switch in the header (on by default, saved in `gd_blacklist_enabled`). Visual-only filtering: search, pagination, cards and exports; `CANALES_INDEX` is never modified.
- **Export this page** (`js/export.js`): PDF (1-100 channel slider; uses `vendor/jspdf` + `vendor/html2canvas`), CSV (UTF-8 with BOM) and JSON. Always applied to the visible channels of the current page. To include the real avatars in the PDF, open the app through a local server, from the project folder and with the port you prefer: `python -m http.server <port>` (for example `python -m http.server 8000`) and go to `http://localhost:<port>`. When opened by double-click (`file://`) the browser blocks reading the images and the PDF uses each channel's initial instead.
- **Themes** (`js/theme-manager.js`): Light theme and Dark theme (`styles.css`, unchanged) and **Vanilla** (`styles-vanilla.css`, Geometry Dash look with textures and fonts in `assets/vanilla/`). Vanilla is the default theme; the choice is saved in `gd_theme`. The Vanilla title is drawn with the logo bitmap font (`js/vanilla-title.js`). By default the page starts in English with the BLACK LIST on.
- **Credits** (`js/credits.js`): two buttons in the bottom-left corner in every theme; they fade in (sliding up) when you reach the bottom of the page and fade out when you leave it. Credits opens a popup with Dielth (website, GitHub), Colon (Vanilla assets; YouTube, Twitter, GitHub), [HJfod](https://github.com/HJfod) (animations; YouTube, Twitter, Twitch, GitHub), [BoomyBoomer](https://github.com/Boomyboomer123) (animations; GitHub), [Asterveila](https://packgenweb.pages.dev/) (GD.css; website, YouTube, Twitter, GitHub) and RobTop (everything else; YouTube, Twitter, Twitch), each with their icon from `assets/vanilla/credits/`. Colon, HJfod, BoomyBoomer and Asterveila only show up in Vanilla. It has prev/next arrows, Esc and backdrop to close; the GD button opens https://geometrydash.com/. The popup follows the active theme; in Vanilla it uses the GD brown box, close button and arrows. The social buttons use the Vanilla images in every theme.
- **GD.css bits** (Vanilla only, end of `styles-vanilla.css`): the button press bounce, the popup bounce, the gold font on the Filters and Credits titles, the CSS-drawn boxes (cards, popups, dropdowns) and the pink arrows are adapted from [GD.css by Asterveila](https://packgenweb.pages.dev/). The press bounce follows the Animations switch. The old PNG versions of the boxes and arrows are commented out with `[PNG-OFF]`.
- **Filters** (`js/filters.js`): funnel button to the left of the search box (Vanilla, Light and Dark). It opens a popup with checks for subscriber milestones (<10K, 10K, 20K, 50K, 100K, 250K, 500K, 750K, +1M; each one goes up to the next) and for the country (names shown in the current language, "not specified" last). Inside a group the checks are OR'd, the two groups are AND'd, and an empty group doesn't filter. Options that can't combine with what is already checked get blocked (greyed out) and the counts follow the other group's selection, so you only reach combinations that have channels. It plugs into the same visible list as search and the BLACK LIST, so pagination and the exports follow it. Vanilla uses the GD check images (`check-on/off.png`); Light and Dark use a black pill toggle with a check/cross knob.
- **Menu animations** (Vanilla only, `js/anim.js` + `styles-vanilla.css`): after Fod's Menu Animations by HJfod (for Geode) and BoomyBoomer's Menu Animations texture pack (both credited in the Credits popup): the language select, BLACK LIST, theme button, filter button, search box and export button start at scale 0, spin in with a back-out one after the other and then give a small pulse; the channel cards do the same in a cascade (alternating direction, replayed when you change page or filter). Popups and dropdowns pop in, the filter options spin in one by one and the corner buttons overshoot. A check switch ("Animations", right next to the theme button, only visible in Vanilla) turns them on/off and remembers the choice (`gd_anim`). The OS "reduce motion" setting is ignored on purpose (they're short, decorative, and only in Vanilla).
- New styles in `styles-features.css`.

## Helper scripts (`tools/`)

Small Python 3 scripts used while building the project. The app doesn't need them; run any of them from anywhere with `python tools/<name>.py` (they find the project folder by themselves).

- `check_readme_tree.py`: compares the folder tree in both READMEs with the real files and lists what's missing. Handy after adding or removing files.
- `check_avatars.py`: checks that every channel has a `pfp/avatars/<nombreCanal>.jpg` with the exact same name (case included, since GitHub Pages is case-sensitive and Windows is not). Run it after adding channels or avatars.
- `scan_js_comments.py`: looks for leftover Spanish in the comments of `app.js` and `js/*.js`.
- `translate_comments_root.py` / `translate_comments_js.py`: translate comments from Spanish to English from a list of exact text pairs. The pairs are already applied, so they just print `MISSING` now; they're kept as templates (edit the pairs to reuse them).
