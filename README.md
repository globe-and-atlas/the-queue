# The Queue

A personal curated media dashboard — movies, TV, and books filtered by taste, tracked by memory. Everything here is a genuine recommendation, not an algorithm's guess.

---

## What it does

The Queue renders a static browsable list of media recommendations across three categories: **Movies**, **TV**, and **Books**. Each item has a title, description, type badge, and optional rating. Click the bookmark icon on any card to mark it as watched/read — the state persists in `localStorage` across sessions.

The taste profile embedded in the hero text is calibrated to INFJ-T sensibilities: layered narratives, moral complexity, and ideas that stay with you. Items appear in the order they were curated — not ranked by popularity.

---

## Run

Open `index.html` directly in a browser, or serve the folder with any static file server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

No build step. No dependencies. One HTML file and one JS file.

---

## Fork: what you need to change

### 1. Your recommendations — `data/recommendations.json`

This is the only data file. Every card on the page comes from here. Structure:

```json
[
  {
    "title": "Arrival",
    "type": "movie",
    "description": "A linguist's first contact with an alien language reframes the entire film at the end.",
    "rating": "★★★★★",
    "year": 2016,
    "tags": ["sci-fi", "linguistics"]
  },
  {
    "title": "Severance",
    "type": "tv",
    "description": "Corporate horror about the cost of compartmentalizing your life.",
    "rating": "★★★★★"
  },
  {
    "title": "The Remains of the Day",
    "type": "book",
    "description": "A butler reflects on a lifetime of duty and what it cost him.",
    "author": "Kazuo Ishiguro"
  }
]
```

**Required fields:** `title`, `type` (`movie` | `tv` | `book`), `description`  
**Optional fields:** `rating`, `year`, `tags`, `author`

The `type` field controls which tab the card appears under and which badge color it gets.

### 2. Hero text and page identity — `index.html`

The page title, hero headline, and subheading are inline in `index.html`. Find and replace:

```html
<title>The Queue — Daniel's Curated List</title>
<h1>The Queue</h1>
<p class="hero-sub">INFJ-T calibrated taste. Layered narratives, moral weight, ideas that linger.</p>
```

The badge labels for each type are also in `index.html` as tab buttons:

```html
<button data-section="movies">Movies</button>
<button data-section="tv">TV</button>
<button data-section="books">Books</button>
```

### 3. Section config — `src/app.js` (`SECTIONS` object)

`SECTIONS` maps the tab keys to display labels and which `type` values from JSON belong to each tab:

```js
const SECTIONS = {
  movies: { label: "Movies", types: ["movie"] },
  tv:     { label: "TV",     types: ["tv", "series"] },
  books:  { label: "Books",  types: ["book"] },
};
```

Add or rename sections here if your recommendation types don't map to movies/TV/books.

### 4. Data URL — `src/app.js` (`DATA_URL` constant)

```js
const DATA_URL = 'data/recommendations.json';
```

Change this if you rename or relocate the JSON file, or if you want to serve data from an external URL.

---

## Watched / read state

The bookmark toggle on each card writes to `localStorage` under the key `queue-watched`. State persists across browser sessions. Clear `localStorage` to reset all toggles.

There is no server-side state — everything is local to the browser.

---

## Deploying

Drop the folder onto any static host (GitHub Pages, Netlify, Vercel, or a plain web server). No environment variables, no build step, no server required.

If deploying to a subdirectory (e.g. `yourdomain.com/queue/`), ensure `DATA_URL` is a relative path — it is by default.
