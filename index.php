<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Multi-Destination Mobility Program | 35 Thai Universities Portal</title>
  <meta name="description" content="Centralized Multi-Destination Mobility Platform uniting 35 Thai universities. Explore cross-campus academic journeys with international credit transfers.">

  <!-- Google Fonts: Plus Jakarta Sans & Prompt for bilingual typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin="" />
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

<div class="learnhub-container">

  <!-- =========================================================================
       1. Left Sidebar Navigation (Learn Hub Style)
       ========================================================================= -->
  <aside class="learnhub-sidebar" id="learnhubSidebar">
    <div class="sidebar-top-row">
      <a href="#" class="brand-header">
        <svg class="brand-cap-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
          <path d="M6 12v5c3 3 9 3 12 0v-5"/>
        </svg>
        <div>
          <span class="brand-name">Learn Hub</span>
          <span class="brand-sub-badge">Mobility</span>
        </div>
      </a>
      <button class="sidebar-close-btn" id="sidebarCloseBtn" aria-label="Close Navigation" title="Close">✕</button>
    </div>

    <ul class="sidebar-menu">
      <li>
        <a class="sidebar-item active" data-nav="dashboard">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="3" width="7" height="7" rx="1.5"/>
            <rect x="14" y="3" width="7" height="7" rx="1.5"/>
            <rect x="14" y="14" width="7" height="7" rx="1.5"/>
            <rect x="3" y="14" width="7" height="7" rx="1.5"/>
          </svg>
          <span data-i18n="nav_dashboard">Dashboard</span>
        </a>
      </li>
      <li>
        <a class="sidebar-item" data-nav="calendar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span data-i18n="nav_calendar">Personal Calendar</span>
        </a>
      </li>
      <li>
        <a class="sidebar-item" data-nav="kyc">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          <span data-i18n="nav_kyc">Passport KYC</span>
        </a>
      </li>
      <li>
        <a class="sidebar-item" data-nav="admin">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          <span data-i18n="nav_admin">Admin & Builder</span>
        </a>
      </li>
    </ul>

    <div class="sidebar-footer">
      <!-- Bilingual Switcher -->
      <div style="display: flex; background: #f1f4fa; border-radius: 9999px; padding: 3px; margin-bottom: 6px;">
        <button class="lang-btn active" data-lang="en" style="flex: 1; border: none; background: #fff; padding: 6px 0; border-radius: 9999px; font-size: 0.78rem; font-weight: 800; color: var(--primary); cursor: pointer; box-shadow: 0 2px 4px rgba(0,0,0,0.06);">EN</button>
        <button class="lang-btn" data-lang="th" style="flex: 1; border: none; background: transparent; padding: 6px 0; border-radius: 9999px; font-size: 0.78rem; font-weight: 800; color: var(--text-muted); cursor: pointer;">ไทย</button>
      </div>

      <a class="sidebar-footer-item logout" id="sidebarAuthBtn" onclick="handleSidebarAuthClick()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
          <polyline points="16 17 21 12 16 7"/>
          <line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        <span id="sidebarAuthLabel">Logout</span>
      </a>
    </div>
  </aside>

  <!-- Mobile Sidebar Backdrop Overlay -->
  <div class="sidebar-backdrop" id="sidebarBackdrop"></div>

  <!-- =========================================================================
       2. Main Content Area
       ========================================================================= -->
  <main class="learnhub-main">

    <!-- Top Navbar -->
    <header class="top-navbar">
      <!-- Desktop Sidebar Collapse Toggle -->
      <button class="desktop-sidebar-toggle round-icon-btn" id="desktopSidebarToggle" aria-label="Toggle Sidebar" title="เปิด/ปิดแถบเมนูด้านซ้าย" onclick="toggleDesktopSidebar()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
        </svg>
      </button>

      <!-- Mobile Hamburger Button -->
      <button class="mobile-hamburger-btn round-icon-btn" id="mobileMenuBtn" aria-label="Toggle Navigation" title="Menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <div class="search-pill-container">
        <svg class="search-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="text" id="globalSearchInput" class="search-pill-input" placeholder="What do you want to learn" />
      </div>

      <div class="top-actions-row">
        <div class="user-profile-pill" id="rbacProfilePill" onclick="openLoginModal()" title="Login / Switch Role / Logout">
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="User" class="user-avatar-img" id="rbacAvatarImg" />
          <span class="user-name-text" id="rbacRoleLabel">Jason Duello (Student)</span>
        </div>
      </div>
    </header>

    <!-- Dashboard Layout Grid -->
    <div class="dashboard-view-layout">

      <!-- Left Column: CUPT Analytics + Filter Bar + Programs + Consortium -->
      <div>

        <!-- CUPT Super Admin National Analytics Dashboard (Visible only for CUPT Super Admin) -->
        <section id="cuptAnalyticsSection" style="display: none; margin-bottom: 20px;">
          <div class="sidebar-white-widget" style="padding: 20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
              <div>
                <span class="spec-chip credit" style="margin-bottom:4px; display:inline-block;">CUPT SUPER ADMIN ANALYTICS</span>
                <h2 style="font-size:1.15rem; font-weight:800; color:var(--text-dark);">National Mobility Insights & Popularity Dashboard</h2>
              </div>
              <span style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">Live Calendar & Interest Telemetry</span>
            </div>

            <div class="cupt-kpi-grid" id="cuptKpiGrid"></div>

            <div class="cupt-charts-grid">
              <div class="cupt-chart-box">
                <h4 class="cupt-chart-title">Top Universities (Calendar Adds & Interest)</h4>
                <div id="cuptTopUnisChart"></div>
              </div>
              <div class="cupt-chart-box">
                <h4 class="cupt-chart-title">Most Attractive Regions</h4>
                <div id="cuptTopRegionsChart"></div>
              </div>
            </div>

            <div class="cupt-chart-box" style="margin-top: 14px;">
              <h4 class="cupt-chart-title">Most Popular Programs (Trending)</h4>
              <div id="cuptPopularProgsList" style="display:flex; flex-direction:column; gap:8px;"></div>
            </div>
          </div>
        </section>

        <!-- Program Filter Bar (Pure EN / Pure TH via data-i18n) -->
        <div class="program-filter-card">
          <div class="program-filter-grid">
            <div class="filter-field">
              <label for="filterProgName" data-i18n="filter_prog_name">Program Name</label>
              <input type="text" id="filterProgName" class="filter-control" placeholder="Search program name..." />
            </div>
            <div class="filter-field">
              <label for="filterProgUni" data-i18n="filter_uni">University</label>
              <select id="filterProgUni" class="filter-control">
                <option value="all" data-i18n="filter_all_unis">All 35 Universities</option>
              </select>
            </div>
            <div class="filter-field">
              <label for="filterProgType" data-i18n="filter_type">Program Type</label>
              <select id="filterProgType" class="filter-control">
                <option value="all" data-i18n="filter_all_types">All Program Types</option>
              </select>
            </div>
            <div class="filter-field">
              <label for="filterDateStart" data-i18n="filter_start_date">Start Date</label>
              <input type="date" id="filterDateStart" class="filter-control" />
            </div>
            <div class="filter-field">
              <label for="filterDateEnd" data-i18n="filter_end_date">End Date</label>
              <input type="date" id="filterDateEnd" class="filter-control" />
            </div>
            <div class="filter-field filter-field-action">
              <label>&nbsp;</label>
              <button type="button" class="btn-filter-reset" onclick="resetAllFilters()" data-i18n="btn_reset_filter">Reset Filters</button>
            </div>
          </div>
        </div>

        <!-- Section: Featured Mobility Programs -->
        <section style="margin-bottom: 28px;">
          <div class="section-nav-header" id="programsExplorerHeading">
            <div>
              <h2 class="section-nav-title" data-i18n="results_title">Featured Mobility Programs</h2>
              <span style="font-size: 0.82rem; color: var(--text-muted);" id="resultsCountNumber">12 programs found</span>
            </div>
            <div class="carousel-arrows" style="gap: 8px;">
              <button id="btnQuickAddProgram" class="btn-join-pill" style="display: none; background: var(--primary); padding: 7px 14px; font-size: 0.78rem;" onclick="openAdminModal()" data-i18n="btn_add_program">+ New Program</button>
              <button class="btn-arrow-nav" onclick="showToast('Browsing page 1 of 1')">‹</button>
              <button class="btn-arrow-nav active" onclick="showToast('Browsing page 1 of 1')">›</button>
            </div>
          </div>

          <!-- Programs Grid -->
          <div class="learnhub-cards-grid" id="programsGrid">
            <!-- Populated dynamically with rich Multi-Destination programs -->
          </div>
        </section>

        <!-- Section: 35 Partner Universities Consortium (Section 4: Partnership) -->
        <section id="unisNetworkSection" style="background: #ffffff; border: 1px solid var(--border-subtle); border-radius: var(--radius-card); padding: 26px; box-shadow: var(--shadow-card);">
          <div class="widget-title-row" style="margin-bottom: 10px;">
            <div>
              <h3 class="widget-main-heading" data-i18n="unis_heading">35 Partner Universities Consortium</h3>
              <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;" data-i18n="unis_sub">
                Centralized database uniting Thailand's premier public and autonomous universities
              </p>
            </div>
          </div>

          <div class="unis-network-grid" id="unisGridConsortium">
            <!-- Populated dynamically by app.js -->
          </div>
        </section>

      </div>

      <!-- Right Column: Statistic + Interactive Thailand Map + Filter by + Alumni Stories -->
      <aside class="learnhub-right-sidebar">

        <!-- 1. Smart Mobility Calendar Widget (Replaces Statistic) -->
        <div class="sidebar-white-widget" id="sidebarCalendarWidget">
          <div class="widget-title-row" style="margin-bottom: 12px;">
            <h3 class="widget-main-heading" data-i18n="widget_calendar">Calendar</h3>
            <div style="display:flex; align-items:center; gap:6px;">
              <button class="mini-cal-nav" onclick="changeSidebarCalMonth(-1)" title="Previous Month">‹</button>
              <span id="sidebarCalMonthLabel" style="font-size:0.74rem; font-weight:800; color:var(--text-dark);">Aug 2026</span>
              <button class="mini-cal-nav" onclick="changeSidebarCalMonth(1)" title="Next Month">›</button>
            </div>
          </div>

          <div class="mini-cal-weekdays">
            <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
          </div>
          <div class="mini-cal-grid" id="sidebarCalDaysGrid"></div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; padding-top:10px; border-top:1px solid var(--border-subtle); font-size:0.7rem; color:var(--text-muted);">
            <span><span class="cal-dot applied"></span> Applied</span>
            <span><span class="cal-dot confirmed"></span> Confirmed</span>
            <button style="border:none; background:transparent; color:var(--primary); font-weight:800; font-size:0.72rem; cursor:pointer;" onclick="openCalendarModal()">Full View ›</button>
          </div>
        </div>

        <!-- 2. Interactive Thailand Regional Map Widget (Section 3: Interactive Program Map) -->
        <div class="sidebar-white-widget" id="mapSectionWidget">
          <div class="widget-title-row">
            <h3 class="widget-main-heading" data-i18n="widget_map">Thailand Regional Map</h3>
            <span style="font-size: 0.72rem; color: var(--primary); font-weight: 800;" data-i18n="widget_map_hint">Click to Filter</span>
          </div>

          <div class="map-widget-box" style="padding: 8px;">
            <div id="thailandLeafletMap" style="width: 100%; height: 250px; border-radius: 12px; overflow: hidden; z-index: 1;"></div>

            <div class="map-regions-pills-grid">
              <button class="region-chip-btn" data-region="Northern" onclick="filterByRegion('Northern')">
                <span>North</span> <strong>5</strong>
              </button>
              <button class="region-chip-btn" data-region="Central" onclick="filterByRegion('Central')">
                <span>Central</span> <strong>9</strong>
              </button>
              <button class="region-chip-btn" data-region="Northeastern" onclick="filterByRegion('Northeastern')">
                <span>Isan</span> <strong>4</strong>
              </button>
              <button class="region-chip-btn" data-region="Eastern" onclick="filterByRegion('Eastern')">
                <span>East</span> <strong>3</strong>
              </button>
              <button class="region-chip-btn" data-region="Southern" onclick="filterByRegion('Southern')">
                <span>South</span> <strong>4</strong>
              </button>
              <button class="region-chip-btn" data-region="Western" onclick="filterByRegion('Western')">
                <span>West</span> <strong>3</strong>
              </button>
            </div>
          </div>
        </div>

        <!-- 3. Filter by Card (Section 3: Search & Filter) -->
        <div class="sidebar-white-widget">
          <div class="widget-title-row" style="margin-bottom: 16px;">
            <h3 class="widget-main-heading" data-i18n="filter_by">Filter by</h3>
            <button class="widget-dots-menu" onclick="resetAllFilters()" title="Reset Filters" style="background: transparent; border: none;">↺</button>
          </div>

          <!-- Academic Level -->
          <div style="margin-bottom: 20px;">
            <h4 style="font-size: 0.88rem; font-weight: 800; color: var(--text-dark); margin-bottom: 10px;" data-i18n="filter_degree">Academic Level</h4>
            <div class="checkbox-options-list">
              <label class="checkbox-item-label">
                <input type="checkbox" class="filter-degree-cb" value="Undergraduate" />
                <span>Undergraduate</span>
                <span class="checkbox-count-badge">(8)</span>
              </label>
              <label class="checkbox-item-label">
                <input type="checkbox" class="filter-degree-cb" value="Postgraduate (Master/PhD)" />
                <span>Postgraduate (Master/PhD)</span>
                <span class="checkbox-count-badge">(2)</span>
              </label>
              <label class="checkbox-item-label">
                <input type="checkbox" class="filter-degree-cb" value="Non-degree (Summer/Short Course)" />
                <span>Short Course / Summer</span>
                <span class="checkbox-count-badge">(2)</span>
              </label>
            </div>
          </div>

          <!-- Intake Quarter -->
          <div style="margin-bottom: 20px;">
            <h4 style="font-size: 0.88rem; font-weight: 800; color: var(--text-dark); margin-bottom: 10px;" data-i18n="filter_quarter">Intake Quarter</h4>
            <div class="checkbox-options-list">
              <label class="checkbox-item-label">
                <input type="checkbox" class="filter-quarter-cb" value="Q1" />
                <span>Q1 (Jan - Mar)</span>
                <span class="checkbox-count-badge">(2)</span>
              </label>
              <label class="checkbox-item-label">
                <input type="checkbox" class="filter-quarter-cb" value="Q2" />
                <span>Q2 (Apr - Jun)</span>
                <span class="checkbox-count-badge">(3)</span>
              </label>
              <label class="checkbox-item-label">
                <input type="checkbox" class="filter-quarter-cb" value="Q3" />
                <span>Q3 (Jul - Sep)</span>
                <span class="checkbox-count-badge">(4)</span>
              </label>
              <label class="checkbox-item-label">
                <input type="checkbox" class="filter-quarter-cb" value="Q4" />
                <span>Q4 (Oct - Dec)</span>
                <span class="checkbox-count-badge">(3)</span>
              </label>
            </div>
          </div>

          <!-- Transferable Credit Toggle -->
          <div style="margin-bottom: 18px;">
            <h4 style="font-size: 0.88rem; font-weight: 800; color: var(--text-dark); margin-bottom: 10px;">Credit Transfer</h4>
            <label class="checkbox-item-label">
              <input type="checkbox" id="cbCreditOnly" />
              <span data-i18n="filter_credit_only">Transferable Credits Only</span>
              <span class="checkbox-count-badge">(11)</span>
            </label>
          </div>

          <button onclick="resetAllFilters()" style="width: 100%; padding: 8px; background: #f1f4fa; border: none; border-radius: 8px; font-size: 0.82rem; font-weight: 800; color: var(--text-dark); cursor: pointer;" data-i18n="btn_reset">
            Reset All Filters
          </button>
        </div>

      </aside>

    </div>

  </main>

