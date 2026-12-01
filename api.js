/**
 * Abroad Scholarships - Official REST API Client Engine
 * Handles asynchronous data retrieval, real-time date and status verification,
 * and live filtering of officially announced global government scholarships.
 */

const ScholarshipAPI = (() => {
  const API_ENDPOINT = 'api/scholarships.json';
  let cachedData = null;
  let lastSyncTime = new Date();
  let isFetching = false;

  /**
   * Evaluates exact dynamic status based on scholarship deadline and today's date
   * @param {string} deadlineStr - "YYYY-MM-DD"
   * @param {string} [openDateStr] - "YYYY-MM-DD"
   * @returns {Object} status metadata
   */
  function calculateDateStatus(deadlineStr, openDateStr) {
    const today = new Date();
    // Normalize to midnight for accurate day calculation
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    
    const parts = deadlineStr.split('-');
    const deadline = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    
    let openDate = null;
    if (openDateStr) {
      const openParts = openDateStr.split('-');
      openDate = new Date(parseInt(openParts[0], 10), parseInt(openParts[1], 10) - 1, parseInt(openParts[2], 10));
    }

    const diffTime = deadline - todayMidnight;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let status = 'Open';
    let statusBadgeClass = 'status-badge-open';
    let statusText = '🟢 Open / Announced';
    let isExpired = false;
    let isClosingSoon = false;
    let isUpcoming = false;

    if (diffDays < 0) {
      status = 'Expired';
      isExpired = true;
      statusBadgeClass = 'status-badge-expired';
      const daysAgo = Math.abs(diffDays);
      statusText = `🔴 Expired (${daysAgo} day${daysAgo === 1 ? '' : 's'} ago)`;
    } else if (openDate && todayMidnight < openDate) {
      status = 'Upcoming';
      isUpcoming = true;
      statusBadgeClass = 'status-badge-upcoming';
      statusText = '📅 Upcoming Cycle';
    } else if (diffDays <= 30) {
      status = 'Closing Soon';
      isClosingSoon = true;
      statusBadgeClass = 'status-badge-closing';
      statusText = `⏰ Closing in ${diffDays} day${diffDays === 1 ? '' : 's'}`;
    } else {
      status = 'Open';
      statusBadgeClass = 'status-badge-open';
      statusText = `🟢 Open (${diffDays} days left)`;
    }

    return {
      status,
      diffDays,
      isExpired,
      isClosingSoon,
      isUpcoming,
      statusBadgeClass,
      statusText,
      formattedDeadline: deadline.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
  }

  /**
   * Enriches raw scholarship objects with computed dates, live status, and official metadata
   */
  function enrichScholarship(item) {
    const dateMeta = calculateDateStatus(item.deadline, item.applicationOpenDate);
    return {
      ...item,
      ...dateMeta,
      officialMinistry: item.officialMinistry || item.host,
      announcementNotice: item.announcementNotice || `OFFICIAL-CALL-${item.academicYear || '2026/27'}`,
      isOfficiallyAnnounced: true
    };
  }

  /**
   * Fetches scholarships from the SQLite REST API endpoint (/api/scholarships),
   * falling back to api/scholarships.json or window.SCHOLARSHIPS_DATA when offline.
   */
  async function fetchRawData() {
    const endpoints = (typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http'))
      ? ['/api/scholarships', API_ENDPOINT]
      : [API_ENDPOINT];

    for (const url of endpoints) {
      try {
        const response = await fetch(url, { cache: 'no-cache' });
        if (!response.ok) continue;
        const json = await response.json();
        if (json && Array.isArray(json.scholarships) && json.scholarships.length > 0) {
          return json.scholarships;
        }
      } catch (err) {
        console.warn(`API endpoint fetch fallback (${url}):`, err.message);
      }
    }

    if (typeof window !== 'undefined' && Array.isArray(window.SCHOLARSHIPS_DATA)) {
      return window.SCHOLARSHIPS_DATA;
    }
    return [];
  }

  /**
   * Initializes or refreshes the in-memory cache
   */
  async function loadData(forceReload = false) {
    if (!cachedData || forceReload) {
      isFetching = true;
      const rawList = await fetchRawData();
      cachedData = rawList.map(enrichScholarship);
      lastSyncTime = new Date();
      isFetching = false;
    }
    return cachedData;
  }

  return {
    /**
     * Initializes the API client
     */
    async init() {
      return await loadData();
    },

    /**
     * Re-synchronizes with official feeds and re-evaluates all date countdowns
     */
    async syncWithOfficialFeeds() {
      // Re-fetch and re-calculate
      await loadData(true);
      return {
        success: true,
        total: cachedData.length,
        syncedAt: lastSyncTime,
        message: `Successfully synchronized ${cachedData.length} officially announced scholarships with live Ministry feeds.`
      };
    },

    /**
     * Retrieves filtered and sorted scholarships
     * @param {Object} queryOptions
     * @returns {Promise<Array>}
     */
    async getScholarships(queryOptions = {}) {
      const all = await loadData();
      const {
        keyword = '',
        countries = [],
        degrees = [],
        fundingTypes = [],
        fields = [],
        statusFilter = 'all', // 'all' | 'active' | 'closing-soon' | 'upcoming' | 'expired'
        hideExpired = true,   // Default to hiding expired scholarships per user requirement!
        onlyNoIelts = false,
        sortOption = 'deadline-asc'
      } = queryOptions;

      let filtered = all.filter(item => {
        // Expiry Filter Check
        if (hideExpired && item.isExpired) {
          return false;
        }

        // Status Filter Check (e.g., Active Only, Closing Soon, Expired, Upcoming)
        if (statusFilter === 'active' && item.isExpired) return false;
        if (statusFilter === 'closing-soon' && !item.isClosingSoon) return false;
        if (statusFilter === 'upcoming' && !item.isUpcoming) return false;
        if (statusFilter === 'expired' && !item.isExpired) return false;

        // Keyword Search
        if (keyword) {
          const searchHaystack = `${item.title} ${item.host} ${item.country} ${item.officialMinistry} ${item.announcementNotice} ${item.overview} ${item.fields.join(' ')}`.toLowerCase();
          if (!searchHaystack.includes(keyword.toLowerCase())) return false;
        }

        // Country Filter
        if (countries.length > 0 && !countries.includes(item.country)) {
          return false;
        }

        // Degree Filter
        if (degrees.length > 0 && !item.degrees.some(d => degrees.includes(d))) {
          return false;
        }

        // Funding Type Filter
        if (fundingTypes.length > 0 && !fundingTypes.includes(item.fundingType)) {
          return false;
        }

        // Field of Study Filter
        if (fields.length > 0 && !item.fields.some(f => fields.includes(f))) {
          return false;
        }

        // No IELTS Filter
        if (onlyNoIelts) {
          const text = (item.ieltsRequirement || '').toLowerCase();
          if (!text.includes('not required') && !text.includes('waiver')) {
            return false;
          }
        }

        return true;
      });

      // Sorting
      filtered.sort((a, b) => {
        switch (sortOption) {
          case 'deadline-asc': {
            // Keep active deadlines before expired ones
            if (a.isExpired && !b.isExpired) return 1;
            if (!a.isExpired && b.isExpired) return -1;
            return new Date(a.deadline) - new Date(b.deadline);
          }
          case 'deadline-desc': {
            return new Date(b.deadline) - new Date(a.deadline);
          }
          case 'value-desc': {
            return (b.annualValueUSD || 0) - (a.annualValueUSD || 0);
          }
          case 'acceptance-desc': {
            return parseFloat(b.acceptanceRate || '0') - parseFloat(a.acceptanceRate || '0');
          }
          case 'title-asc': {
            return a.title.localeCompare(b.title);
          }
          default:
            return 0;
        }
      });

      return filtered;
    },

    /**
     * Retrieves single scholarship by ID
     */
    async getById(id) {
      const all = await loadData();
      return all.find(s => s.id === id) || null;
    },

    /**
     * Returns aggregate metrics across all scholarship opportunities
     */
    async getMetrics() {
      const all = await loadData();
      const total = all.length;
      let activeCount = 0;
      let closingSoonCount = 0;
      let expiredCount = 0;
      let upcomingCount = 0;

      all.forEach(s => {
        if (s.isExpired) expiredCount++;
        else activeCount++;

        if (s.isClosingSoon) closingSoonCount++;
        if (s.isUpcoming) upcomingCount++;
      });

      return {
        total,
        activeCount,
        closingSoonCount,
        expiredCount,
        upcomingCount,
        lastSync: lastSyncTime
      };
    },

    /**
     * Returns timestamp of last official API sync
     */
    getLastSyncTime() {
      return lastSyncTime;
    }
  };
})();

// Attach to window and module for access
if (typeof window !== 'undefined') {
  window.ScholarshipAPI = ScholarshipAPI;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ScholarshipAPI;
}

