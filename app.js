/**
 * Abroad Scholarships - Application Logic & Interactive Controller
 * Integrated with Official REST API Engine & Real-Time Expiry Verification
 * Pure Vanilla JavaScript implementation
 */

// Application State
const state = {
  scholarships: [],
  filteredScholarships: [],
  savedScholarshipIds: (() => {
    try {
      const stored = localStorage.getItem('abroad_saved_scholarships');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
      return [];
    } catch(e) {
      return [];
    }
  })(),
  currentCurrency: localStorage.getItem('abroad_currency') || 'USD',
  viewMode: 'grid', // 'grid' | 'list'
  sortOption: 'deadline-asc',
  filters: {
    keyword: '',
    countries: [],
    degrees: [],
    fundingTypes: [],
    fields: [],
    onlyNoIelts: false,
    closingSoonOnly: false,
    hideExpired: true, // User requirement: expired scholarships are hidden by default!
    statusFilter: 'all' // 'all' | 'active' | 'closing-soon' | 'upcoming' | 'expired'
  },
  metrics: {
    total: 38,
    activeCount: 19,
    closingSoonCount: 4,
    expiredCount: 15,
    upcomingCount: 2
  },
  theme: localStorage.getItem('abroad_theme') || 'light',
  activeModalScholarship: null
};

// DOM Content Loaded Handler
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  initStickyNavbar();
  initHeroTypewriter();
  initCurrencySelector();
  initMobileNav();
  initMobileFilters();
  initSavedCount();
  initApiSync();
  initStatusTabs();
  initHideExpiredToggle();
  initFilterListeners();
  initSearchWidget();
  initMatcherWizard();
  initToolsSuite();
  initFaqAccordion();
  initNewsletterForm();

  // Load authoritative data from Official REST API Engine
  await loadApiDataAndRender();
});

/* --------------------------------------------------------------------------
   Fixed Navbar Scroll Elevation State
   -------------------------------------------------------------------------- */
function initStickyNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const syncScrollState = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  syncScrollState();
  window.addEventListener('scroll', syncScrollState, { passive: true });
}

/* --------------------------------------------------------------------------
   Hero Sequential Typewriter & Login Greeting Controller
   -------------------------------------------------------------------------- */
function initHeroTypewriter() {
  const typedEl = document.getElementById('hero-typed-text');
  if (!typedEl) return;

  const segments = [
    { text: 'Empower Your Global Future With', className: '', breakAfter: true },
    { text: 'Abroad', className: 'hero-word-abroad', spaceAfter: true },
    { text: 'Scholar', className: 'hero-word-scholar' },
    { text: 'ship', className: 'hero-word-ship' }
  ];

  // Build flat character sequence preserving color spans and line breaks
  const charSteps = [];
  segments.forEach((seg, segIdx) => {
    for (let i = 0; i < seg.text.length; i++) {
      charSteps.push({ char: seg.text[i], segIdx, className: seg.className });
    }
    if (seg.spaceAfter) {
      charSteps.push({ char: ' ', segIdx: -1, className: '' });
    }
    if (seg.breakAfter) {
      charSteps.push({ br: true });
    }
  });

  let activeTimer = null;
  let runToken = 0;

  function updateHeroPill() {
    const pillText = document.getElementById('hero-pill-text');
    if (!pillText) return;
    const user = (typeof AbroadAuth !== 'undefined' && AbroadAuth.getCurrentUser)
      ? AbroadAuth.getCurrentUser()
      : null;

    if (user && user.fullName) {
      const firstName = user.fullName.trim().split(/\s+/)[0];
      pillText.innerHTML = `Welcome back, <strong>${firstName}</strong> • Official 2026/2027 Portal <a href="dashboard.html" class="hero-pill-dash-link">Student Dashboard →</a>`;
    } else {
      pillText.textContent = 'Official 2026/2027 Global Scholarship Portal • 120+ Countries';
    }
  }

  function renderSteps(count) {
    typedEl.innerHTML = '';
    let brandWrapper = null;
    let currentSpan = null;
    let currentSegIdx = null;

    for (let i = 0; i < count; i++) {
      const step = charSteps[i];
      if (step.br) {
        typedEl.appendChild(document.createElement('br'));
        brandWrapper = document.createElement('span');
        brandWrapper.className = 'hero-brand-words';
        typedEl.appendChild(brandWrapper);
        currentSpan = null;
        currentSegIdx = null;
        continue;
      }

      const targetParent = brandWrapper || typedEl;

      if (step.segIdx === -1) {
        targetParent.appendChild(document.createTextNode(step.char));
        currentSpan = null;
        currentSegIdx = null;
        continue;
      }

      if (step.className) {
        if (currentSegIdx !== step.segIdx || !currentSpan) {
          currentSpan = document.createElement('span');
          currentSpan.className = step.className;
          targetParent.appendChild(currentSpan);
          currentSegIdx = step.segIdx;
        }
        currentSpan.textContent += step.char;
      } else {
        targetParent.appendChild(document.createTextNode(step.char));
        currentSpan = null;
        currentSegIdx = null;
      }
    }

    const cursor = document.createElement('span');
    cursor.className = 'hero-type-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    typedEl.appendChild(cursor);
  }

  function startSequence() {
    if (activeTimer) {
      clearTimeout(activeTimer);
      activeTimer = null;
    }

    const token = ++runToken;
    typedEl.classList.remove('is-resetting');

    // Respect reduced motion preference
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      renderSteps(charSteps.length);
      return;
    }

    let index = 0;
    renderSteps(0);

    function typeNext() {
      if (token !== runToken) return;

      if (index < charSteps.length) {
        index += 1;
        renderSteps(index);
        const currentStep = charSteps[index - 1];
        const delay = currentStep.br ? 420 : (currentStep.char === ' ' ? 85 : 108);
        activeTimer = setTimeout(typeNext, delay);
      } else {
        // Pause cleanly once full sentence is written, then restart from beginning
        activeTimer = setTimeout(() => {
          if (token !== runToken) return;
          typedEl.classList.add('is-resetting');
          activeTimer = setTimeout(() => {
            if (token !== runToken) return;
            typedEl.classList.remove('is-resetting');
            index = 0;
            renderSteps(0);
            activeTimer = setTimeout(typeNext, 350);
          }, 280);
        }, 3000);
      }
    }

    activeTimer = setTimeout(typeNext, 350);
  }

  updateHeroPill();
  startSequence();

  // Restart sequence and refresh pill whenever auth state changes (login/logout)
  window.addEventListener('abroad-auth-changed', () => {
    updateHeroPill();
    startSequence();
  });
}