</div>

<!-- =========================================================================
     Floating Compare Tool Dock (Section 3: Compare Tool)
     ========================================================================= -->
<div class="compare-floating-dock" id="compareFloatingDock">
  <div class="compare-dock-left">
    <div id="compareThumbnailsPreview" style="display: flex; gap: 6px;"></div>
    <span class="compare-dock-count" id="compareCountText">Selected 2 of 3 programs</span>
  </div>
  <div>
    <button class="btn-clear-compare" id="btnClearCompare" onclick="clearComparedPrograms()" data-i18n="compare_clear">Clear All</button>
    <button class="btn-open-compare" id="btnOpenCompareModal" onclick="openCompareModal()" data-i18n="compare_dock_btn">Compare Side-by-Side</button>
  </div>
</div>

<!-- =========================================================================
     Modals: Compare Tool, Details & Apply, Email Alert, Alumni VLOG, QR Fair
     ========================================================================= -->

<!-- 1. Compare Side-by-Side Modal -->
<div class="learnhub-modal-overlay" id="compareModal">
  <div class="learnhub-modal-card" style="max-width: 1000px;">
    <div class="modal-card-header">
      <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);" data-i18n="compare_dock_title">
        Program Comparison (Side-by-Side Matrix)
      </h3>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body" style="overflow-x: auto;">
      <div id="compareTableWrapper"></div>
    </div>
  </div>
