/**
 * Abroad Scholarships - Central Authentication & Session Manager (auth.js)
 * Manages user registration, login, validation, session persistence, and navbar state.
 */

const AbroadAuth = (() => {
  const USERS_KEY = 'abroad_users';
  const SESSION_KEY = 'abroad_current_user';
  const TOKEN_KEY = 'abroad_auth_token';
  const REMEMBER_KEY = 'abroad_remember_email';
  const FLASH_KEY = 'abroad_auth_flash';
  const SAVED_KEY = 'abroad_saved_scholarships';

  function isServerMode() {
    return typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http');
  }

  function getAuthToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  async function apiRequest(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const token = getAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(path, {
      credentials: 'same-origin',
      ...options,
      headers
    });
    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
  }

  // Ensure user list storage exists cleanly without pre-seeded fake accounts
  function initStorage() {
    try {
      const existing = localStorage.getItem(USERS_KEY);
      if (!existing) {
        localStorage.setItem(USERS_KEY, JSON.stringify([]));
      }
    } catch (e) {
      console.warn('Storage initialization error:', e);
    }
  }

  // Get all registered users
  function getUsers() {
    initStorage();
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  // Find user by email (case-insensitive)
  function getUserByEmail(email) {
    if (!email) return null;
    const users = getUsers();
    return users.find(u => u.email.trim().toLowerCase() === email.trim().toLowerCase()) || null;
  }

  // Get current logged-in user
  function getCurrentUser() {
    try {
      const data = localStorage.getItem(SESSION_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }

  // Flash messages between pages (e.g. from signup to login)
  function setFlashMessage(type, title, message) {
    try {
      sessionStorage.setItem(FLASH_KEY, JSON.stringify({ type, title, message }));
    } catch (e) {}
  }

  function getFlashMessage() {
    try {
      const data = sessionStorage.getItem(FLASH_KEY);
      if (data) {
        sessionStorage.removeItem(FLASH_KEY);
        return JSON.parse(data);
      }
    } catch (e) {}
    return null;
  }

  // Calculate password strength
  function checkPasswordStrength(password) {
    if (!password) return { score: 0, text: 'Too short', className: '' };
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 9) score += 1;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 1) {
      return { score: 1, text: 'Weak (min 6 chars)', className: 'pwd-weak' };
    } else if (score <= 3) {
      return { score: 2, text: 'Moderate', className: 'pwd-medium' };
    } else {
      return { score: 3, text: 'Strong password', className: 'pwd-strong' };
    }
  }

  // Registration handler
  function register({ fullName, email, password, targetCountry, targetDegree, fieldOfStudy }) {
    initStorage();
    const cleanName = (fullName || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();

    // Validations
    if (!cleanName || cleanName.length < 2) {
      return { success: false, message: 'Please enter your full name (at least 2 characters).' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      return { success: false, message: 'Please enter a valid email address.' };
    }

    if (!password || password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters long.' };
    }

    // Check if user already exists
    const existing = getUserByEmail(cleanEmail);
    if (existing) {
      return {
        success: false,
        isExistingUser: true,
        message: 'An account with this email already exists. Please log in.'
      };
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      fullName: cleanName,
      email: cleanEmail,
      password: password,
      targetCountry: targetCountry || 'United Kingdom',
      targetDegree: targetDegree || "Master's Degree",
      fieldOfStudy: fieldOfStudy || 'General',
      createdAt: new Date().toISOString()
    };

    const users = getUsers();
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Save flash message for login screen
    setFlashMessage(
      'success',
      '🎉 Account Created Successfully!',
      `Welcome ${cleanName}! Your account has been registered. Please log in with your password.`
    );

    return { success: true, user: newUser };
  }

  // Login handler
  function login(email, password, remember = false) {
    initStorage();
    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail) {
      return { success: false, message: 'Please enter your email address.' };
    }
    if (!password) {
      return { success: false, message: 'Please enter your password.' };
    }

    const user = getUserByEmail(cleanEmail);
    if (!user) {
      return {
        success: false,
        notRegistered: true,
        message: 'No account found with this email. Please register first.'
      };
    }

    if (user.password !== password) {
      return { success: false, message: 'Incorrect password. Please verify and try again.' };
    }

    // Create session (omit plain password)
    const sessionUser = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      targetCountry: user.targetCountry,
      targetDegree: user.targetDegree,
      fieldOfStudy: user.fieldOfStudy,
      createdAt: user.createdAt,
      lastLogin: new Date().toISOString()
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));

    if (remember) {
      localStorage.setItem(REMEMBER_KEY, cleanEmail);
    } else {
      localStorage.removeItem(REMEMBER_KEY);
    }

    return { success: true, user: sessionUser };
  }

  // Logout handler
  function logout() {
    const token = getAuthToken();
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(TOKEN_KEY);
    if (isServerMode()) {
      fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      }).catch(() => {});
    }
    showAuthToast('🚪 You have been logged out.', 'normal');
    renderNavbarAuth();
    // Dispatch custom event so app.js or other components can react
    window.dispatchEvent(new CustomEvent('abroad-auth-changed', { detail: { user: null } }));
  }

  // Async Registration backed by SQLite API (falls back to localStorage on file://)
  async function registerAsync(payload) {
    if (!isServerMode()) {
      return register(payload);
    }
    try {
      const { data } = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      if (data && data.success) {
        setFlashMessage(
          'success',
          '🎉 Account Created Successfully!',
          `Welcome ${data.user.fullName}! Your account is saved in the database. Please log in with your password.`
        );
        return data;
      }
      if (data && data.message) return data;
    } catch (err) {
      console.warn('Server register unavailable, falling back to localStorage:', err);
    }
    return register(payload);
  }

  // Async Login backed by SQLite API (falls back to localStorage on file://)
  async function loginAsync(email, password, remember = false) {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!isServerMode()) {
      return login(email, password, remember);
    }
    try {
      const { data } = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: cleanEmail, password })
      });
      if (data && data.success && data.user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
        if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
        if (Array.isArray(data.savedScholarshipIds)) {
          localStorage.setItem(SAVED_KEY, JSON.stringify(data.savedScholarshipIds));
        }
        if (remember) {
          localStorage.setItem(REMEMBER_KEY, cleanEmail);
        } else {
          localStorage.removeItem(REMEMBER_KEY);
        }
        window.dispatchEvent(new CustomEvent('abroad-auth-changed', { detail: { user: data.user } }));
        return data;
      }
      if (data && data.message) return data;
    } catch (err) {
      console.warn('Server login unavailable, falling back to localStorage:', err);
    }
    return login(email, password, remember);
  }

  async function syncSessionFromServer() {
    if (!isServerMode()) return getCurrentUser();
    try {
      const { ok, status, data } = await apiRequest('/api/auth/me', { method: 'GET' });
      if (ok && data && data.authenticated && data.user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
        if (Array.isArray(data.savedScholarshipIds)) {
          localStorage.setItem(SAVED_KEY, JSON.stringify(data.savedScholarshipIds));
        }
        renderNavbarAuth();
        window.dispatchEvent(new CustomEvent('abroad-auth-changed', { detail: { user: data.user } }));
        return data.user;
      }
      if (status === 401 && getAuthToken()) {
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem(TOKEN_KEY);
        renderNavbarAuth();
        window.dispatchEvent(new CustomEvent('abroad-auth-changed', { detail: { user: null } }));
      }
    } catch (e) {
      // Static server without backend API: keep localStorage session intact
    }
    return getCurrentUser();
  }

  async function fetchDashboardData() {
    if (!isServerMode()) return null;
    try {
      const { ok, data } = await apiRequest('/api/user/dashboard', { method: 'GET' });
      if (ok && data && data.authenticated) return data;
    } catch (e) {}
    return null;
  }

  async function toggleSavedInDB(scholarshipId) {
    if (!isServerMode() || !getCurrentUser()) return null;
    try {
      const { ok, data } = await apiRequest('/api/user/saved/toggle', {
        method: 'POST',
        body: JSON.stringify({ scholarshipId })
      });
      if (ok && data && data.success) return data;
    } catch (e) {}
    return null;
  }

  async function toggleChecklistInDB(itemKey, completed) {
    if (!isServerMode() || !getCurrentUser()) return null;
    try {
      const { ok, data } = await apiRequest('/api/user/checklist/toggle', {
        method: 'POST',
        body: JSON.stringify({ itemKey, completed })
      });
      if (ok && data && data.success) return data;
    } catch (e) {}
    return null;
  }

  // Helper to extract initials from full name
  function getInitials(name) {
    if (!name) return 'AS';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Toast Helper
  function showAuthToast(message, type = 'normal') {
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
    }, 3500);
  }

  // Render navigation bar auth state (both desktop and mobile)
  function renderNavbarAuth() {
    const desktopContainer = document.getElementById('nav-auth-container');
    const mobileContainer = document.getElementById('mobile-auth-container');
    const currentUser = getCurrentUser();

    // Desktop Navbar Auth Render
    if (desktopContainer) {
      if (currentUser) {
        const initials = getInitials(currentUser.fullName);
        const firstName = currentUser.fullName.split(' ')[0];
        let savedCount = 0;
        try {
          savedCount = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]').length;
        } catch (e) {}

        desktopContainer.innerHTML = `
          <div class="nav-user-dropdown-wrapper" id="nav-user-wrapper">
            <button class="nav-user-chip" id="nav-user-btn" aria-expanded="false" aria-haspopup="true">
              <span class="nav-user-avatar">${initials}</span>
              <span class="nav-user-name">${firstName}</span>
              <span class="nav-user-caret">▼</span>
            </button>
            <div class="nav-user-menu" id="nav-user-menu" role="menu">
              <div class="user-menu-header">
                <div class="user-menu-greeting">Signed in as</div>
                <div class="user-menu-fullname">${currentUser.fullName}</div>
                <div class="user-menu-email">${currentUser.email}</div>
                <div class="user-menu-badge">🎓 ${currentUser.targetDegree || 'Scholar'} • ${currentUser.targetCountry || 'Global'}</div>
              </div>
              <div class="user-menu-list">
                <a href="dashboard.html" class="user-menu-item" style="font-weight: 700; color: var(--color-royal-blue);">
                  <span>📊</span> Student Dashboard
                </a>
                <button type="button" class="user-menu-item" id="menu-view-saved">
                  <span>📑</span> My Saved Scholarships
                  <span class="user-menu-item-count" id="menu-saved-count">${savedCount}</span>
                </button>
                <a href="index.html#matcher" class="user-menu-item">
                  <span>⚡</span> Eligibility Matcher
                </a>
                <a href="index.html#scholarships-directory" class="user-menu-item">
                  <span>🔍</span> Browse All Opportunities
                </a>
                <div class="user-menu-divider"></div>
                <button type="button" class="user-menu-item logout-btn" id="nav-logout-btn">
                  <span>🚪</span> Log Out
                </button>
              </div>
            </div>
          </div>
        `;

        // Bind dropdown toggling
        const userBtn = document.getElementById('nav-user-btn');
        const userMenu = document.getElementById('nav-user-menu');
        if (userBtn && userMenu) {
          userBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = userMenu.classList.toggle('show');
            userBtn.classList.toggle('is-open', isOpen);
            userBtn.setAttribute('aria-expanded', isOpen);
          });

          // Close on outside click
          document.addEventListener('click', (e) => {
            if (!e.target.closest('#nav-user-wrapper')) {
              userMenu.classList.remove('show');
              userBtn.classList.remove('is-open');
              userBtn.setAttribute('aria-expanded', 'false');
            }
          });
        }

        // Saved scholarships click in menu
        const savedBtn = document.getElementById('menu-view-saved');
        if (savedBtn) {
          savedBtn.addEventListener('click', () => {
            userMenu.classList.remove('show');
            userBtn.classList.remove('is-open');
            const drawerBtn = document.getElementById('saved-drawer-toggle');
            if (drawerBtn) drawerBtn.click();
            else window.location.href = 'index.html#scholarships-directory';
          });
        }

        // Logout click
        const logoutBtn = document.getElementById('nav-logout-btn');
        if (logoutBtn) {
          logoutBtn.addEventListener('click', () => {
            logout();
          });
        }
      } else {
        // Logged Out State
        desktopContainer.innerHTML = `
          <a href="login.html" class="btn-nav-signin" id="btn-nav-login">
            <svg class="nav-signin-icon" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
            <span>Sign In</span>
          </a>
          <a href="signup.html" class="btn-nav-register" id="btn-nav-signup">
            <span>Register Free</span>
          </a>
        `;
      }
    }

    // Mobile Drawer Auth Render
    if (mobileContainer) {
      if (currentUser) {
        const initials = getInitials(currentUser.fullName);
        mobileContainer.innerHTML = `
          <div class="mobile-user-profile-card">
            <div class="mobile-user-header">
              <span class="nav-user-avatar" style="width: 40px; height: 40px; font-size: 0.9rem;">${initials}</span>
              <div>
                <div style="font-weight: 800; font-size: 0.95rem;">${currentUser.fullName}</div>
                <div style="font-size: 0.775rem; color: var(--text-muted);">${currentUser.email}</div>
                <span class="user-menu-badge" style="margin-top: 0.25rem;">🎓 ${currentUser.targetDegree || 'Scholar'}</span>
              </div>
            </div>
            <div class="mobile-auth-actions" style="display:flex; flex-direction:column; gap:0.5rem;">
              <a href="dashboard.html" class="btn-dash-primary" style="justify-content: center; text-decoration: none; padding: 0.65rem;">
                <span>📊</span> Open Student Dashboard
              </a>
              <button type="button" class="btn-mobile-logout" id="mobile-logout-btn">
                🚪 Log Out
              </button>
            </div>
          </div>
        `;
        const mobLogout = document.getElementById('mobile-logout-btn');
        if (mobLogout) {
          mobLogout.addEventListener('click', () => {
            logout();
          });
        }
      } else {
        mobileContainer.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: 0.65rem;">
            <a href="login.html" class="btn-nav-signin" style="justify-content: center; padding: 0.75rem;">
              <span>👤</span> Sign In
            </a>
            <a href="signup.html" class="btn-cta-primary" style="justify-content: center; padding: 0.75rem;">
              <span>Create Free Account</span>
              <span>→</span>
            </a>
          </div>
        `;
      }
    }
  }

  // Theme support synchronization across pages
  function initTheme() {
    const savedTheme = localStorage.getItem('abroad_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);

    if (isDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }

    updateThemeBtn(isDark);

    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const currentlyDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('abroad_theme', currentlyDark ? 'dark' : 'light');
        updateThemeBtn(currentlyDark);
        showAuthToast(currentlyDark ? '🌙 Dark mode enabled' : '☀️ Light mode enabled');
      });
    }
  }

  function updateThemeBtn(isDark) {
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.innerHTML = isDark ? `<span>☀️</span> Light` : `<span>🌙</span> Dark`;
    }
  }

  async function continueWithGoogle(mode = 'login') {
    if (!isServerMode()) {
      return {
        configured: false,
        message: 'Google Sign-In requires running the live server (`python server.py`) with Google OAuth credentials configured.'
      };
    }
    try {
      const { ok, data } = await apiRequest('/api/auth/google/config', { method: 'GET' });
      if (ok && data && data.configured) {
        window.location.href = `/auth/google/start?mode=${encodeURIComponent(mode)}`;
        return { configured: true };
      }
      return {
        configured: false,
        redirectUri: data && data.redirectUri ? data.redirectUri : `${window.location.origin}/auth/google/callback`,
        message: 'Google OAuth is ready on the server — set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET environment variables to enable live Google Sign-In.'
      };
    } catch (err) {
      return {
        configured: false,
        message: 'Unable to reach the authentication server. Start the live server with `python server.py`.'
      };
    }
  }

  // Auto initialize on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    initStorage();
    initTheme();
    renderNavbarAuth();
    syncSessionFromServer();

    // Check for login=success query param
    const params = new URLSearchParams(window.location.search);
    if (params.get('login') === 'success') {
      const current = getCurrentUser();
      const userName = current ? current.fullName : 'Scholar';
      showAuthToast(`🎉 Welcome back, ${userName}! You are logged in.`, 'success');
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  });

  return {
    getUsers,
    getUserByEmail,
    getCurrentUser,
    register,
    registerAsync,
    login,
    loginAsync,
    logout,
    syncSessionFromServer,
    fetchDashboardData,
    toggleSavedInDB,
    toggleChecklistInDB,
    continueWithGoogle,
    isServerMode,
    checkPasswordStrength,
    getInitials,
    showToast: showAuthToast,
    renderNavbarAuth,
    setFlashMessage,
    getFlashMessage
  };
})();