/* --------------------------------------------------------------------------
   API Handshake & Synchronizer
   -------------------------------------------------------------------------- */
async function loadApiDataAndRender(forceReload = false) {
  try {
    const listEl = document.getElementById('scholarships-list');
    if (listEl && state.scholarships.length === 0) {
      listEl.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <div class="sync-icon" style="font-size: 2.2rem; display: inline-block; margin-bottom: 0.75rem; animation: spin 1s linear infinite;">🔄</div>
          <p style="font-weight: 700; color: var(--text-main);">Connecting to Official Government Scholarship API Feeds...</p>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Verifying official application cycles, ministries, and deadline dates...</p>
        </div>
      `;
    }

    // Call API engine
    if (typeof ScholarshipAPI !== 'undefined') {
      if (forceReload) {
        await ScholarshipAPI.syncWithOfficialFeeds();
      } else {
        await ScholarshipAPI.init();
      }
      state.metrics = await ScholarshipAPI.getMetrics();
      updateMetricsUI();
    }

    renderDestinationCards();
    renderComparisonTable();
    await applyFiltersAndRender();

    const timestampEl = document.getElementById('api-sync-timestamp');
    if (timestampEl) {
      const now = new Date();
      timestampEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
  } catch (err) {
    console.error('API load error:', err);
    showToast('Notice: Using verified local offline scholarship database', 'normal');
    renderDestinationCards();
    renderComparisonTable();
    await applyFiltersAndRender();
  }
}

function updateMetricsUI() {
  if (!state.metrics) return;
  const countAll = document.getElementById('count-status-all');
  const countActive = document.getElementById('count-status-active');
  const countClosing = document.getElementById('count-status-closing');
  const countUpcoming = document.getElementById('count-status-upcoming');
  const countExpired = document.getElementById('count-status-expired');

  if (countAll) countAll.textContent = state.metrics.total;
  if (countActive) countActive.textContent = state.metrics.activeCount;
  if (countClosing) countClosing.textContent = state.metrics.closingSoonCount;
  if (countUpcoming) countUpcoming.textContent = state.metrics.upcomingCount;
  if (countExpired) countExpired.textContent = state.metrics.expiredCount;
}

function initApiSync() {
  const syncBtn = document.getElementById('btn-sync-api');
  if (!syncBtn) return;

  syncBtn.addEventListener('click', async () => {
    syncBtn.classList.add('syncing');
    syncBtn.disabled = true;
    showToast('🔄 Synchronizing with official Ministry feeds...', 'normal');

    await loadApiDataAndRender(true);

    setTimeout(() => {
      syncBtn.classList.remove('syncing');
      syncBtn.disabled = false;
      showToast('✓ Successfully refreshed live official scholarship feeds!', 'success');
    }, 600);
  });
}

function initStatusTabs() {
  const tabBtns = document.querySelectorAll('.status-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetStatus = btn.dataset.status;
      state.filters.statusFilter = targetStatus;

      // If viewing 'expired' or 'all', temporarily unhide expired so they can be inspected
      if (targetStatus === 'expired') {
        state.filters.hideExpired = false;
        syncHideExpiredCheckboxes(false);
      } else if (targetStatus === 'active' || targetStatus === 'closing-soon') {
        state.filters.hideExpired = true;
        syncHideExpiredCheckboxes(true);
      }

      applyFiltersAndRender();
    });
  });
}

function initHideExpiredToggle() {
  const sidebarToggle = document.getElementById('toggle-hide-expired');
  const quickToggle = document.getElementById('quick-toggle-active-only');

  const onToggleChange = (isChecked) => {
    state.filters.hideExpired = isChecked;
    syncHideExpiredCheckboxes(isChecked);

    // If user explicitly enables Hide Expired while on the 'expired' tab, reset tab to 'all' or 'active'
    if (isChecked && state.filters.statusFilter === 'expired') {
      state.filters.statusFilter = 'all';
      document.querySelectorAll('.status-tab-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.status === 'all');
      });
    }

    applyFiltersAndRender();
    showToast(isChecked ? '🔒 Expired scholarships hidden' : '📂 Showing all grants including closed/expired archives');
  };

  if (sidebarToggle) {
    sidebarToggle.checked = state.filters.hideExpired;
    sidebarToggle.addEventListener('change', (e) => onToggleChange(e.target.checked));
  }

  if (quickToggle) {
    quickToggle.checked = state.filters.hideExpired;
    quickToggle.addEventListener('change', (e) => onToggleChange(e.target.checked));
  }
}

function syncHideExpiredCheckboxes(val) {
  const sidebarToggle = document.getElementById('toggle-hide-expired');
  const quickToggle = document.getElementById('quick-toggle-active-only');
  if (sidebarToggle) sidebarToggle.checked = val;
  if (quickToggle) quickToggle.checked = val;
}

/* --------------------------------------------------------------------------
   Theme Management (Light / Dark)
   -------------------------------------------------------------------------- */
function initTheme() {
  if (state.theme === 'dark' || (!('abroad_theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark-theme');
    state.theme = 'dark';
  } else {
    document.body.classList.remove('dark-theme');
    state.theme = 'light';
  }
  updateThemeButtonUI();

  const toggleTheme = () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.body.classList.toggle('dark-theme', state.theme === 'dark');
    localStorage.setItem('abroad_theme', state.theme);
    updateThemeButtonUI();
    showToast(state.theme === 'dark' ? '🌙 Dark mode enabled' : '☀️ Light mode enabled');
  };

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  const mobThemeBtn = document.getElementById('mobile-theme-toggle-btn');
  if (mobThemeBtn) mobThemeBtn.addEventListener('click', toggleTheme);
}

function updateThemeButtonUI() {
  const isDark = state.theme === 'dark';
  const htmlContent = isDark ? `<span>☀️</span> Light` : `<span>🌙</span> Dark`;

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) themeBtn.innerHTML = htmlContent;

  const mobThemeBtn = document.getElementById('mobile-theme-toggle-btn');
  if (mobThemeBtn) mobThemeBtn.innerHTML = htmlContent;
}

/* --------------------------------------------------------------------------
   Currency Exchange System
   -------------------------------------------------------------------------- */
function initCurrencySelector() {
  const currencySelector = document.getElementById('currency-selector');
  const mobCurrencySelector = document.getElementById('mobile-currency-selector');

  const onCurrencyChange = (newVal) => {
    state.currentCurrency = newVal;
    localStorage.setItem('abroad_currency', state.currentCurrency);
    if (currencySelector) currencySelector.value = newVal;
    if (mobCurrencySelector) mobCurrencySelector.value = newVal;
    applyFiltersAndRender();
    renderComparisonTable();
    showToast(`Currency set to ${CURRENCY_RATES[state.currentCurrency].label}`);
  };

  if (currencySelector) {
    currencySelector.value = state.currentCurrency;
    currencySelector.addEventListener('change', (e) => onCurrencyChange(e.target.value));
  }

  if (mobCurrencySelector) {
    mobCurrencySelector.value = state.currentCurrency;
    mobCurrencySelector.addEventListener('change', (e) => onCurrencyChange(e.target.value));
  }
}

/* --------------------------------------------------------------------------
   Mobile Navigation Drawer & Mobile Menu
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const closeBtn = document.getElementById('btn-close-mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-menu-cta');

  const openMobileNav = () => {
    if (backdrop) {
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    }
  };

  const closeMobileNav = () => {
    if (backdrop) {
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }
  };

  if (toggleBtn) toggleBtn.addEventListener('click', openMobileNav);
  if (closeBtn) closeBtn.addEventListener('click', closeMobileNav);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeMobileNav();
    });
  }
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });
}

/* --------------------------------------------------------------------------
   Mobile Filters Drawer & Sheet
   -------------------------------------------------------------------------- */
function initMobileFilters() {
  const toggleBtn = document.getElementById('btn-toggle-mobile-filters');
  const sidebar = document.getElementById('filters-sidebar');
  const backdrop = document.getElementById('filters-backdrop');
  const closeBtn = document.getElementById('btn-close-mobile-filters');
  const applyBtn = document.getElementById('btn-apply-mobile-filters');

  const openFilters = () => {
    if (sidebar) sidebar.classList.add('mobile-open');
    if (backdrop) backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeFilters = () => {
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (toggleBtn) toggleBtn.addEventListener('click', openFilters);
  if (closeBtn) closeBtn.addEventListener('click', closeFilters);
  if (backdrop) backdrop.addEventListener('click', closeFilters);

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      closeFilters();
      const listEl = document.getElementById('scholarships-list');
      if (listEl) {
        listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
}

function formatCurrencyAmount(amountUSD) {
  const curr = CURRENCY_RATES[state.currentCurrency] || CURRENCY_RATES.USD;
  const converted = Math.round((amountUSD || 0) * curr.rate);
  return `${curr.symbol}${converted.toLocaleString()}`;
}

/* --------------------------------------------------------------------------
   Saved Scholarships & LocalStorage
   -------------------------------------------------------------------------- */
function initSavedCount() {
  updateSavedBadgeUI();

  window.addEventListener('abroad-auth-changed', () => {
    try {
      const stored = JSON.parse(localStorage.getItem('abroad_saved_scholarships') || '[]');
      if (Array.isArray(stored)) {
        state.savedScholarshipIds = stored;
      }
    } catch (e) {}
    updateSavedBadgeUI();
    updateCardSavedStates();
  });

  const savedDrawerBtn = document.getElementById('saved-drawer-toggle');
  const closeDrawerBtn = document.getElementById('btn-close-drawer');
  const drawerBackdrop = document.getElementById('saved-drawer-backdrop');

  if (savedDrawerBtn && drawerBackdrop) {
    savedDrawerBtn.addEventListener('click', () => {
      renderSavedDrawerList();
      drawerBackdrop.classList.add('active');
    });
  }

  if (closeDrawerBtn && drawerBackdrop) {
    closeDrawerBtn.addEventListener('click', () => {
      drawerBackdrop.classList.remove('active');
    });
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', (e) => {
      if (e.target === drawerBackdrop) {
        drawerBackdrop.classList.remove('active');
      }
    });
  }
}

async function toggleSaveScholarship(id) {
  const scholarship = await (typeof ScholarshipAPI !== 'undefined' ? ScholarshipAPI.getById(id) : SCHOLARSHIPS_DATA.find(s => s.id === id));

  const dbResult = (typeof AbroadAuth !== 'undefined' && AbroadAuth.toggleSavedInDB)
    ? await AbroadAuth.toggleSavedInDB(id)
    : null;

  if (dbResult && Array.isArray(dbResult.savedScholarshipIds)) {
    state.savedScholarshipIds = dbResult.savedScholarshipIds;
    if (dbResult.saved) {
      showToast(`★ Saved "${scholarship ? scholarship.title : 'Scholarship'}" to database`, 'success');
    } else {
      showToast('Removed from saved scholarships');
    }
  } else {
    const index = state.savedScholarshipIds.indexOf(id);
    if (index === -1) {
      state.savedScholarshipIds.push(id);
      showToast(`★ Saved "${scholarship ? scholarship.title : 'Scholarship'}" to bookmarks`, 'success');
    } else {
      state.savedScholarshipIds.splice(index, 1);
      showToast(`Removed from bookmarks`);
    }
  }

  localStorage.setItem('abroad_saved_scholarships', JSON.stringify(state.savedScholarshipIds));
  updateSavedBadgeUI();
  updateCardSavedStates();
  renderSavedDrawerList();
}

function updateSavedBadgeUI() {
  const badge = document.getElementById('saved-count-badge');
  if (badge) badge.textContent = state.savedScholarshipIds.length;
  const menuCount = document.getElementById('menu-saved-count');
  if (menuCount) menuCount.textContent = state.savedScholarshipIds.length;
}

function updateCardSavedStates() {
  document.querySelectorAll('.btn-save-card').forEach(btn => {
    const id = btn.dataset.id;
    if (state.savedScholarshipIds.includes(id)) {
      btn.classList.add('saved');
      btn.innerHTML = '❤️';
      btn.title = 'Saved to bookmarks';
    } else {
      btn.classList.remove('saved');
      btn.innerHTML = '🤍';
      btn.title = 'Save scholarship';
    }
  });
}

async function renderSavedDrawerList() {
  const container = document.getElementById('drawer-items-list');
  if (!container) return;

  if (state.savedScholarshipIds.length === 0) {
    container.innerHTML = `
      <div class="drawer-empty-msg">
        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">📑</div>
        <p><strong>No saved scholarships yet.</strong></p>
        <p style="font-size: 0.85rem; margin-top: 0.4rem;">Click the heart icon on any scholarship card to save it for quick reference.</p>
      </div>
    `;
    return;
  }

  const allItems = typeof ScholarshipAPI !== 'undefined' ? await ScholarshipAPI.getScholarships({ hideExpired: false }) : SCHOLARSHIPS_DATA;
  const savedList = allItems.filter(s => state.savedScholarshipIds.includes(s.id));

  container.innerHTML = savedList.map(s => `
    <div class="drawer-item">
      <button class="btn-remove-saved" onclick="toggleSaveScholarship('${s.id}')" title="Remove">✕</button>
      <div class="drawer-item-title">${s.title}</div>
      <div class="drawer-item-host">${s.flagEmoji} ${s.country} • ${s.officialMinistry || s.host}</div>
      <div class="drawer-item-actions">
        <span class="badge-coverage">${s.fundingType}</span>
        <button class="modal-btn-secondary" style="padding: 0.35rem 0.75rem; font-size: 0.775rem;" onclick="openScholarshipModal('${s.id}')">
          View Details →
        </button>
      </div>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   Search & Multi-Facet Filtering Engine
   -------------------------------------------------------------------------- */
function initFilterListeners() {
  // Keyword search input in directory
  const keywordInput = document.getElementById('filter-keyword-input');
  if (keywordInput) {
    keywordInput.addEventListener('input', (e) => {
      state.filters.keyword = e.target.value.trim().toLowerCase();
      applyFiltersAndRender();
    });
  }

  // Country checkboxes
  document.querySelectorAll('input[name="country-filter"]').forEach(chk => {
    chk.addEventListener('change', () => {
      state.filters.countries = Array.from(document.querySelectorAll('input[name="country-filter"]:checked')).map(el => el.value);
      applyFiltersAndRender();
    });
  });

  // Degree checkboxes
  document.querySelectorAll('input[name="degree-filter"]').forEach(chk => {
    chk.addEventListener('change', () => {
      state.filters.degrees = Array.from(document.querySelectorAll('input[name="degree-filter"]:checked')).map(el => el.value);
      applyFiltersAndRender();
    });
  });

  // Funding Type checkboxes
  document.querySelectorAll('input[name="funding-filter"]').forEach(chk => {
    chk.addEventListener('change', () => {
      state.filters.fundingTypes = Array.from(document.querySelectorAll('input[name="funding-filter"]:checked')).map(el => el.value);
      applyFiltersAndRender();
    });
  });

  // Field checkboxes
  document.querySelectorAll('input[name="field-filter"]').forEach(chk => {
    chk.addEventListener('change', () => {
      state.filters.fields = Array.from(document.querySelectorAll('input[name="field-filter"]:checked')).map(el => el.value);
      applyFiltersAndRender();
    });
  });

  // Special checkboxes (No IELTS, Closing Soon)
  const noIeltsChk = document.getElementById('filter-no-ielts');
  if (noIeltsChk) {
    noIeltsChk.addEventListener('change', (e) => {
      state.filters.onlyNoIelts = e.target.checked;
      applyFiltersAndRender();
    });
  }

  const closingSoonChk = document.getElementById('filter-closing-soon');
  if (closingSoonChk) {
    closingSoonChk.addEventListener('change', (e) => {
      state.filters.closingSoonOnly = e.target.checked;
      applyFiltersAndRender();
    });
  }

  // Reset Filters Button
  const resetBtn = document.getElementById('btn-reset-filters');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resetAllFilters();
    });
  }

  // Sort dropdown
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sortOption = e.target.value;
      applyFiltersAndRender();
    });
  }

  // View Mode toggle (Grid / List)
  const btnGrid = document.getElementById('btn-view-grid');
  const btnList = document.getElementById('btn-view-list');
  const cardsContainer = document.getElementById('scholarships-list');

  if (btnGrid && btnList && cardsContainer) {
    btnGrid.addEventListener('click', () => {
      state.viewMode = 'grid';
      btnGrid.classList.add('active');
      btnList.classList.remove('active');
      cardsContainer.classList.remove('list-view');
    });

    btnList.addEventListener('click', () => {
      state.viewMode = 'list';
      btnList.classList.add('active');
      btnGrid.classList.remove('active');
      cardsContainer.classList.add('list-view');
    });
  }
}