</div>

<!-- 2. Program Details & Easy Apply Modal -->
<div class="learnhub-modal-overlay" id="programDetailsModal">
  <div class="learnhub-modal-card">
    <div class="modal-card-header">
      <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);" data-i18n="apply_modal_title">
        Program Overview & Direct Apply
      </h3>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body" id="programDetailsBody"></div>
  </div>
</div>

<!-- 3. Email Alert Notification Modal -->
<div class="learnhub-modal-overlay" id="alertModal">
  <div class="learnhub-modal-card" style="max-width: 520px;">
    <div class="modal-card-header">
      <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">🔔 Get Application Alert</h3>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body">
      <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 16px;">
        Receive automated email reminders for <strong id="alertModalProgTitle" style="color: var(--primary);">Program</strong> when registration opens or when deadlines approach.
      </p>
      <form onsubmit="submitEmailAlert(event)">
        <div style="margin-bottom: 16px;">
          <label style="display: block; font-size: 0.82rem; font-weight: 800; color: var(--text-dark); margin-bottom: 6px;">Your Email Address</label>
          <input type="email" id="alertEmailInput" required placeholder="student@university.edu" class="search-pill-input" style="height: 44px; padding-left: 16px;" />
        </div>
        <div style="display: flex; justify-content: flex-end; gap: 10px;">
          <button type="button" class="btn-hero-compare" style="color: var(--text-dark); border-color: #cbd5e1;" onclick="closeAllModals()">Cancel</button>
          <button type="submit" class="btn-join-pill" style="background: var(--primary);">Save Alert</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- 4. Alumni VLOG Video Modal -->
