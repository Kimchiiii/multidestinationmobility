<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <link rel="icon" type="image/png" href="{{ asset('assets/images/cupt_favicon.png') }}">
  <title>CUPT Multi-Destination Mobility Program | 35 Thai Universities Portal</title>
  <meta name="description" content="Centralized Multi-Destination Mobility Platform uniting 35 Thai universities. Explore cross-campus academic journeys with international credit transfers.">

  <!-- Google Fonts: Plus Jakarta Sans & Prompt for bilingual typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin="" />
  <link rel="stylesheet" href="{{ asset('assets/css/style.css') }}?v=20261215">
</head>
<body>

<div class="learnhub-container">

  <!-- =========================================================================
       Main Content Area (Full Width - Top Navbar Only, No Left Sidebar)
       ========================================================================= -->
  <main class="learnhub-main">

    <!-- Top Navbar: Transparent CUPT Logo + Search Bar + Language + Profile + Logout -->
    <header class="top-navbar">
      <a href="#" class="brand-header" style="padding: 0; flex-shrink: 0;">
        <img src="{{ asset('assets/images/cupt_logo_nobg.png') }}" alt="CUPT - Council of University Presidents of Thailand" style="height: 44px; width: auto; object-fit: contain; display: block;" />
      </a>

      <div class="search-pill-container">
        <svg class="search-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="text" id="globalSearchInput" class="search-pill-input" placeholder="Search 146 programs by name, university, city, or field..." />
      </div>

      <div class="top-actions-row">
        <!-- Bilingual Switcher (Moved next to Search Bar) -->
        <div style="display: flex; background: #ffffff; border: 1px solid var(--border-subtle); border-radius: 9999px; padding: 3px; flex-shrink: 0;">
          <button class="lang-btn active" data-lang="en" style="border: none; background: var(--primary); padding: 5px 12px; border-radius: 9999px; font-size: 0.76rem; font-weight: 800; color: #ffffff; cursor: pointer;">EN</button>
          <button class="lang-btn" data-lang="th" style="border: none; background: transparent; padding: 5px 12px; border-radius: 9999px; font-size: 0.76rem; font-weight: 800; color: var(--text-muted); cursor: pointer;">ไทย</button>
        </div>

        @auth
          @if (Auth::user()->role === 'cupt_admin')
            <a href="{{ route('admin.roles') }}" style="text-decoration:none; border: 1px solid var(--primary); background: var(--primary-bg); color: var(--primary); padding: 7px 14px; border-radius: 9999px; font-size: 0.78rem; font-weight: 800; white-space: nowrap;">Role Settings</a>
          @endif
          <div class="user-profile-pill" id="rbacProfilePill" title="{{ Auth::user()->email }}">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="User" class="user-avatar-img" id="rbacAvatarImg" />
            <span class="user-name-text" id="rbacRoleLabel">{{ Auth::user()->name }}</span>
          </div>
          <form method="POST" action="{{ route('logout') }}" style="margin:0;">
            @csrf
            <button type="submit" style="border: 1px solid #fecaca; background: #fef2f2; color: #ef4444; padding: 8px 14px; border-radius: 9999px; font-size: 0.78rem; font-weight: 800; cursor: pointer; white-space: nowrap;">Logout</button>
          </form>
        @else
          <a href="{{ route('login') }}" style="text-decoration:none; border: 1px solid var(--primary); background: var(--primary); color: #ffffff; padding: 8px 18px; border-radius: 9999px; font-size: 0.8rem; font-weight: 800; white-space: nowrap;">Sign In</a>
          <a href="{{ route('register') }}" style="text-decoration:none; border: 1px solid var(--border-subtle); background: #ffffff; color: var(--text-dark); padding: 8px 16px; border-radius: 9999px; font-size: 0.8rem; font-weight: 800; white-space: nowrap;">Register</a>
        @endauth
      </div>
    </header>

    <!-- Skewings-Style Interactive Hero Map Banner (Live Plotted Thailand Map) -->
    <section class="skewings-hero-map-card">
      <!-- Live Interactive Leaflet Thailand Map Background -->
      <div id="heroThailandLeafletMap" class="hero-live-map-bg"></div>
      <div class="hero-map-left-fade"></div>

      <!-- Left Content Overlay (Headline + Region Quick Filter Pills) -->
      <div class="hero-map-overlay-left">
        <div class="hero-text-stack">
          <span class="hero-eyebrow-txt">CUPT THAILAND • MULTI-DESTINATION MOBILITY</span>
          <h1 class="hero-display-title">Experience The<br/>Magic Of Study<br/>In Thailand !</h1>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:16px;">
            <button class="region-chip-btn" data-region="Northern" onclick="filterByRegion('Northern')" style="padding:4px 9px; font-size:0.7rem;">North <strong>23</strong></button>
            <button class="region-chip-btn" data-region="Central" onclick="filterByRegion('Central')" style="padding:4px 9px; font-size:0.7rem;">Central <strong>80</strong></button>
            <button class="region-chip-btn" data-region="Northeastern" onclick="filterByRegion('Northeastern')" style="padding:4px 9px; font-size:0.7rem;">Isan <strong>25</strong></button>
            <button class="region-chip-btn" data-region="Eastern" onclick="filterByRegion('Eastern')" style="padding:4px 9px; font-size:0.7rem;">East <strong>1</strong></button>
            <button class="region-chip-btn" data-region="Southern" onclick="filterByRegion('Southern')" style="padding:4px 9px; font-size:0.7rem;">South <strong>17</strong></button>
            <button class="region-chip-btn" data-region="Western" onclick="filterByRegion('Western')" style="padding:4px 9px; font-size:0.7rem;">West <strong>0</strong></button>
          </div>
        </div>
      </div>

      <!-- Bottom-Right Floating Cutout Card (Know More -> + 35 Universities) -->
      <div class="hero-cutout-corner" onclick="openFullMapModal()">
        <div class="hero-cutout-top">
          <span>Know More</span>
          <span>→</span>
        </div>
        <div class="hero-cutout-bottom">
          <div class="hero-mini-avatars">
            <img src="https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=80&q=80" alt="Chiang Mai" />
            <img src="https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=80&q=80" alt="Bangkok" />
            <img src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=80&q=80" alt="Southern" />
          </div>
          <div>
            <div style="font-size:0.78rem; font-weight:800; color:var(--text-dark);">35 Thai Universities</div>
            <div style="font-size:0.68rem; color:var(--text-muted); line-height:1.25;">146+ Real Mobility Programs<br/>Click any pin on the map</div>
          </div>
        </div>
      </div>
    </section>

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

          <!-- Unified Quick Checkboxes (Moved from Right Sidebar) -->
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px 16px; margin-top:12px; padding-top:12px; border-top:1px solid var(--border-subtle); font-size:0.76rem; font-weight:700; color:var(--text-body);">
            <span style="color:var(--text-muted); font-weight:800;" data-i18n="filter_degree">Academic Level:</span>
            <label style="display:inline-flex; align-items:center; gap:5px; cursor:pointer;"><input type="checkbox" class="filter-degree-cb" value="Undergraduate" /> Undergraduate</label>
            <label style="display:inline-flex; align-items:center; gap:5px; cursor:pointer;"><input type="checkbox" class="filter-degree-cb" value="Postgraduate (Master/PhD)" /> Postgraduate</label>
            <label style="display:inline-flex; align-items:center; gap:5px; cursor:pointer;"><input type="checkbox" class="filter-degree-cb" value="Non-degree (Summer/Short Course)" /> Short Course</label>

            <span style="color:var(--border-subtle);">|</span>
            <span style="color:var(--text-muted); font-weight:800;" data-i18n="filter_quarter">Quarter:</span>
            <label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox" class="filter-quarter-cb" value="Q1" /> Q1</label>
            <label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox" class="filter-quarter-cb" value="Q2" /> Q2</label>
            <label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox" class="filter-quarter-cb" value="Q3" /> Q3</label>
            <label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox" class="filter-quarter-cb" value="Q4" /> Q4</label>

            <span style="color:var(--border-subtle);">|</span>
            <label style="display:inline-flex; align-items:center; gap:5px; cursor:pointer; color:var(--primary);"><input type="checkbox" id="cbCreditOnly" /> <span data-i18n="filter_credit_only">Transferable Credits Only</span></label>
          </div>
        </div>

        <!-- Section: Featured Mobility Programs -->
        <section style="margin-bottom: 28px;">
          <div class="section-nav-header" id="programsExplorerHeading">
            <div>
              <h2 class="section-nav-title" data-i18n="results_title">Featured Mobility Programs</h2>
              <span style="font-size: 0.82rem; color: var(--text-muted);" id="resultsCountNumber">12 programs found</span>
            </div>
            <div class="carousel-arrows" style="gap: 8px; flex-wrap: wrap;">
              <!-- Moved Action Buttons (Role-based: Student vs Admin/CUPT) -->
              <button id="btnQuickCalendar" class="btn-join-pill" style="display: none; background: #ffffff; color: var(--primary); border: 1px solid var(--primary-light); padding: 7px 14px; font-size: 0.78rem;" onclick="openCalendarModal()" data-i18n="nav_calendar">Personal Calendar</button>
              <button id="btnQuickApplicants" class="btn-join-pill" style="display: none; background: #ffffff; color: var(--primary); border: 1px solid var(--primary); padding: 7px 14px; font-size: 0.78rem;" onclick="openApplicantsReviewModal()" data-i18n="nav_applicants">Applicant Selection</button>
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

