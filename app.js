const software = [
  { id: 'filepilot', name: 'FilePilot', initials: 'FP', glyph: '⌁', category: 'Productivity', description: 'A planned file-organising companion for repetitive folder tasks.', version: 'Planned', status: 'On the roadmap', iconClass: 'icon-productivity', featured: false, features: ['Folder organisation concept', 'Batch actions concept', 'Preview listing'] },
  { id: 'imagesqueeze', name: 'ImageSqueeze', initials: 'IS', glyph: '◩', category: 'Creative', description: 'A future image optimisation tool for smaller, shareable files.', version: 'Planned', status: 'On the roadmap', iconClass: 'icon-creative', featured: false, features: ['Image optimisation concept', 'Simple presets concept', 'Preview listing'] },
  { id: 'netscope', name: 'NetScope', initials: 'NS', glyph: '⌘', category: 'Developer tools', description: 'A proposed toolkit for local network checks and diagnostics.', version: 'Planned', status: 'On the roadmap', iconClass: 'icon-dev', featured: false, features: ['Local diagnostics concept', 'Readable results concept', 'Preview listing'] },
  { id: 'notenest', name: 'NoteNest', initials: 'NN', glyph: '✎', category: 'Productivity', description: 'A distraction-light notes workspace concept.', version: 'Planned', status: 'On the roadmap', iconClass: 'icon-productivity', featured: false, features: ['Quick capture concept', 'Organised notes concept', 'Preview listing'] },
  { id: 'audiomint', name: 'AudioMint', initials: 'AM', glyph: '♫', category: 'Media', description: 'A future audio helper for conversion and file housekeeping.', version: 'Planned', status: 'On the roadmap', iconClass: 'icon-media', featured: false, features: ['Audio conversion concept', 'Format information concept', 'Preview listing'] }
];

const grid = document.getElementById('softwareGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const resultCount = document.getElementById('resultCount');
const emptyState = document.getElementById('emptyState');
let activeCategory = 'All';
const initialCategory = new URLSearchParams(window.location.search).get('category');
if (initialCategory && [...document.querySelectorAll('.filter-chip')].some(button => button.dataset.category === initialCategory)) {
  activeCategory = initialCategory;
}

function cardTemplate(item) {
  return `
    <a class="software-card" href="products/${item.id}.html" aria-label="View ${item.name} details">
      <div class="card-top">
        <div class="app-icon ${item.iconClass}" data-glyph="${item.glyph}">${item.initials}</div>
        <span class="card-status ${item.status === 'Available' ? 'ready' : ''}">${item.status.toUpperCase()}</span>
      </div>
      <div class="card-category">${item.category.toUpperCase()}</div>
      <div class="card-title-row"><h3 class="card-title">${item.name}</h3><span class="card-arrow">↗</span></div>
      <p class="card-description">${item.description}</p>
      <div class="card-footer"><span class="card-meta">VERSION <b>${item.version}</b></span><span class="card-detail">View details <span>→</span></span></div>
    </a>`;
}

function renderSoftware() {
  if (!grid) return;
  const query = searchInput.value.trim().toLowerCase();
  let results = software.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const searchable = `${item.name} ${item.category} ${item.description} ${item.features.join(' ')}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
  if (sortSelect.value === 'name') results.sort((a, b) => a.name.localeCompare(b.name));
  if (sortSelect.value === 'category') results.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  if (sortSelect.value === 'featured') results.sort((a, b) => Number(b.featured) - Number(a.featured));
  grid.innerHTML = results.map(cardTemplate).join('');
  resultCount.textContent = String(results.length).padStart(2, '0');
  emptyState.hidden = results.length !== 0;
  grid.hidden = results.length === 0;
}

if (grid) {
  if (activeCategory !== 'All') {
    document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('active', chip.dataset.category === activeCategory));
  }
  searchInput.addEventListener('input', renderSoftware);
  sortSelect.addEventListener('change', renderSoftware);
  document.querySelectorAll('.filter-chip').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.remove('active'));
      button.classList.add('active');
      activeCategory = button.dataset.category;
      renderSoftware();
    });
  });
  document.getElementById('resetFilters').addEventListener('click', () => {
    searchInput.value = '';
    activeCategory = 'All';
    document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('active', chip.dataset.category === 'All'));
    renderSoftware();
  });
  renderSoftware();
}

const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenu) {
  mobileMenu.addEventListener('click', () => {
    const nav = document.querySelector('.main-nav');
    const expanded = mobileMenu.getAttribute('aria-expanded') === 'true';
    mobileMenu.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('mobile-open', !expanded);
  });
  document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
    document.querySelector('.main-nav').classList.remove('mobile-open');
    mobileMenu.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      document.querySelector('.main-nav').classList.remove('mobile-open');
      mobileMenu.setAttribute('aria-expanded', 'false');
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && searchInput) {
      event.preventDefault();
      searchInput.focus();
    }
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const productPage = document.querySelector('[data-product-page]');
if (productPage) {
  const item = software.find(product => product.id === productPage.dataset.productPage);
  if (item) {
    const setText = (id, value) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    };
    setText('productStatus', item.status.toUpperCase());
    setText('productName', item.name);
    setText('productNameHeading', item.name);
    setText('productCategory', item.category);
    setText('productLead', item.description);
    setText('productDescription', item.longDescription || item.description);
    setText('productVersion', item.version);
    setText('productSystems', item.system);
    setText('productFormat', item.format);
    setText('productRequirements', item.requirements);
    setText('productReleaseDate', item.releaseDate);
    setText('productSha256', item.sha256 || 'Not provided');
    setText('productIcon', item.initials);
    const iconGlyph = document.getElementById('productIconGlyph');
    if (iconGlyph) iconGlyph.textContent = item.glyph;
    const download = document.getElementById('productDownload');
    if (download) {
      if (item.downloadUrl) {
        download.href = `../${item.downloadUrl}`;
        download.download = '';
        download.removeAttribute('aria-disabled');
        download.classList.remove('disabled-button');
        download.textContent = 'Download for Windows ↓';
      } else {
        download.href = '#';
        download.setAttribute('aria-disabled', 'true');
        download.classList.add('disabled-button');
        download.textContent = 'Package coming soon';
      }
    }
  }
}