<div class="learnhub-modal-overlay" id="alumniModal">
  <div class="learnhub-modal-card" style="max-width: 680px;">
    <div class="modal-card-header">
      <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">Alumni VLOG Experience</h3>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body" id="alumniModalBody"></div>
  </div>
</div>

<!-- 5. QR Code Fair Generator Modal -->
<div class="learnhub-modal-overlay" id="qrFairModal">
  <div class="learnhub-modal-card" style="max-width: 600px;">
    <div class="modal-card-header">
      <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);" data-i18n="fair_qr_title">
        International Education Fair QR Generator
      </h3>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body" style="text-align: center;">
      <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 18px;" data-i18n="fair_qr_sub">
        Generate dedicated instant QR codes by Theme or Region for recruitment booths and brochures.
      </p>

      <div style="display: flex; gap: 12px; margin-bottom: 18px; justify-content: center; flex-wrap: wrap;">
        <select id="qrThemeSelect" class="search-pill-input" style="width: auto; height: 42px; padding: 6px 14px;">
          <option value="all">All Disciplinary Themes</option>
          <option value="AI & Deep Tech">AI & Deep Tech</option>
          <option value="BCG & Sustainability">BCG & Sustainability</option>
          <option value="Smart Agriculture & Food">Smart Agriculture & Food</option>
          <option value="Tropical Medicine & Health">Tropical Medicine & Health</option>
          <option value="Cultural Heritage & Creative Arts">Cultural Heritage & Creative Arts</option>
          <option value="Global Business & Logistics">Global Business & Logistics</option>
        </select>

        <select id="qrRegionSelect" class="search-pill-input" style="width: auto; height: 42px; padding: 6px 14px;">
          <option value="all">All Regions of Thailand</option>
          <option value="Northern">Northern Thailand</option>
          <option value="Central">Central & Bangkok</option>
          <option value="Northeastern">Northeastern (Isan)</option>
          <option value="Eastern">Eastern (EEC)</option>
          <option value="Southern">Southern (Phuket & Andaman)</option>
          <option value="Western">Western Region</option>
        </select>
      </div>

      <div style="padding: 16px; background: #ffffff; border: 2px dashed var(--primary); border-radius: 16px; display: inline-block; margin-bottom: 14px; box-shadow: var(--shadow-card);">
        <div id="qrSvgHolder"></div>
      </div>

      <div style="font-size: 0.76rem; color: var(--text-light); margin-bottom: 18px; word-break: break-all;" id="qrTargetUrlDisplay">
        https://mobility.mhesi.go.th/portal
      </div>

      <button class="btn-join-pill" style="background: var(--primary); margin: 0 auto;" onclick="downloadFairQR()">
        <span data-i18n="btn_download_qr">Download Flyer QR Code</span>
      </button>
    </div>
  </div>