<!-- 6. Module C: Google-Calendar-Style Smart Personal Calendar Modal (Day / Week / Month / Year / Schedule) -->
<div class="learnhub-modal-overlay" id="calendarModal">
  <div class="learnhub-modal-card" style="max-width: 1060px;">
    <div class="modal-card-header" style="padding: 14px 22px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="width:32px; height:32px; border-radius:8px; background:#eff6ff; color:#2563eb; display:inline-flex; align-items:center; justify-content:center; font-weight:800; font-size:0.85rem;">31</span>
        <div>
          <h3 style="font-size: 1.05rem; font-weight: 800; color: var(--text-dark);">CUPT Mobility Calendar</h3>
          <div style="font-size: 0.72rem; color: var(--text-muted);">Day / Week / Month / Year / Schedule • Gap 1 Conflict Protection</div>
        </div>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <button class="btn-join-pill" style="background: #0f172a; padding: 7px 14px; font-size: 0.76rem;" onclick="exportPersonalCalendarICS()">Export .ics</button>
        <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
      </div>
    </div>
    <div class="modal-card-body" id="calendarModalBody" style="padding: 18px 22px;"></div>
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

<!-- 8A. Module A: Dedicated Create Program Modal (Full Specification + Image + Separate Dates + Req Docs) -->
<div class="learnhub-modal-overlay" id="adminModal">
  <div class="learnhub-modal-card" style="max-width: 820px;">
    <div class="modal-card-header">
      <div>
        <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">Create Mobility Program (Single / Multi-Destination)</h3>
        <div style="font-size: 0.78rem; color: var(--text-muted);">Cover Image • Capacity • Separate Application & Program Dates • Required Documents • Gap 3 Transit Buffer</div>
      </div>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body">
      <form onsubmit="submitNewMultiProgram(event)" style="display:flex; flex-direction:column; gap:14px;">
        <!-- 1. Basic Info & Cover Image -->
        <div style="display:grid; grid-template-columns:1.5fr 1fr; gap:12px;">
          <div>
            <label class="filter-field-lbl" style="display:block; font-size:0.74rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Program Title *</label>
            <input type="text" id="v1BuilderTitle" class="filter-control" placeholder="e.g., CMU-CU-PSU Sustainability Mobility 2026" required />
          </div>
          <div>
            <label style="display:block; font-size:0.74rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Cover Image (Upload Poster/Photo)</label>
            <input type="file" id="v1BuilderImageFile" accept="image/*" class="filter-control" style="padding:5px 8px;" onchange="previewBuilderImage(event)" />
          </div>
        </div>
        <div id="v1BuilderImgPreviewWrap" style="display:none; height:120px; border-radius:12px; overflow:hidden; border:1px solid var(--border-subtle);">
          <img id="v1BuilderImgPreview" style="width:100%; height:100%; object-fit:cover;" />
        </div>

        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px;">
          <div>
            <label style="display:block; font-size:0.72rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Academic Theme</label>
            <select id="v1BuilderTheme" class="filter-control">
              <option value="BCG & Sustainability">BCG & Sustainability</option>
              <option value="AI & Deep Tech">AI & Deep Tech</option>
              <option value="Smart Agriculture & Food">Smart Agriculture & Food</option>
              <option value="Tropical Medicine & Health">Tropical Medicine & Health</option>
              <option value="Arts, Culture & Heritage">Arts, Culture & Heritage</option>
              <option value="Global Business & Logistics">Global Business & Logistics</option>
            </select>
          </div>
          <div>
            <label style="display:block; font-size:0.72rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Degree Level</label>
            <select id="v1BuilderDegree" class="filter-control">
              <option value="Undergraduate / Graduate">All Levels</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate (Master/PhD)">Postgraduate</option>
              <option value="Short Course / Summer">Short Course</option>
            </select>
          </div>
          <div>
            <label style="display:block; font-size:0.72rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Capacity (Max Seats) *</label>
            <input type="number" id="v1BuilderCapacity" class="filter-control" min="1" value="30" required />
          </div>
          <div>
            <label style="display:block; font-size:0.72rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Program Fee *</label>
            <input type="text" id="v1BuilderCost" class="filter-control" value="USD 650 (Shared Quota)" required />
          </div>
        </div>

        <!-- 2. Separate Application Dates vs Program Dates -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; background:#f8fafc; padding:12px; border-radius:12px; border:1px solid var(--border-subtle);">
          <div>
            <div style="font-size:0.76rem; font-weight:800; color:var(--primary); margin-bottom:6px;">Application Period (วันเปิด-ปิดรับสมัคร)</div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <div>
                <label style="font-size:0.68rem; font-weight:700; color:var(--text-muted);">App Open Date</label>
                <input type="date" id="v1AppOpenDate" class="filter-control" value="2026-06-01" required />
              </div>
              <div>
                <label style="font-size:0.68rem; font-weight:700; color:var(--text-muted);">App Close Date</label>
                <input type="date" id="v1AppCloseDate" class="filter-control" value="2026-08-31" required />
              </div>
            </div>
          </div>
          <div>
            <div style="font-size:0.76rem; font-weight:800; color:#059669; margin-bottom:6px;">Program Period (วันเริ่ม-สิ้นสุดโปรแกรม)</div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <div>
                <label style="font-size:0.68rem; font-weight:700; color:var(--text-muted);">Program Start</label>
                <input type="date" id="v1ProgStartDate" class="filter-control" value="2026-10-01" required />
              </div>
              <div>
                <label style="font-size:0.68rem; font-weight:700; color:var(--text-muted);">Program End</label>
                <input type="date" id="v1ProgEndDate" class="filter-control" value="2026-10-07" required />
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Required Documents & Credit Transfer -->
        <div style="background:#f8fafc; padding:12px; border-radius:12px; border:1px solid var(--border-subtle);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:0.76rem; font-weight:800; color:var(--text-dark);">Required Documents (เอกสารประกอบการสมัคร)</span>
            <label style="font-size:0.74rem; font-weight:800; color:var(--primary); cursor:pointer;">
              <input type="checkbox" id="v1BuilderCredit" checked /> Transferable Credits
            </label>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; font-size:0.76rem; font-weight:600; color:var(--text-body);">
            <label><input type="checkbox" class="req-doc-cb" value="Passport Bio-Page (KYC)" checked /> Passport Bio-Page</label>
            <label><input type="checkbox" class="req-doc-cb" value="Academic Transcript" checked /> Academic Transcript</label>
            <label><input type="checkbox" class="req-doc-cb" value="CV / Resume" checked /> CV / Resume</label>
            <label><input type="checkbox" class="req-doc-cb" value="Statement of Purpose (SOP)" /> Statement of Purpose</label>
            <label><input type="checkbox" class="req-doc-cb" value="Recommendation Letter" /> Recommendation Letter</label>
            <label><input type="checkbox" class="req-doc-cb" value="English Proficiency (IELTS/TOEFL)" /> English Proficiency</label>
          </div>
        </div>

        <div>
          <label style="display:block; font-size:0.74rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Program Description & Highlights</label>
          <textarea id="v1BuilderDesc" class="filter-control" style="height:64px; padding:8px 12px;" placeholder="Describe learning outcomes, benefits, accommodation, and eligibility..."></textarea>
        </div>

        <!-- 4. Multi-University Itinerary Legs -->
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:0.8rem; font-weight:800; color:var(--text-dark);">Participating Universities (1 หรือ หลายมหาวิทยาลัย)</span>
            <button type="button" onclick="addBuilderUniLeg()" style="border:1px solid var(--primary); background:var(--primary-bg); color:var(--primary); border-radius:9999px; padding:4px 12px; font-size:0.74rem; font-weight:800; cursor:pointer;">+ Add Co-Host University</button>
          </div>
          <div id="dynamicBuilderLegsWrap" style="display:flex; flex-direction:column; gap:8px; max-height:220px; overflow-y:auto;"></div>
        </div>

        <div id="v1TransitAlert" class="v2-alert-danger" style="display:none;"></div>

        <div style="display:flex; justify-content:flex-end; gap:10px; padding-top:6px;">
          <button type="button" class="btn-hero-compare" style="color:var(--text-dark); border-color:#cbd5e1;" onclick="closeAllModals()">Cancel</button>
          <button type="submit" class="btn-join-pill" style="background:var(--primary);">Publish Program</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- 8B. Module D: Dedicated Applicant Selection & Unified Approval Modal (Separated from Builder) -->