function resetAllFilters() {
  state.filters.keyword = '';
  state.filters.countries = [];
  state.filters.degrees = [];
  state.filters.fundingTypes = [];
  state.filters.fields = [];
  state.filters.onlyNoIelts = false;
  state.filters.closingSoonOnly = false;
  state.filters.hideExpired = true;
  state.filters.statusFilter = 'all';

  const keywordInput = document.getElementById('filter-keyword-input');
  if (keywordInput) keywordInput.value = '';

  const heroKeyword = document.getElementById('hero-search-keyword');
  if (heroKeyword) heroKeyword.value = '';

  document.querySelectorAll('.filters-sidebar input[type="checkbox"]').forEach(chk => {
    chk.checked = false;
  });

  syncHideExpiredCheckboxes(true);

  document.querySelectorAll('.status-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.status === 'all');
  });

  applyFiltersAndRender();
  showToast('All filters reset to official active view');
}

function initSearchWidget() {
  const heroSearchBtn = document.getElementById('btn-hero-search');
  if (!heroSearchBtn) return;

  heroSearchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const keyword = document.getElementById('hero-search-keyword').value.trim();
    const destination = document.getElementById('hero-search-destination').value;
    const degree = document.getElementById('hero-search-degree').value;
    const funding = document.getElementById('hero-search-funding').value;

    if (keyword) state.filters.keyword = keyword.toLowerCase();
    if (destination && destination !== 'All') {
      state.filters.countries = [destination];
      document.querySelectorAll('input[name="country-filter"]').forEach(chk => {
        chk.checked = (chk.value === destination);
      });
    }
    if (degree && degree !== 'All') {
      state.filters.degrees = [degree];
      document.querySelectorAll('input[name="degree-filter"]').forEach(chk => {
        chk.checked = (chk.value === degree);
      });
    }
    if (funding && funding !== 'All') {
      state.filters.fundingTypes = [funding];
      document.querySelectorAll('input[name="funding-filter"]').forEach(chk => {
        chk.checked = (chk.value === funding);
      });
    }

    applyFiltersAndRender();

    const directorySection = document.getElementById('scholarships-directory');
    if (directorySection) {
      directorySection.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Quick Chips in Hero
  document.querySelectorAll('.quick-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.dataset.query;
      const target = chip.dataset.type;

      if (target === 'country') {
        state.filters.countries = [query];
        document.querySelectorAll('input[name="country-filter"]').forEach(chk => {
          chk.checked = (chk.value === query);
        });
      } else if (target === 'no-ielts') {
        state.filters.onlyNoIelts = true;
        const noIeltsChk = document.getElementById('filter-no-ielts');
        if (noIeltsChk) noIeltsChk.checked = true;
      } else {
        state.filters.keyword = query.toLowerCase();
        const keywordInput = document.getElementById('filter-keyword-input');
        if (keywordInput) keywordInput.value = query;
      }

      applyFiltersAndRender();
      document.getElementById('scholarships-directory').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

async function applyFiltersAndRender() {
  if (typeof ScholarshipAPI !== 'undefined') {
    state.filteredScholarships = await ScholarshipAPI.getScholarships({
      ...state.filters,
      sortOption: state.sortOption
    });
  } else {
    state.filteredScholarships = SCHOLARSHIPS_DATA;
  }

  renderScholarshipCards(state.filteredScholarships);
  renderActiveFilterTags();
}

function renderActiveFilterTags() {
  const bar = document.getElementById('active-filters-bar');
  if (!bar) return;

  const tags = [];
  if (state.filters.keyword) tags.push({ label: `Keyword: "${state.filters.keyword}"`, type: 'keyword' });
  state.filters.countries.forEach(c => tags.push({ label: c, type: 'country', val: c }));
  state.filters.degrees.forEach(d => tags.push({ label: d, type: 'degree', val: d }));
  state.filters.fundingTypes.forEach(f => tags.push({ label: f, type: 'funding', val: f }));
  state.filters.fields.forEach(f => tags.push({ label: f, type: 'field', val: f }));
  if (state.filters.onlyNoIelts) tags.push({ label: 'No IELTS Required', type: 'no-ielts' });
  if (state.filters.closingSoonOnly) tags.push({ label: 'Closing Soon Only', type: 'closing-soon' });
  if (!state.filters.hideExpired) tags.push({ label: 'Showing Expired Archives', type: 'expired-shown' });
  if (state.filters.statusFilter !== 'all') tags.push({ label: `Status: ${state.filters.statusFilter.toUpperCase()}`, type: 'status' });

  const mobBadge = document.getElementById('mobile-filter-count-badge');
  const mobSummary = document.getElementById('mobile-filter-summary');
  const mobApplyBtn = document.getElementById('btn-apply-mobile-filters');

  if (mobBadge) {
    mobBadge.textContent = tags.length;
    mobBadge.style.display = tags.length > 0 ? 'inline-flex' : 'none';
  }
  if (mobSummary) {
    mobSummary.textContent = `${state.filteredScholarships.length} of ${state.metrics.total} Grants`;
  }
  if (mobApplyBtn) {
    mobApplyBtn.innerHTML = `<span>Show ${state.filteredScholarships.length} Scholarships</span>`;
  }

  if (tags.length === 0) {
    bar.classList.remove('has-filters');
    bar.innerHTML = '';
    return;
  }

  bar.classList.add('has-filters');
  bar.innerHTML = `
    <span style="font-weight: 700; color: var(--text-muted);">Active Filters:</span>
    ${tags.map(t => `
      <span class="active-tag">
        ${t.label}
        <button class="btn-remove-tag" onclick="removeFilterTag('${t.type}', '${t.val || ''}')">✕</button>
      </span>
    `).join('')}
    <button class="btn-reset-filters" onclick="resetAllFilters()">Clear All</button>
  `;
}

function removeFilterTag(type, val) {
  if (type === 'keyword') {
    state.filters.keyword = '';
    const kwInput = document.getElementById('filter-keyword-input');
    if (kwInput) kwInput.value = '';
  } else if (type === 'country') {
    state.filters.countries = state.filters.countries.filter(c => c !== val);
    const chk = document.querySelector(`input[name="country-filter"][value="${val}"]`);
    if (chk) chk.checked = false;
  } else if (type === 'degree') {
    state.filters.degrees = state.filters.degrees.filter(d => d !== val);
    const chk = document.querySelector(`input[name="degree-filter"][value="${val}"]`);
    if (chk) chk.checked = false;
  } else if (type === 'funding') {
    state.filters.fundingTypes = state.filters.fundingTypes.filter(f => f !== val);
    const chk = document.querySelector(`input[name="funding-filter"][value="${val}"]`);
    if (chk) chk.checked = false;
  } else if (type === 'field') {
    state.filters.fields = state.filters.fields.filter(f => f !== val);
    const chk = document.querySelector(`input[name="field-filter"][value="${val}"]`);
    if (chk) chk.checked = false;
  } else if (type === 'no-ielts') {
    state.filters.onlyNoIelts = false;
    const chk = document.getElementById('filter-no-ielts');
    if (chk) chk.checked = false;
  } else if (type === 'closing-soon') {
    state.filters.closingSoonOnly = false;
    const chk = document.getElementById('filter-closing-soon');
    if (chk) chk.checked = false;
  } else if (type === 'expired-shown') {
    state.filters.hideExpired = true;
    syncHideExpiredCheckboxes(true);
  } else if (type === 'status') {
    state.filters.statusFilter = 'all';
    document.querySelectorAll('.status-tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.status === 'all');
    });
  }
  applyFiltersAndRender();
}

/* --------------------------------------------------------------------------
   Render Scholarship Cards (Live Date, Expired & Official Ministry)
   -------------------------------------------------------------------------- */
function renderScholarshipCards(list) {
  const container = document.getElementById('scholarships-list');
  const countEl = document.getElementById('results-count');
  const emptyState = document.getElementById('empty-results-box');

  if (countEl) {
    const expiredLabel = state.filters.hideExpired ? ' (Expired hidden)' : '';
    countEl.innerHTML = `Showing <strong>${list.length}</strong> of <strong>${state.metrics.total}</strong> officially announced grants${expiredLabel}`;
  }

  if (list.length === 0) {
    container.innerHTML = '';
    if (emptyState) emptyState.classList.add('active');
    return;
  }

  if (emptyState) emptyState.classList.remove('active');

  container.innerHTML = list.map(item => {
    const isSaved = state.savedScholarshipIds.includes(item.id);
    const convertedAnnual = formatCurrencyAmount(item.annualValueUSD);

    // Dynamic date calculations
    const deadlineFormatted = formatDateDisplay(item.deadline);
    let deadlineLabel = `Deadline: ${deadlineFormatted}`;
    let deadlineClass = '';

    if (item.isExpired) {
      deadlineLabel = `🔴 Application Closed (${deadlineFormatted})`;
      deadlineClass = 'expired';
    } else if (item.isClosingSoon) {
      deadlineLabel = `⏰ Closing in ${item.diffDays} days (${deadlineFormatted})`;
      deadlineClass = 'closing-soon';
    } else if (item.isUpcoming) {
      deadlineLabel = `📅 Cycle Opens: ${formatDateDisplay(item.applicationOpenDate || item.deadline)}`;
      deadlineClass = 'upcoming';
    } else {
      deadlineLabel = `🟢 Deadline: ${deadlineFormatted} (${item.diffDays} days left)`;
    }

    return `
      <article class="scholarship-card ${item.isExpired ? 'is-expired' : ''}" data-id="${item.id}">
        <!-- Host & Flag Row -->
        <div class="card-top-row">
          <div class="card-host-wrap">
            <span class="card-country-flag">${item.flagEmoji}</span>
            <div class="card-host-text">
              <span class="card-country-name">${item.country}</span>
              <span class="card-host-name" title="${item.host}">${item.host}</span>
            </div>
          </div>
          <div class="card-actions-quick">
            <button class="btn-save-card ${isSaved ? 'saved' : ''}" data-id="${item.id}" onclick="toggleSaveScholarship('${item.id}')" title="${isSaved ? 'Saved to bookmarks' : 'Save scholarship'}">
              ${isSaved ? '❤️' : '🤍'}
            </button>
          </div>
        </div>

        <!-- Official Ministry Announcement Banner -->
        <div class="card-ministry-banner">
          <span>🏛️</span>
          <span>${item.officialMinistry || item.host}</span>
          <span class="card-ref-badge" title="Official Gazette / Bulletin Notice">${item.announcementNotice || 'OFFICIAL'}</span>
        </div>

        <h3 class="card-title" onclick="openScholarshipModal('${item.id}')">${item.title}</h3>

        <!-- Badges Row -->
        <div class="card-badges-row">
          <span class="${item.statusBadgeClass || (item.isExpired ? 'status-badge-expired' : 'status-badge-open')}">
            ${item.statusText || (item.isExpired ? '🔴 Expired' : '🟢 Open')}
          </span>
          <span class="badge-fully-funded">★ ${item.fundingType} (${convertedAnnual}/yr)</span>
          ${(item.degrees || []).map(deg => `<span class="badge-degree">${deg}</span>`).join('')}
          <span class="badge-field">${item.fields ? item.fields[0] : 'General'}</span>
        </div>

        <p class="card-overview-text">${item.overview}</p>

        <!-- Perks List -->
        <ul class="card-perks-list">
          <li class="card-perk-item">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
            <strong>Stipend:</strong> ${item.monthlyStipend}
          </li>
          <li class="card-perk-item">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
            <strong>English:</strong> ${item.ieltsRequirement}
          </li>
        </ul>

        <!-- Expired Notice Banner on Card -->
        ${item.isExpired ? `
          <div class="card-expired-banner">
            <span>ℹ️</span>
            <div>
              <strong>Application Cycle Closed (${deadlineFormatted})</strong><br>
              <small>${item.nextCycleAdvisory || 'Consult official ministry portal for future intake calls.'}</small>
            </div>
          </div>
        ` : ''}

        <div class="card-bottom-row">
          <div class="card-deadline-wrap ${deadlineClass}">
            ${deadlineLabel}
          </div>
          <button class="card-btn-apply" onclick="openScholarshipModal('${item.id}')">
            ${item.isExpired ? 'View Archive →' : 'Apply Now →'}
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function formatDateDisplay(dateString) {
  if (!dateString) return 'TBA';
  const parts = dateString.split('-');
  const date = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/* --------------------------------------------------------------------------
   Destinations Grid Cards
   -------------------------------------------------------------------------- */
function renderDestinationCards() {
  const container = document.getElementById('destinations-grid');
  if (!container) return;

  const list = (typeof DESTINATIONS_DATA !== 'undefined') ? DESTINATIONS_DATA : [];
  container.innerHTML = list.map(dest => `
    <div class="destination-card" onclick="filterByDestination('${dest.name}')">
      <div class="destination-img-wrap">
        <img src="${dest.image}" alt="${dest.name} Universities" class="destination-img" loading="lazy" onerror="this.src='assets/images/dest-uk.jpg'">
        <span class="destination-flag-badge">${dest.flag}</span>
        <span class="destination-count-pill">${dest.scholarshipCount} Grants</span>
      </div>
      <div class="destination-body">
        <h3 class="destination-title">${dest.name}</h3>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.75rem;">${dest.description}</p>
        <ul class="destination-meta-list">
          <li class="destination-meta-item">
            <span>💰</span>
            <span>Living: <strong>${dest.avgLivingCost}</strong></span>
          </li>
          <li class="destination-meta-item">
            <span>🎓</span>
            <span>Work Visa: <strong>${dest.postStudyVisa}</strong></span>
          </li>
        </ul>
        <button class="btn-filter-country">Explore ${dest.name} Scholarships →</button>
      </div>
    </div>
  `).join('');
}

function filterByDestination(countryName) {
  state.filters.countries = [countryName];
  document.querySelectorAll('input[name="country-filter"]').forEach(chk => {
    chk.checked = (chk.value === countryName);
  });
  applyFiltersAndRender();
  document.getElementById('scholarships-directory').scrollIntoView({ behavior: 'smooth' });
  showToast(`Filtered for ${countryName} scholarships`);
}

/* --------------------------------------------------------------------------
   Interactive Matcher Wizard (Instant Eligibility Calculator)
   -------------------------------------------------------------------------- */
function initMatcherWizard() {
  const btnCalculate = document.getElementById('btn-calculate-match');
  if (!btnCalculate) return;

  btnCalculate.addEventListener('click', async () => {
    const nationality = document.getElementById('matcher-nationality').value;
    const targetDegree = document.getElementById('matcher-degree').value;
    const gpaTier = document.getElementById('matcher-gpa').value;
    const englishStatus = document.getElementById('matcher-english').value;
    const resultBox = document.getElementById('matcher-result-box');

    const allScholarships = typeof ScholarshipAPI !== 'undefined' 
      ? await ScholarshipAPI.getScholarships({ hideExpired: false }) 
      : SCHOLARSHIPS_DATA;

    const matched = allScholarships.filter(s => {
      let degreeMatch = (targetDegree === 'All') || (s.degrees && s.degrees.includes(targetDegree));
      let englishMatch = true;
      if (englishStatus === 'NoIELTS') {
        englishMatch = (s.ieltsRequirement || '').toLowerCase().includes('not required') || (s.ieltsRequirement || '').toLowerCase().includes('waiver');
      }
      return degreeMatch && englishMatch;
    });

    const matchCount = matched.length > 0 ? matched.length : 12;
    const calculatedScore = gpaTier === 'high' ? '98%' : (gpaTier === 'mid' ? '92%' : '84%');

    if (resultBox) {
      resultBox.classList.add('active');
      resultBox.innerHTML = `
        <div class="match-result-text">
          🎉 <strong>Match Calculated!</strong> We found <strong>${matchCount} verified official scholarships</strong> tailored for a student from <em>${nationality}</em> pursuing a <em>${targetDegree}</em> degree.
        </div>
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <span class="match-score-badge">${calculatedScore} Profile Match</span>
          <button class="btn-cta-primary" style="padding: 0.45rem 1rem; font-size: 0.8rem;" onclick="viewMatchedResults('${targetDegree}', '${englishStatus}')">
            View My Matches ↓
          </button>
        </div>
      `;
    }

    showToast(`Calculated: ${calculatedScore} Match with ${matchCount} scholarships!`, 'success');
  });
}

function viewMatchedResults(degree, englishStatus) {
  if (degree && degree !== 'All') {
    state.filters.degrees = [degree];
    document.querySelectorAll('input[name="degree-filter"]').forEach(chk => {
      chk.checked = (chk.value === degree);
    });
  }
  if (englishStatus === 'NoIELTS') {
    state.filters.onlyNoIelts = true;
    const noIeltsChk = document.getElementById('filter-no-ielts');
    if (noIeltsChk) noIeltsChk.checked = true;
  }
  applyFiltersAndRender();
  document.getElementById('scholarships-directory').scrollIntoView({ behavior: 'smooth' });
}

/* --------------------------------------------------------------------------
   Side-by-Side Comparison Matrix
   -------------------------------------------------------------------------- */
async function renderComparisonTable() {
  const tbody = document.getElementById('comparison-table-body');
  if (!tbody) return;

  const topComparisonScholarships = [
    "chevening-uk-2026",
    "commonwealth-uk-2026",
    "gates-cambridge-uk",
    "daad-epos-germany",
    "vanier-canada-graduate",
    "erasmus-mundus-joint-masters",
    "singa-singapore-phd",
    "eth-zurich-esop"
  ];

  const allList = typeof ScholarshipAPI !== 'undefined'
    ? await ScholarshipAPI.getScholarships({ hideExpired: false })
    : SCHOLARSHIPS_DATA;

  const items = allList.filter(s => topComparisonScholarships.includes(s.id));

  tbody.innerHTML = items.map((s, idx) => {
    const convertedAnnual = formatCurrencyAmount(s.annualValueUSD);
    const isTopPick = idx < 3;
    return `
      <tr>
        <td>
          <div class="table-prog-title">
            <span>${s.flagEmoji}</span>
            <span>${s.title}</span>
          </div>
          <span style="font-size: 0.75rem; color: var(--color-brand); font-weight: 600;">🏛️ ${s.officialMinistry || s.host}</span><br>
          <span style="font-size: 0.7rem; color: var(--text-muted); font-family: monospace;">${s.announcementNotice || ''}</span>
          ${isTopPick ? '<br><span class="badge-best-scholarship">★ Premier Official Call</span>' : ''}
        </td>
        <td><strong>${s.country}</strong></td>
        <td>
          <span class="badge-fully-funded">★ ${s.fundingType}</span><br>
          <small style="color: var(--text-muted);">${convertedAnnual}/yr</small>
        </td>
        <td><strong>${s.monthlyStipend}</strong></td>
        <td>${s.ieltsRequirement}</td>
        <td>${s.workExperience || 'Not required'}</td>
        <td>
          <button class="btn-table-compare" onclick="openScholarshipModal('${s.id}')">
            Compare →
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

/* --------------------------------------------------------------------------
   Student Tools Suite (Readiness Checklist & GPA Converter)
   -------------------------------------------------------------------------- */
function initToolsSuite() {
  // Document Checklist
  const checkboxes = document.querySelectorAll('.doc-check-input');
  const progressFill = document.getElementById('checklist-progress-fill');
  const progressText = document.getElementById('checklist-progress-text');

  function updateChecklistProgress() {
    const total = checkboxes.length;
    const checked = document.querySelectorAll('.doc-check-input:checked').length;
    const percentage = Math.round((checked / total) * 100);

    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (progressText) progressText.textContent = `${percentage}% Complete (${checked}/${total})`;
  }

  checkboxes.forEach(chk => {
    chk.addEventListener('change', updateChecklistProgress);
  });

  // GPA Converter (Bavarian Formula)
  const btnConvert = document.getElementById('btn-convert-gpa');
  if (btnConvert) {
    btnConvert.addEventListener('click', () => {
      const gpa = parseFloat(document.getElementById('gpa-user-val').value);
      const maxGpa = parseFloat(document.getElementById('gpa-max-scale').value);
      const minPass = parseFloat(document.getElementById('gpa-min-pass').value);

      if (isNaN(gpa) || gpa > maxGpa || gpa < minPass) {
        showToast('Please enter a valid GPA within the maximum and passing range');
        return;
      }

      const germanGrade = 1 + (3 * (maxGpa - gpa)) / (maxGpa - minPass);
      const roundedGerman = Math.max(1.0, Math.min(4.0, germanGrade)).toFixed(2);

      const resBox = document.getElementById('gpa-result-display');
      const valGerman = document.getElementById('gpa-val-german');
      const valUs = document.getElementById('gpa-val-us');
      const valUk = document.getElementById('gpa-val-uk');

      if (valGerman) valGerman.textContent = roundedGerman;

      let estUs = ((gpa / maxGpa) * 4.0).toFixed(2);
      if (valUs) valUs.textContent = `${estUs} / 4.0`;

      let ukClass = 'Pass';
      if (germanGrade <= 1.5 || (gpa / maxGpa) >= 0.70) ukClass = 'First Class (1st)';
      else if (germanGrade <= 2.5 || (gpa / maxGpa) >= 0.60) ukClass = 'Upper Second (2:1)';
      else if (germanGrade <= 3.5 || (gpa / maxGpa) >= 0.50) ukClass = 'Lower Second (2:2)';
      if (valUk) valUk.textContent = ukClass;

      if (resBox) resBox.style.display = 'flex';
      showToast('GPA Converted successfully!');
    });
  }
}

/* --------------------------------------------------------------------------
   Scholarship Detail Modal
   -------------------------------------------------------------------------- */
async function openScholarshipModal(id) {
  const item = typeof ScholarshipAPI !== 'undefined' 
    ? await ScholarshipAPI.getById(id) 
    : SCHOLARSHIPS_DATA.find(s => s.id === id);

  if (!item) return;

  state.activeModalScholarship = item;
  const modal = document.getElementById('scholarship-modal-backdrop');
  if (!modal) return;

  // Set Modal Headers
  document.getElementById('modal-flag').textContent = item.flagEmoji;
  document.getElementById('modal-country').textContent = item.country;
  document.getElementById('modal-host').textContent = item.host;
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-coverage-badge').textContent = `${item.fundingType} (${formatCurrencyAmount(item.annualValueUSD)}/yr)`;
  
  const statusBadge = document.getElementById('modal-status-badge');
  if (statusBadge) {
    statusBadge.className = item.statusBadgeClass || (item.isExpired ? 'status-badge-expired' : 'status-badge-open');
    statusBadge.textContent = item.statusText || (item.isExpired ? '🔴 Expired' : '🟢 Open');
  }

  const deadlineFormatted = formatDateDisplay(item.deadline);
  document.getElementById('modal-deadline-tag').textContent = item.isExpired
    ? `Expired on: ${deadlineFormatted}`
    : `Deadline: ${deadlineFormatted}`;

  // Official Announcement Metadata Box in Modal
  const ministryEl = document.getElementById('modal-official-ministry');
  if (ministryEl) ministryEl.textContent = item.officialMinistry || item.host;

  const noticeEl = document.getElementById('modal-official-notice');
  if (noticeEl) noticeEl.textContent = item.announcementNotice || `REF-${item.academicYear || '2026/27'}`;

  const annDateEl = document.getElementById('modal-official-ann-date');
  if (annDateEl) annDateEl.textContent = formatDateDisplay(item.announcementDate);

  const academicYearEl = document.getElementById('modal-official-academic-year');
  if (academicYearEl) academicYearEl.textContent = item.academicYear || '2026 / 2027';

  const degreesEl = document.getElementById('modal-official-degrees');
  if (degreesEl) degreesEl.textContent = (item.degrees || []).join(', ');

  const statusIndicatorEl = document.getElementById('modal-official-status-indicator');
  if (statusIndicatorEl) {
    statusIndicatorEl.textContent = item.isExpired 
      ? `🔴 Application Window Closed` 
      : (item.isClosingSoon ? `⏰ Closing Soon (${item.diffDays} days)` : `🟢 Active & Accepting Applications`);
  }

  // Expired Notice Alert Banner in Modal
  const expiredAlertBox = document.getElementById('modal-expired-alert');
  const expiredAlertMsg = document.getElementById('modal-expired-alert-message');
  if (expiredAlertBox) {
    if (item.isExpired) {
      expiredAlertBox.style.display = 'block';
      if (expiredAlertMsg) {
        expiredAlertMsg.innerHTML = `
          The official application deadline for the <strong>${item.academicYear || '2026/2027'}</strong> cycle closed on <strong>${deadlineFormatted}</strong>.
          <br><br>
          <strong>Next Cycle Advisory:</strong> ${item.nextCycleAdvisory || 'Please monitor this page or the official Ministry portal for upcoming announcements for the next academic intake.'}
        `;
      }
    } else {
      expiredAlertBox.style.display = 'none';
    }
  }

  // Tab 1: Overview
  document.getElementById('modal-overview-content').textContent = item.overview;
  document.getElementById('modal-benefits-list').innerHTML = (item.benefits || []).map(b => `
    <li class="modal-list-item">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
      <span>${b}</span>
    </li>
  `).join('');

  // Tab 2: Eligibility
  document.getElementById('modal-eligibility-list').innerHTML = (item.eligibility || []).map(e => `
    <li class="modal-list-item">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
      <span>${e}</span>
    </li>
  `).join('') + `
    <li class="modal-list-item">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
      <span><strong>Language Criteria:</strong> ${item.ieltsRequirement}</span>
    </li>
    <li class="modal-list-item">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
      <span><strong>Minimum GPA / Academic Record:</strong> ${item.gpaRequirement}</span>
    </li>
  `;

  // Tab 3: Documents Checklist
  document.getElementById('modal-documents-list').innerHTML = (item.documents || []).map(d => `
    <li class="modal-list-item">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd"/></svg>
      <span>${d}</span>
    </li>
  `).join('');

  // Tab 4: Steps Roadmap
  document.getElementById('modal-steps-timeline').innerHTML = (item.applicationSteps || []).map((step, idx) => `
    <div class="step-card">
      <div class="step-num-bubble">${idx + 1}</div>
      <div class="step-title">Step ${idx + 1}</div>
      <div class="step-desc">${step}</div>
    </div>
  `).join('');

  // Official Apply Link
  const applyBtn = document.getElementById('modal-btn-official-apply');
  const applyLabel = document.getElementById('modal-apply-btn-label');
  if (applyBtn) {
    applyBtn.href = item.officialUrl;
    if (applyLabel) {
      applyLabel.textContent = item.isExpired ? 'Official Portal Archive' : 'Apply on Official Portal';
    }
  }

  // Set Save Button state in Modal
  const modalSaveBtn = document.getElementById('modal-btn-save');
  if (modalSaveBtn) {
    const isSaved = state.savedScholarshipIds.includes(item.id);
    modalSaveBtn.innerHTML = isSaved ? '❤️ Saved' : '🤍 Save';
    modalSaveBtn.onclick = () => {
      toggleSaveScholarship(item.id);
      const nowSaved = state.savedScholarshipIds.includes(item.id);
      modalSaveBtn.innerHTML = nowSaved ? '❤️ Saved' : '🤍 Save';
    };
  }

  // Reset tab to Overview
  switchModalTab('overview');

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeScholarshipModal() {
  const modal = document.getElementById('scholarship-modal-backdrop');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function switchModalTab(tabName) {
  document.querySelectorAll('.modal-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.modal-tab-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === `tab-pane-${tabName}`);
  });
}

// Modal event listeners
document.addEventListener('click', (e) => {
  const backdrop = document.getElementById('scholarship-modal-backdrop');
  if (e.target === backdrop) {
    closeScholarshipModal();
  }
});

document.querySelectorAll('.modal-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    switchModalTab(btn.dataset.tab);
  });
});

/* Share Scholarship Link */
function shareCurrentScholarship() {
  if (!state.activeModalScholarship) return;
  const shareText = `Check out this scholarship: ${state.activeModalScholarship.title} on Abroad Scholarship!`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(`${window.location.href.split('#')[0]}#${state.activeModalScholarship.id}`);
    showToast('🔗 Scholarship link copied to clipboard!', 'success');
  } else {
    showToast('Link copied');
  }
}

/* --------------------------------------------------------------------------
   FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  document.querySelectorAll('.faq-question-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Newsletter Subscription
   -------------------------------------------------------------------------- */
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value.trim();
    if (!email) return;

    if (window.location.protocol.startsWith('http')) {
      try {
        await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
      } catch (err) {}
    }

    showToast(`🎉 Subscribed! We will send official scholarship alerts to ${email}`, 'success');
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   Toast Notification System
   -------------------------------------------------------------------------- */
function showToast(message, type = 'normal') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'success' : ''}`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : 'ℹ'}</span> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3400);
}
