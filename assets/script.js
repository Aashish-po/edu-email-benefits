// ========== FALLBACK DATA (minimal — used only if data/benefits.json fetch fails) ==========
const BENEFITS_FALLBACK = [
  {
    id: "github-student-developer-pack",
    name: "GitHub Student Developer Pack",
    category: "Software & Development",
    type: "free",
    description: "Access to 100+ developer tools, cloud credits, and learning resources.",
    claimUrl: "https://education.github.com/pack",
    verification: ".edu email or Student Pack",
    url: "https://education.github.com/pack"
  },
  {
    id: "figma-education",
    name: "Figma Education",
    category: "Design & Creative Tools",
    type: "free",
    description: "Professional design tool, free for students and educators.",
    claimUrl: "https://www.figma.com/education/",
    verification: ".edu email or Student Pack",
    url: "https://www.figma.com/education/"
  },
  {
    id: "azure-for-students",
    name: "Azure for Students",
    category: "Cloud Services & Credits",
    type: "credits",
    description: "$100 in Azure credit for verified students.",
    claimUrl: "https://azure.microsoft.com/free/students/",
    verification: ".edu email or Student Pack",
    url: "https://azure.microsoft.com/free/students/"
  },
  {
    id: "notion-education-plus",
    name: "Notion Education Plus",
    category: "Productivity & Office",
    type: "free",
    description: "Free Notion Plus plan for students and educators.",
    claimUrl: "https://www.notion.com/product/notion-for-education",
    verification: ".edu email or Student Pack",
    url: "https://www.notion.com/product/notion-for-education"
  },
  {
    id: "coursera",
    name: "Coursera",
    category: "Learning Platforms",
    type: "free",
    description: "Financial aid for course certificates on Coursera.",
    claimUrl: "https://www.coursera.support/s/article/209819033-Apply-for-Financial-Aid-or-a-Scholarship?language=en_US",
    verification: ".edu email or Student Pack",
    url: "https://www.coursera.support/s/article/209819033-Apply-for-Financial-Aid-or-a-Scholarship?language=en_US"
  },
  {
    id: "jetbrains-student-pack",
    name: "JetBrains Student Pack",
    category: "AI & Research",
    type: "free",
    description: "All JetBrains IDEs free for students and educators.",
    claimUrl: "https://www.jetbrains.com/academy/student-pack/",
    verification: ".edu email or Student Pack",
    url: "https://www.jetbrains.com/academy/student-pack/"
  }
];

// ========== STATE ==========
let allBenefits = BENEFITS_FALLBACK;
let filteredBenefits = BENEFITS_FALLBACK;
let favorites = JSON.parse(localStorage.getItem('edu-benefits-favorites') || '[]');
let activeTypeFilter = 'all';
let activeCategoryFilters = new Set();

// ========== INIT ==========
window.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  setupCardDelegation();
  fetchBenefits();
  updateFavoritesCount();
});

// ponytail: fetch data/benefits.json, fall back to curated BENEFITS_FALLBACK
function fetchBenefits() {
  fetch('./data/benefits.json', { cache: 'no-store' })
    .then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
    .then(data => {
      allBenefits = data.map(normalizeBenefit);
      filteredBenefits = allBenefits;
      applyAllFilters();
      renderBenefits();
      updateStats();
    })
    .catch(err => {
      console.warn('Falling back to curated benefits:', err);
      allBenefits = BENEFITS_FALLBACK;
      filteredBenefits = BENEFITS_FALLBACK;
      applyAllFilters();
      renderBenefits();
      updateStats();
    });
}