<div class="learnhub-modal-overlay" id="applicantsReviewModal">
  <div class="learnhub-modal-card" style="max-width: 820px;">
    <div class="modal-card-header">
      <div>
        <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">Applicant Selection & Unified Approval</h3>
        <div style="font-size: 0.78rem; color: var(--text-muted);">Review Passport KYC • Gap 2 Unified Co-Host Approval • Gap 5 Soft Cancel</div>
      </div>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body">
      <div id="v1AdminQueueBody" style="display:flex; flex-direction:column; gap:12px;"></div>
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

      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:12px; border-top:1px solid var(--border-subtle); gap:8px; flex-wrap:wrap;">
        <a href="{{ url('/login') }}" style="font-size:0.78rem; font-weight:800; color:var(--primary); text-decoration:none;">Open Full Login / Register Page →</a>
        <button class="btn-hero-compare" style="color:#ef4444; border-color:#fecaca; padding:7px 16px; font-size:0.8rem;" onclick="logoutUser()">Logout</button>
      </div>
    </div>
  </div>
</div>

<!-- 10. Minimalist Centered Confirmation & Status Popup Modal (Matching Reference) -->
<div class="learnhub-modal-overlay" id="confirmActionModal" style="z-index: 2500;">
  <div class="minimal-popup-card">
    <button class="minimal-popup-close" onclick="closeConfirmPopup()" aria-label="Close">✕</button>
    <div id="confirmPopupIcon" class="minimal-popup-halo warning">!</div>
    <h3 id="confirmModalTitle" class="minimal-popup-title">Are you Sure?</h3>
    <p id="confirmModalMessage" class="minimal-popup-msg"></p>
    <div class="minimal-popup-actions" id="confirmPopupActions">
      <button type="button" id="confirmModalOkBtn" class="minimal-btn-black">Confirm</button>
      <button type="button" id="confirmModalCancelBtn" class="minimal-btn-outline" onclick="closeConfirmPopup()">Cancel</button>
    </div>
  </div>
