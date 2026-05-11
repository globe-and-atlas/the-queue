const DATA_URL = 'data/recommendations.json';

const SECTIONS = {
  movies: { label: 'Movies',              emoji: '🎬', cls: 'section-movies', activeClass: 'active-m' },
  tv:     { label: 'TV Shows',            emoji: '📺', cls: 'section-tv',     activeClass: 'active-t' },
  books:  { label: 'Books & Audiobooks',  emoji: '📚', cls: 'section-books',  activeClass: 'active-b' }
};

let data = null;
let currentTab = 'movies';

function esc(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function watchedKey(type, rank) {
  return `queue-watched-${type}-${rank}`;
}

function isWatched(type, rank) {
  return localStorage.getItem(watchedKey(type, rank)) === '1';
}

function toggleWatched(type, rank) {
  const key = watchedKey(type, rank);
  if (localStorage.getItem(key) === '1') {
    localStorage.removeItem(key);
  } else {
    localStorage.setItem(key, '1');
  }
  showTab(currentTab);
}

function renderCard(item, type) {
  const top3 = item.rank <= 3;
  const done = isWatched(type, item.rank);
  const verb = type === 'books' ? 'listened' : 'watched';

  let meta = '';
  if (type === 'movies') meta = `${item.year} · ★ ${item.rating} · ${item.rt} RT`;
  if (type === 'tv')     meta = `${item.year} · ★ ${item.rating} · ${item.seasons}`;
  if (type === 'books')  meta = esc(item.volumes);

  const genreTags = (item.genres || [])
    .map(g => `<span class="tag">${esc(g)}</span>`).join('');

  let extraTags = '';
  if (type === 'books') {
    extraTags = `<span class="tag tag-narrator">🎙 ${esc(item.narrator)}</span>`;
    if (item.badge) {
      item.badge.split(' · ').forEach(b => {
        extraTags += ` <span class="tag tag-badge">${esc(b)}</span>`;
      });
    }
  } else {
    const rtOrRating = type === 'movies' ? esc(item.rt) + ' RT' : '★ ' + esc(item.rating);
    extraTags = `<span class="tag tag-platform">${esc(item.platform)}</span>
                 <span class="tag tag-rating">${rtOrRating}</span>`;
  }

  const authorLine = type === 'books'
    ? `<div class="card-author">${esc(item.author)}</div>` : '';

  const doneAttr = done ? ' data-done="true"' : '';

  return `
    <div class="card"${doneAttr}>
      <div class="rank${top3 ? ' top3' : ''}">${String(item.rank).padStart(2,'0')}</div>
      <button class="watch-toggle" data-type="${esc(type)}" data-rank="${item.rank}" title="${done ? 'Mark as unwatched' : 'Mark as ' + verb}" aria-label="${done ? 'Unmark' : 'Mark as ' + verb}">
        ${done ? '✓' : '○'}
      </button>
      <div class="card-top">
        <div class="card-title">${esc(item.title)}</div>
        <div class="card-meta">${meta}</div>
      </div>
      ${authorLine}
      <div class="card-tagline">${esc(item.tagline)}</div>
      <div class="card-hook">${esc(item.hook)}</div>
      <div class="card-why">${esc(item.why)}</div>
      <div class="card-footer">${genreTags}${extraTags}${done ? `<span class="tag tag-done">✓ ${verb}</span>` : ''}</div>
    </div>`;
}

function showTab(tab) {
  currentTab = tab;
  const meta = SECTIONS[tab];
  const cards = data[tab].map(item => renderCard(item, tab)).join('');

  document.getElementById('content').innerHTML = `
    <div class="section visible ${meta.cls}">
      <div class="section-header">
        <div class="section-title">${meta.emoji} ${meta.label}</div>
        <div class="section-line"></div>
      </div>
      <div class="cards">${cards}</div>
    </div>`;

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.className = 'tab-btn';
    if (btn.dataset.tab === tab) btn.classList.add(meta.activeClass);
  });
}

async function init() {
  try {
    const res = await fetch(DATA_URL);
    data = await res.json();
    showTab('movies');
    document.getElementById('tabs').addEventListener('click', e => {
      const btn = e.target.closest('[data-tab]');
      if (btn) showTab(btn.dataset.tab);
    });

    document.getElementById('content').addEventListener('click', e => {
      const btn = e.target.closest('.watch-toggle');
      if (btn) toggleWatched(btn.dataset.type, Number(btn.dataset.rank));
    });
  } catch (err) {
    document.getElementById('content').innerHTML =
      `<p style="color:#f87171;padding:40px 0;font-family:monospace">Error: ${err.message}</p>`;
  }
}

init();