// Map data/benefits.json schema to the card-rendering schema
function normalizeBenefit(b, i) {
  if (!b.id) {
    throw new Error('normalizeBenefit: benefit at index ' + i + ' is missing required "id" field');
  }
  return {
    id: b.id,
    name: b.name || '',
    icon: b.icon || categoryIcon(b.category),
    description: b.desc || b.description || '',
    claimUrl: b.link || b.claimUrl || '#',
    url: b.link || b.url || b.claimUrl || '#',
    verification: b.verification || 'Student verification',
    category: b.category || 'Uncategorized',
    type: b.type || 'free',
    tags: b.tags || [],
    source: b.source || 'unknown',
    status: 'active',
    steps: [
      'Visit the official student signup page',
      'Sign in or create an account with your school credentials',
      'Verify your .edu email or Student Pack',
      'Activate your benefit'
    ]
  };
}

// ========== ICONS (inline SVG helpers — replace emoji characters) ==========
const ICONS = {
  all: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="3" y="16" width="5" height="5" rx="1"/><rect x="16" y="16" width="5" height="5" rx="1"/></svg>',
  free: '<svg class="icon icon-free" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>',
  discount: '<svg class="icon icon-discount" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="9" cy="9" r="3"/><circle cx="15" cy="15" r="3"/></svg>',
  credits: '<svg class="icon icon-credits" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="14" x2="6.01" y2="14"/></svg>',
  'Software & Development': '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  'Design & Creative Tools': '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10.5V6a2 2 0 0 0-2-2h-4l-4 4H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5.5Z"/><circle cx="14" cy="14" r="1"/><path d="M11 2h2v4h-2z"/></svg>',
  'Cloud Services & Credits': '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 16.5A4.5 4.5 0 0 0 12 12a4.5 4.5 0 1 0-9 3.8V18a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3z"/><path d="M12 12V2"/></svg>',
  'Learning Platforms': '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h18v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M2 10l8 6 8-6"/></svg>',
  'Productivity & Office': '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="14" y1="2" x2="14" y2="8"/><polyline points="8 13 12 17 16 13"/></svg>',
  'AI & Research': '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a5 5 0 0 0-3 8.5c0 3.8-2.4 7-5.5 9.5 1.2 1 2.8 1.7 4.5 2.2 1.7.5 3.5.8 5.5.8 2 0 3.8-.3 5.5-.8 1.7-.5 3.3-1.2 4.5-2.2C19.4 17.5 17 14.3 17 10.5 17 7 14 4 11 2a5 5 0 0 0-3 8.5 5 5 0 1 0 5-8.5z"/></svg>',
  'Professional & Entertainment': '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10h12v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><rect x="6" y="6" width="8" height="4" rx="1"/><path d="M14 6l6-2v12a2 2 0 0 0 2 2h-4a2 2 0 0 0-2-2z"/></svg>'
};
const ICON_DEFAULT = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L2 7v10l10 5 10-5V7l-10-5z"/></svg>';

function categoryIcon(cat) {
  return ICONS[cat] || ICON_DEFAULT;
}
function typeIcon(t) {
  return ICONS[t] || ICON_DEFAULT;
}
function starIcon(filled) {
  const path = '<polygon points="12 2 15.09 8.91 22 9.27 17 14.14 18.18 21.03 12 17.77 5.82 21.03 7 14.14 2 9.27 8.91 8.91 12 2z"/>';
  return '<svg class="icon" viewBox="0 0 24 24" fill="' + (filled ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
}

let searchDebounce;
function setupEventListeners() {
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      applyAllFilters();
      renderBenefits();
    }, 150);
  });
  // Clear search button
  const clearBtn = document.getElementById('clearSearch');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      applyAllFilters();
      renderBenefits();
      searchInput.focus();
    });
  }
  // Hide clear button when typing in setupEventListeners
  searchInput.addEventListener('input', () => {
    const btn = document.getElementById('clearSearch');
    if (btn) btn.style.display = searchInput.value ? 'flex' : 'none';
  });
  document.querySelectorAll('[data-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-type]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTypeFilter = btn.dataset.type;
      applyAllFilters();
      renderBenefits();
    });
  });
  document.querySelectorAll('[data-category]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const cat = btn.dataset.category;
      if (activeCategoryFilters.has(cat)) activeCategoryFilters.delete(cat);
      else activeCategoryFilters.add(cat);
      applyAllFilters();
      renderBenefits();
    });
  });
}