</div>

<!-- 11. Full-Size Interactive Thailand Map Modal -->
<div class="learnhub-modal-overlay" id="fullMapModal">
  <div class="learnhub-modal-card" style="max-width: 1020px;">
    <div class="modal-card-header">
      <div>
        <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">Interactive Thailand Mobility Map (35 Universities)</h3>
        <div style="font-size: 0.78rem; color: var(--text-muted);">Zoom, pan, and click any university pin to view details and filter programs</div>
      </div>
      <button class="btn-close-modal" onclick="closeAllModals()">✕</button>
    </div>
    <div class="modal-card-body" style="padding: 16px;">
      <div id="fullThailandLeafletMap" style="width: 100%; height: 540px; border-radius: 14px; overflow: hidden; z-index: 1;"></div>
    </div>
  </div>
</div>

<!-- Toast Popup -->
<div id="toastAlert" style="position: fixed; bottom: 24px; right: 24px; background: #1e293b; color: #ffffff; padding: 14px 22px; border-radius: 9999px; font-size: 0.88rem; font-weight: 700; display: none; z-index: 3000; box-shadow: 0 10px 25px rgba(0,0,0,0.2);"></div>

@php
  $authUserPayload = Auth::check() ? [
    'id' => Auth::user()->id,
    'name' => Auth::user()->name,
    'email' => Auth::user()->email,
    'role' => Auth::user()->role,
    'university_abbr' => Auth::user()->university_abbr,
    'passport_no' => Auth::user()->passport_no,
  ] : null;
@endphp
<!-- Real Authenticated User Context from Laravel Session -->
<script>
  window.AUTH_USER = @json($authUserPayload);
  window.LOGIN_URL = "{{ route('login') }}";
</script>

<!-- Leaflet Real Map Plugin & Core Script Bundle -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" crossorigin=""></script>
<script src="{{ asset('assets/js/data-fallback.js') }}"></script>
<script src="{{ asset('assets/js/app.js') }}?v=20261215c"></script>

</body>
</html>