</div>

<!-- 6. Module C: Smart Personal Calendar Modal (Gap 1 + .ics Export) -->
<div class="learnhub-modal-overlay" id="calendarModal">
  <div class="learnhub-modal-card" style="max-width: 760px;">
    <div class="modal-card-header">
      <div>
        <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">Smart Personal Calendar</h3>
        <div style="font-size: 0.78rem; color: var(--text-muted);">Gap 1 Auto-Conflict Check • Applied (Dashed) vs Confirmed (Solid)</div>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <button class="btn-join-pill" style="background: var(--primary); padding: 7px 14px; font-size: 0.78rem;" onclick="exportPersonalCalendarICS()">Export .ics</button>
        <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
      </div>
    </div>
    <div class="modal-card-body" id="calendarModalBody"></div>
  </div>
</div>

<!-- 7. Module B: Passport KYC & PDPA Modal (Gap 4) -->
<div class="learnhub-modal-overlay" id="kycModal">
  <div class="learnhub-modal-card" style="max-width: 660px;">
    <div class="modal-card-header">
      <div>
        <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">Passport KYC Verification (PDPA)</h3>
        <div style="font-size: 0.78rem; color: var(--text-muted);">AES-256 Encrypted • Auto-Purge after 30 days</div>
      </div>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <span style="font-size:0.84rem; font-weight:700; color:var(--text-muted);">Verification Status:</span>
        <span id="v1KycStatusPill" class="spec-chip credit">Verified</span>
      </div>
      <form onsubmit="submitPassportKYC(event)">
        <div style="margin-bottom:12px;">
          <label style="display:block; font-size:0.8rem; font-weight:800; margin-bottom:4px;">Full Name (as on Passport)</label>
          <input type="text" id="v1KycName" class="search-pill-input" style="height:42px; padding-left:14px;" value="Jason Duello" required />
        </div>
        <div style="margin-bottom:12px;">
          <label style="display:block; font-size:0.8rem; font-weight:800; margin-bottom:4px;">Passport Bio-Page Photo (Mobile Camera Supported)</label>
          <input type="file" id="v1KycFile" accept="image/*" capture="environment" class="search-pill-input" style="height:42px; padding:8px 14px;" />
        </div>
        <div class="v2-pdpa-notice">
          <strong>Gap 4 PDPA Protection:</strong> Passport imagery is encrypted with AES-256, access-logged for authorized university staff only, and auto-purged after program completion.
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:16px;">
          <button type="button" class="btn-hero-compare" style="color:var(--text-dark); border-color:#cbd5e1;" onclick="simulateKycVerified()">Simulate Staff Verify</button>
          <button type="submit" class="btn-join-pill" style="background:var(--primary);">Submit KYC</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- 8. Modules A & D: Multi-Destination Program Builder & University Admin Modal (Gaps 2, 3, 5) -->