function applyAllFilters() {
  let result = [...allBenefits];
  if (activeTypeFilter !== 'all') {
    result = result.filter(b => b.type === activeTypeFilter);
  }
  if (activeCategoryFilters.size > 0) {
    result = result.filter(b => activeCategoryFilters.has(b.category));
  }
  const term = document.getElementById('searchInput').value.toLowerCase();
  if (term) {
    result = result.filter(b =>
      b.name.toLowerCase().includes(term) ||
      b.description.toLowerCase().includes(term) ||
      (b.tags || []).some(t => t.toLowerCase().includes(term))
    );
  }
  filteredBenefits = result;
  const rc = document.getElementById('resultCount');
  if (rc) rc.textContent = 'Showing ' + result.length + ' benefit' + (result.length !== 1 ? 's' : '');
}

// ============ RENDERING ============
function renderBenefits() {
  const container = document.getElementById('benefitsGrid');
  // Remove any existing delegated listener by replacing the container
  const fresh = container.cloneNode(false);
  container.parentNode.replaceChild(fresh, container);
  filteredBenefits.forEach(b => fresh.appendChild(createBenefitCard(b)));
}

function esc(s) {
  if (!s) return '';
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(s));
  return d.innerHTML;
}

// Restrict b.icon to known safe icon keys; fall back to category icon
function safeIcon(b) {
  if (typeof b.icon === 'string' && ICONS[b.icon]) return b.icon;
  return categoryIcon(b.category);
}

function createBenefitCard(b) {
  const card = document.createElement('div');
  card.className = 'benefit-card';
  card.dataset.type = b.type;
  card.dataset.category = b.category;

  const isFav = favorites.includes(b.id);
  const badgeColor = b.type;
  const iconKey = safeIcon(b);
  const iconSvg = ICONS[iconKey] || ICON_DEFAULT;
  const badgeIcon = typeIcon(b.type);

  // Card header
  const header = document.createElement('div');
  header.className = 'card-header';

  const logo = document.createElement('div');
  logo.className = 'card-logo';
  logo.setAttribute('aria-hidden', 'true');
  logo.innerHTML = iconSvg;
  header.appendChild(logo);

  const titleGroup = document.createElement('div');
  titleGroup.className = 'card-title-group';

  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = b.name;

  const badge = document.createElement('span');
  badge.className = 'benefit-badge ' + badgeColor;
  badge.innerHTML = badgeIcon;
  const badgeLabel = document.createTextNode(' ' + (b.type.charAt(0).toUpperCase() + b.type.slice(1)));
  badge.appendChild(badgeLabel);

  titleGroup.appendChild(title);
  titleGroup.appendChild(badge);
  header.appendChild(titleGroup);

  const favBtn = document.createElement('button');
  favBtn.className = 'btn-favorite ' + (isFav ? 'active' : '');
  favBtn.dataset.id = b.id;
  favBtn.setAttribute('title', 'Add to favorites');
  favBtn.setAttribute('aria-label', 'Toggle favorite for ' + b.name);
  favBtn.innerHTML = starIcon(isFav);
  header.appendChild(favBtn);

  card.appendChild(header);

  // Description
  const desc = document.createElement('p');
  desc.className = 'card-description';
  desc.textContent = b.description;
  card.appendChild(desc);

  // Details (status only — value/duration/claimTime removed)
  const details = document.createElement('div');
  details.className = 'card-details';

  const detail = document.createElement('div');
  detail.className = 'detail-item';
  const label = document.createElement('span');
  label.className = 'detail-label';
  label.textContent = 'Status:';
  const value = document.createElement('span');
  value.className = 'status-badge ' + (b.status || 'active');
  value.textContent = b.status || 'active';
  detail.appendChild(label);
  detail.appendChild(value);
  details.appendChild(detail);

  card.appendChild(details);

  // Steps
  const stepsWrap = document.createElement('div');
  stepsWrap.className = 'card-steps';
  const stepsHeading = document.createElement('h4');
  stepsHeading.textContent = 'How to Claim:';
  stepsWrap.appendChild(stepsHeading);
  const ol = document.createElement('ol');
  (b.steps || []).forEach(s => {
    const li = document.createElement('li');
    li.textContent = s;
    ol.appendChild(li);
  });
  stepsWrap.appendChild(ol);
  card.appendChild(stepsWrap);

  // Footer
  const footer = document.createElement('div');
  footer.className = 'card-footer';
  const claimLink = document.createElement('a');
  claimLink.href = b.claimUrl || '#';
  claimLink.className = 'btn btn-primary';
  claimLink.target = '_blank';
  claimLink.rel = 'noopener noreferrer';
  claimLink.textContent = 'Claim ' + b.name;
  footer.appendChild(claimLink);
  card.appendChild(footer);

  return card;
}