<div class="learnhub-modal-overlay" id="adminModal">
  <div class="learnhub-modal-card" style="max-width: 920px;">
    <div class="modal-card-header">
      <div>
        <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">University Admin Portal & Multi-Destination Builder</h3>
        <div style="font-size: 0.78rem; color: var(--text-muted);">Scoped CRUD • Gap 2 Unified Approval • Gap 3 Transit Buffer • Gap 5 Soft Delete</div>
      </div>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body">
      <div class="v2-admin-grid">
        <!-- Module A: Dynamic Multi-University Builder (1, 2, 3+ Universities) -->
        <div class="v2-admin-box">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <h4 style="font-size:0.98rem; font-weight:800;">สร้างโปรแกรม (1 หรือ หลายมหาวิทยาลัย)</h4>
            <button type="button" onclick="addBuilderUniLeg()" style="border:1px solid var(--primary); background:var(--primary-bg); color:var(--primary); border-radius:9999px; padding:4px 10px; font-size:0.72rem; font-weight:800; cursor:pointer;">+ เพิ่มมหาวิทยาลัย</button>
          </div>
          <form onsubmit="submitNewMultiProgram(event)">
            <input type="text" id="v1BuilderTitle" class="search-pill-input" style="height:38px; padding-left:14px; margin-bottom:8px;" placeholder="ชื่อโครงการ (เช่น CMU-CU-PSU Sustainability Route)" required />
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
              <select id="v1BuilderTheme" class="search-pill-input" style="height:36px; padding:4px 10px; font-size:0.78rem;">
                <option value="BCG & Sustainability">BCG & Sustainability</option>
                <option value="AI & Deep Tech">AI & Deep Tech</option>
                <option value="Smart Agriculture & Food">Smart Agriculture & Food</option>
                <option value="Tropical Medicine & Health">Tropical Medicine & Health</option>
                <option value="Arts, Culture & Heritage">Arts, Culture & Heritage</option>
                <option value="Global Business & Logistics">Global Business & Logistics</option>
              </select>
              <input type="text" id="v1BuilderCost" class="search-pill-input" style="height:36px; padding-left:12px; font-size:0.78rem;" value="USD 650 (Shared Quota)" placeholder="ค่าธรรมเนียม" required />
            </div>

            <div id="dynamicBuilderLegsWrap" style="display:flex; flex-direction:column; gap:8px; max-height:260px; overflow-y:auto; margin-bottom:10px; padding-right:2px;"></div>

            <div id="v1TransitAlert" class="v2-alert-danger" style="display:none;"></div>
            <button type="submit" class="btn-join-pill" style="background:var(--primary); width:100%; justify-content:center;">เผยแพร่โปรแกรม (Publish Program)</button>
          </form>
        </div>

        <!-- Module D: Unified Approval Queue (Gap 2) + Soft Delete (Gap 5) -->
        <div class="v2-admin-box">
          <h4 style="font-size:0.98rem; font-weight:800; margin-bottom:10px;">Applicants Queue (Gap 2) & Version Lock (Gap 5)</h4>
          <div id="v1AdminQueueBody" style="display:flex; flex-direction:column; gap:10px;"></div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 9. Role-Based Login / Logout Modal -->