// Delegated favorite toggle on the grid container
function setupCardDelegation() {
  const grid = document.getElementById('benefitsGrid');
  if (!grid) return;
  grid.addEventListener('click', e => {
    const btn = e.target.closest('.btn-favorite');
    if (!btn) return;
    toggleFavorite(btn.dataset.id, btn);
  });
}

// ============ FAVORITES ============
function toggleFavorite(id, btn) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
    btn.classList.remove('active');
    btn.innerHTML = starIcon(false);
  } else {
    favorites.push(id);
    btn.classList.add('active');
    btn.innerHTML = starIcon(true);
  }
  localStorage.setItem('edu-benefits-favorites', JSON.stringify(favorites));
  updateFavoritesCount();
}

function updateFavoritesCount() {
  const el = document.getElementById('favCount');
  if (el) el.textContent = favorites.length;
}

function showFavorites() {
  if (favorites.length === 0) {
    alert("You haven't added any favorites yet! Click the star on any benefit to save it.");
    return;
  }
  document.getElementById('searchInput').value = '';
  document.querySelectorAll('[data-type]').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-type="all"]').classList.add('active');
  activeTypeFilter = 'all';
  activeCategoryFilters.clear();
  document.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
  filteredBenefits = allBenefits.filter(b => favorites.includes(b.id));
  renderBenefits();
  setupCardDelegation();
  const rc = document.getElementById('resultCount');
  if (rc) rc.textContent = 'Showing ' + filteredBenefits.length + ' favorite' + (filteredBenefits.length !== 1 ? 's' : '');
  document.getElementById('benefitsGrid').scrollIntoView({ behavior: 'smooth' });
}

// ============ NAVIGATION ============
function scrollToOffers() { document.getElementById('benefitsGrid').scrollIntoView({ behavior: 'smooth' }); }
function scrollToGuide() { document.getElementById('guide').scrollIntoView({ behavior: 'smooth' }); }

// ============ FAQ ==========
function toggleFAQ(button) {
  const answer = button.nextElementSibling;
  const wasOpen = answer.classList.contains('open');
  document.querySelectorAll('.faq-answer.open').forEach(a => {
    a.classList.remove('open');
    a.previousElementSibling.classList.remove('open');
    a.previousElementSibling.setAttribute('aria-expanded', 'false');
  });
  if (!wasOpen) {
    answer.classList.add('open');
    button.classList.add('open');
    button.setAttribute('aria-expanded', 'true');
  }
}

// ============ STATS ============
function updateStats() {
  const sb = document.getElementById('stat-benefits');
  const sc = document.getElementById('stat-categories');
  if (sb) sb.textContent = allBenefits.length;
  if (sc) sc.textContent = new Set(allBenefits.map(b => b.category)).size;
}