<div class="learnhub-modal-overlay" id="loginModal">
  <div class="learnhub-modal-card" style="max-width: 520px;">
    <div class="modal-card-header">
      <div>
        <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">Sign In / Role Access (RBAC)</h3>
        <div style="font-size: 0.78rem; color: var(--text-muted);" id="loginCurrentStatusText">Currently signed in as Student</div>
      </div>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body">
      <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:16px;">
        <button class="login-role-card" onclick="loginAsRole('student')">
          <div>
            <div style="font-weight:800; font-size:0.9rem; color:var(--text-dark);">International Student (Jason Duello)</div>
            <div style="font-size:0.74rem; color:var(--text-muted);">jason.duello@tum.de • Browse, Passport KYC, Personal Calendar (No Program Creation)</div>
          </div>
          <span class="spec-chip credit">Login</span>
        </button>

        <button class="login-role-card" onclick="loginAsRole('uni_admin')">
          <div>
            <div style="font-weight:800; font-size:0.9rem; color:var(--text-dark);">University Admin (CMU Staff)</div>
            <div style="font-size:0.74rem; color:var(--text-muted);">ird@cmu.ac.th • Create Multi-Destination Programs, Unified Approval, Soft Cancel</div>
          </div>
          <span class="spec-chip" style="background:var(--primary-light); color:var(--primary);">Login</span>
        </button>

        <button class="login-role-card" onclick="loginAsRole('cupt_admin')">
          <div>
            <div style="font-weight:800; font-size:0.9rem; color:var(--text-dark);">CUPT Super Admin (ทปอ. พันธกิจสากล)</div>
            <div style="font-size:0.74rem; color:var(--text-muted);">admin@cupt.th • Full National Portal Governance & Program Management</div>
          </div>
          <span class="spec-chip" style="background:#1e2538; color:#fff;">Login</span>
        </button>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:12px; border-top:1px solid var(--border-subtle);">
        <span style="font-size:0.76rem; color:var(--text-muted);">Want to browse as Guest?</span>
        <button class="btn-hero-compare" style="color:#ef4444; border-color:#fecaca; padding:7px 16px; font-size:0.8rem;" onclick="logoutUser()">Logout</button>
      </div>
    </div>
  </div>
</div>

<!-- 10. Universal Confirmation Popup Modal (Add / Delete / Confirm) -->
<div class="learnhub-modal-overlay" id="confirmActionModal" style="z-index: 2500;">
  <div class="learnhub-modal-card" style="max-width: 440px;">
    <div class="modal-card-header">
      <h3 id="confirmModalTitle" style="font-size: 1.05rem; font-weight: 800; color: var(--text-dark);">Confirm Action</h3>
      <button class="btn-close-modal" onclick="closeConfirmPopup()">✕</button>
    </div>
    <div class="modal-card-body" style="padding: 20px 24px;">
      <p id="confirmModalMessage" style="font-size: 0.88rem; color: var(--text-body); line-height: 1.55; margin-bottom: 20px;"></p>
      <div style="display: flex; justify-content: flex-end; gap: 10px;">
        <button type="button" class="btn-hero-compare" style="color: var(--text-dark); border-color: #cbd5e1;" onclick="closeConfirmPopup()">Cancel</button>
        <button type="button" id="confirmModalOkBtn" class="btn-join-pill" style="background: var(--primary);">Confirm</button>
      </div>
    </div>
  </div>
</div>

<!-- Toast Popup -->
<div id="toastAlert" style="position: fixed; bottom: 24px; right: 24px; background: #1e293b; color: #ffffff; padding: 14px 22px; border-radius: 9999px; font-size: 0.88rem; font-weight: 700; display: none; z-index: 3000; box-shadow: 0 10px 25px rgba(0,0,0,0.2);"></div>

<!-- Leaflet Real Map Plugin & Core Script Bundle -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" crossorigin=""></script>
<script src="assets/js/data-fallback.js"></script>
<script src="assets/js/app.js"></script>

</body>
</html>
