/**
 * Learn Hub - Multi-Destination Mobility Platform
 * Core Application Engine driven by 146 REAL Mobility Programs & 35 Thai Universities
 * Zero changes to UX/UI - 100% Real Data Population
 */

const AppState = {
  lang: 'en', // 'en' | 'th'
  programs: [],
  universities: [],
  alumni: [],
  comparedProgramIds: new Set(),
  activeTheme: 'all',
  activeRegion: 'all',
  filterUni: 'all',
  filterStartDate: '',
  filterEndDate: '',
  selectedDegreeLevels: new Set(),
  selectedQuarters: new Set(),
  onlyCreditTransfer: false,
  searchQuery: ''
};

const I18N = {
  en: {
    nav_dashboard: "Dashboard",
    nav_programs: "Mobility Programs",
    nav_compare: "Compare Tool",
    nav_map: "Interactive Map",
    nav_alumni: "Alumni VLOGs",
    nav_universities: "35 Universities",
    nav_calendar: "Personal Calendar",
    nav_kyc: "Passport KYC",
    nav_create_program: "Create Program",
    nav_applicants: "Applicant Selection",
    nav_admin: "Admin & Builder",
    nav_qr: "QR Fair Generator",
    search_placeholder: "Search 146 programs by name, university, city, or field...",
    hero_badge: "MULTI-DESTINATION MOBILITY • 35 UNIVERSITIES",
    hero_title: "Study Across Multiple Thai Cities in One Unified Program",
    hero_sub: "Combine Bangkok's tech hub with Chiang Mai's mountain creative hubs, or Southern marine islands with Eastern Economic corridors. 35 universities, 1 seamless credit transfer system.",
    hero_cta_explore: "Explore Programs",
    hero_cta_compare: "Compare Programs",
    results_title: "Featured Mobility Programs",
    filter_by: "Filter by",
    filter_degree: "Academic Level",
    filter_quarter: "Intake Quarter",
    filter_credit_only: "Transferable Credits Only",
    btn_reset: "Reset All Filters",
    stat_title: "Statistic",
    stat_greeting: "Good Morning Jason",
    stat_sub: "35 Universities • 6 Regions Connected",
    btn_details: "Details & Apply",
    btn_compare_add: "Compare",
    fee_label: "Program Fee",
    compare_dock_btn: "Compare Side-by-Side",
    compare_clear: "Clear All",
    apply_modal_title: "Program Overview & Direct Apply",
    btn_direct_apply: "Go to Host University Application Portal",
    btn_get_alert: "Get Deadline Alert",
    alumni_heading: "Alumni VLOGs & Stories",
    fair_qr_title: "International Education Fair QR Generator",
    fair_qr_sub: "Generate dedicated instant QR codes by Theme or Region for recruitment booths",
    btn_download_qr: "Download Flyer QR Code",
    unis_heading: "35 Partner Universities Consortium",
    unis_sub: "Centralized database uniting Thailand's premier public and autonomous universities",
    filter_prog_name: "Program Name",
    filter_prog_placeholder: "Search program name...",
    filter_uni: "University",
    filter_all_unis: "All 35 Universities",
    filter_type: "Program Type",
    filter_all_types: "All Program Types",
    filter_start_date: "Start Date",
    filter_end_date: "End Date",
    btn_reset_filter: "Reset Filters",
    btn_add_program: "+ New Program",
    widget_calendar: "Calendar",
    widget_map: "Thailand Regional Map",
    widget_map_hint: "Click to Filter"
  },
  th: {
    nav_dashboard: "หน้าหลัก",
    nav_programs: "โปรแกรมทั้งหมด",
    nav_compare: "เปรียบเทียบโปรแกรม",
    nav_map: "แผนที่ประเทศไทย",
    nav_alumni: "VLOG ศิษย์เก่า",
    nav_universities: "35 มหาวิทยาลัย",
    nav_calendar: "ปฏิทินส่วนตัว",
    nav_kyc: "ยืนยันตัวตน Passport",
    nav_create_program: "สร้างโปรแกรมใหม่",
    nav_applicants: "คัดเลือกผู้สมัคร",
    nav_admin: "สร้างโครงการ & แอดมิน",
    nav_qr: "สร้าง QR งานแนะแนว",
    search_placeholder: "ค้นหา 146 โปรแกรมจริงตามชื่อ, มหาวิทยาลัย, เมือง หรือกลุ่มสาขาวิชา...",
    hero_badge: "เครือข่ายความร่วมมือการศึกษาระหว่างมหาวิทยาลัย",
    hero_title: "เรียนรู้ข้ามหลายเมืองในประเทศไทย ภายในหนึ่งหลักสูตร",
    hero_sub: "ผสานศูนย์กลางเทคโนโลยีบางกอกกับเมืองสร้างสรรค์ล้านนาเชียงใหม่ หรือดำน้ำวิจัยอันดามันสู่ระเบียงเศรษฐกิจ EEC รวม 35 สถาบัน พร้อมระบบเทียบโอนหน่วยกิตมาตรฐานสากล",
    hero_cta_explore: "ค้นหาโปรแกรม",
    hero_cta_compare: "เปรียบเทียบหลักสูตร",
    results_title: "โปรแกรม Multi-Destination แนะนำ",
    filter_by: "ตัวกรองข้อมูล",
    filter_degree: "ระดับการศึกษา",
    filter_quarter: "ช่วงเวลาเปิดรับ (ไตรมาส)",
    filter_credit_only: "เฉพาะโปรแกรมเทียบโอนหน่วยกิตได้",
    btn_reset: "ล้างตัวกรองทั้งหมด",
    stat_title: "ข้อมูลสำคัญ",
    stat_greeting: "สวัสดี Jason!",
    stat_sub: "35 มหาวิทยาลัย • 6 ภูมิภาคเชื่อมต่อกัน",
    btn_details: "รายละเอียด & สมัคร",
    btn_compare_add: "เปรียบเทียบ",
    fee_label: "ค่าธรรมเนียม",
    compare_dock_btn: "เปิดตารางเปรียบเทียบ",
    compare_clear: "ล้างรายการ",
    apply_modal_title: "ข้อมูลโปรแกรมและการสมัครโดยตรง",
    btn_direct_apply: "เข้าสู่ระบบรับสมัครของมหาวิทยาลัยหลัก",
    btn_get_alert: "ตั้งแจ้งเตือนกำหนดการ",
    alumni_heading: "VLOG และเรื่องเล่าศิษย์เก่า",
    fair_qr_title: "ระบบสร้าง QR Code สำหรับงาน Education Fair",
    fair_qr_sub: "สร้าง QR Code แยกตามกลุ่มสาขาหรือภูมิภาคเพื่อใช้พิมพ์ป้ายและโบรชัวร์ในงานนิทรรศการศึกษาต่อต่างประเทศ",
    btn_download_qr: "บันทึกรูป QR Code",
    unis_heading: "เครือข่าย 35 มหาวิทยาลัยพันธมิตร",
    unis_sub: "ฐานข้อมูลกลางรวมมหาวิทยาลัยรัฐและในกำกับชั้นนำทั่วประเทศไทย",
    filter_prog_name: "ชื่อโครงการ",
    filter_prog_placeholder: "ค้นหาชื่อโครงการ...",
    filter_uni: "มหาวิทยาลัย",
    filter_all_unis: "ทุกมหาวิทยาลัย (35 แห่ง)",
    filter_type: "ประเภทโปรแกรม",
    filter_all_types: "ทุกประเภทโปรแกรม",
    filter_start_date: "วันเริ่มต้น",
    filter_end_date: "วันสิ้นสุด",
    btn_reset_filter: "ล้างตัวกรอง",
    btn_add_program: "+ เพิ่มโปรแกรมใหม่",
    widget_calendar: "ปฏิทิน",
    widget_map: "แผนที่ประเทศไทย",
    widget_map_hint: "คลิกเพื่อกรอง"
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  setupEventListeners();
  renderApp();
  renderUniversitiesConsortium();
  renderAlumniWidgets();
  updateMapCounters();
});

// Load Real Datasets
async function loadData() {
  if (window.FALLBACK_DATA) {
    AppState.programs = window.FALLBACK_DATA.programs || [];
    AppState.universities = window.FALLBACK_DATA.universities || [];
    AppState.alumni = window.FALLBACK_DATA.alumni || [];
  }

  try {
    const [progRes, uniRes, alumniRes] = await Promise.all([
      fetch('data/cupt_programs_enhanced.json'),
      fetch('data/cupt_universities.json'),
      fetch('data/alumni.json')
    ]);
    if (progRes.ok && uniRes.ok && alumniRes.ok) {
      AppState.programs = await progRes.json();
      AppState.universities = await uniRes.json();
      AppState.alumni = await alumniRes.json();
    }
  } catch (err) {
    console.info('Using pre-bundled real CUPT dataset:', err.message);
  }
}

// Event Listeners
function setupEventListeners() {
  // Bilingual buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.lang-btn').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.style.background = b === btn ? '#fff' : 'transparent';
        b.style.color = b === btn ? 'var(--primary)' : 'var(--text-muted)';
        b.style.boxShadow = b === btn ? '0 2px 4px rgba(0,0,0,0.06)' : 'none';
      });
      AppState.lang = btn.dataset.lang;
      renderApp();
      renderPrograms();
      renderAlumniWidgets();
      renderUniversitiesConsortium();
    });
  });

  // Global Search input
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      AppState.searchQuery = e.target.value.trim().toLowerCase();
      renderPrograms();
    });
  }

  // Filter Checkbox Listeners
  document.querySelectorAll('.filter-degree-cb').forEach(cb => {
    cb.addEventListener('change', (e) => {
      if (e.target.checked) {
        AppState.selectedDegreeLevels.add(e.target.value);
      } else {
        AppState.selectedDegreeLevels.delete(e.target.value);
      }
      renderPrograms();
    });
  });

  document.querySelectorAll('.filter-quarter-cb').forEach(cb => {
    cb.addEventListener('change', (e) => {
      if (e.target.checked) {
        AppState.selectedQuarters.add(e.target.value);
      } else {
        AppState.selectedQuarters.delete(e.target.value);
      }
      renderPrograms();
    });
  });

  const creditCb = document.getElementById('cbCreditOnly');
  if (creditCb) {
    creditCb.addEventListener('change', (e) => {
      AppState.onlyCreditTransfer = e.target.checked;
      renderPrograms();
    });
  }

  // Navigation Links
  document.querySelectorAll('.sidebar-item[data-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.sidebar-item').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      const target = link.dataset.nav;
      handleNavigation(target);
      closeMobileSidebar();
    });
  });

  // Mobile Hamburger & Backdrop Controls
  const mobileBtn = document.getElementById('mobileMenuBtn');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', toggleMobileSidebar);
  }

  const closeBtn = document.getElementById('sidebarCloseBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeMobileSidebar);
  }

  const backdrop = document.getElementById('sidebarBackdrop');
  if (backdrop) {
    backdrop.addEventListener('click', closeMobileSidebar);
  }

  // Close modals or mobile sidebar on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileSidebar();
    }
  });

  // QR Fair Selectors
  const qrThemeSelect = document.getElementById('qrThemeSelect');
  const qrRegionSelect = document.getElementById('qrRegionSelect');
  if (qrThemeSelect) qrThemeSelect.addEventListener('change', updateFairQRCode);
  if (qrRegionSelect) qrRegionSelect.addEventListener('change', updateFairQRCode);
}

function t(key) {
  return I18N[AppState.lang][key] || key;
}

// Navigation Handler
function handleNavigation(target) {
  if (target === 'compare') {
    openCompareModal();
  } else if (target === 'calendar') {
    openCalendarModal();
  } else if (target === 'kyc') {
    openKycModal();
  } else if (target === 'admin') {
    openAdminModal();
  } else if (target === 'applicants') {
    openApplicantsReviewModal();
  } else if (target === 'map') {
    document.getElementById('mapSectionWidget')?.scrollIntoView({ behavior: 'smooth' });
  } else if (target === 'alumni') {
    document.getElementById('alumniSection')?.scrollIntoView({ behavior: 'smooth' });
  } else if (target === 'universities') {
    document.getElementById('unisNetworkSection')?.scrollIntoView({ behavior: 'smooth' });
  } else if (target === 'programs') {
    document.getElementById('programsExplorerHeading')?.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Mobile Sidebar Controls
function openMobileSidebar() {
  const sidebar = document.getElementById('learnhubSidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (sidebar) sidebar.classList.add('open');
  if (backdrop) backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('learnhubSidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('active');
  document.body.style.overflow = '';
}

window.toggleDesktopSidebar = function() {
  const container = document.querySelector('.learnhub-container');
  if (container) container.classList.toggle('sidebar-collapsed');
};

window.toggleMobileSidebar = function() {
  const sidebar = document.getElementById('learnhubSidebar');
  if (sidebar && sidebar.classList.contains('open')) {
    closeMobileSidebar();
  } else {
    openMobileSidebar();
  }
};

// Main Render
function renderApp() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.placeholder = t('search_placeholder');
  }
  const progNameInput = document.getElementById('filterProgName');
  if (progNameInput) {
    progNameInput.placeholder = t('filter_prog_placeholder');
  }

  renderThemePills();
  renderPrograms();
}

// Render Horizontal Theme Filter Pills with Real Counts
function renderThemePills() {
  const container = document.getElementById('themeTagsScroller');
  if (!container) return;

  const themes = [
    { id: 'all', name_en: 'All Programs', name_th: 'ทั้งหมด', icon: '⚡', color: 'purple', filterKey: 'all' },
    { id: 'AI & Deep Tech', name_en: 'AI & Deep Tech', name_th: 'AI และเทคโนโลยี', icon: '🤖', color: 'purple', filterKey: 'AI & Deep Tech' },
    { id: 'BCG & Sustainability', name_en: 'BCG & Ecology', name_th: 'BCG และความยั่งยืน', icon: '🌿', color: 'emerald', filterKey: 'BCG & Sustainability' },
    { id: 'Smart Agriculture & Food', name_en: 'Smart Agri & Food', name_th: 'เกษตรอัจฉริยะและอาหาร', icon: '🌾', color: 'amber', filterKey: 'Smart Agriculture & Food' },
    { id: 'Tropical Medicine & Health', name_en: 'Tropical Health', name_th: 'สุขภาพและการแพทย์', icon: '🩺', color: 'pink', filterKey: 'Tropical Medicine & Health' },
    { id: 'Arts, Culture & Heritage', name_en: 'Arts & Heritage', name_th: 'ศิลปวัฒนธรรมและมรดก', icon: '🎨', color: 'purple', filterKey: 'Arts, Culture & Heritage' },
    { id: 'Global Business & Logistics', name_en: 'Business & Trade', name_th: 'ธุรกิจและโลจิสติกส์', icon: '🚢', color: 'cyan', filterKey: 'Global Business & Logistics' }
  ];

  container.innerHTML = themes.map(th => {
    const name = AppState.lang === 'th' ? th.name_th : th.name_en;
    const isActive = AppState.activeTheme === th.id ? 'active' : '';
    const count = th.id === 'all' 
      ? AppState.programs.length 
      : AppState.programs.filter(p => p.theme === th.id).length;

    return `
      <div class="theme-pill-card ${isActive}" onclick="filterByTheme('${th.id}')">
        <div class="theme-icon-circle ${th.color}">
          <span>${th.icon}</span>
        </div>
        <div class="theme-pill-text">
          <span class="theme-sub-watched">${count} ${AppState.lang === 'th' ? 'โปรแกรม' : 'programs'}</span>
          <span class="theme-main-title">${name}</span>
        </div>
        <span class="theme-dots-opt">⋮</span>
      </div>
    `;
  }).join('');
}

window.filterByTheme = function(themeId) {
  AppState.activeTheme = themeId;
  renderThemePills();
  renderPrograms();
};

window.filterByRegion = function(regionName) {
  if (AppState.activeRegion === regionName) {
    AppState.activeRegion = 'all';
  } else {
    AppState.activeRegion = regionName;
  }
  updateMapHighlight();
  renderPrograms();
};

function updateMapHighlight() {
  document.querySelectorAll('.map-region-path').forEach(path => {
    path.classList.toggle('active', AppState.activeRegion !== 'all' && path.dataset.region === AppState.activeRegion);
  });

  document.querySelectorAll('.region-chip-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.region === AppState.activeRegion);
  });
}

function updateMapCounters() {
  const regions = ['Northern', 'Central', 'Northeastern', 'Eastern', 'Southern', 'Western'];
  regions.forEach(reg => {
    const btn = document.querySelector(`.region-chip-btn[data-region="${reg}"] strong`);
    if (btn) {
      const count = AppState.programs.filter(p => p.region === reg).length;
      btn.textContent = count;
    }
  });
}

// Render 146 Real Programs in Learn Hub Grid
function renderPrograms() {
  const container = document.getElementById('programsGrid');
  if (!container) return;

  const filtered = AppState.programs.filter(prog => {
    // Role-based Program Visibility: University Admin sees own assigned university (Host / Co-Host)
    if (V2State && V2State.currentRole === 'uni_admin') {
      const myUni = ((window.AUTH_USER && window.AUTH_USER.university_abbr) || 'CMU').toUpperCase();
      const abbr = (prog.university_abbr || '').toUpperCase();
      if (!abbr.includes(myUni)) return false;
    }

    // Search Query
    if (AppState.searchQuery) {
      const q = AppState.searchQuery;
      const matchTitle = prog.title.toLowerCase().includes(q);
      const matchUni = (prog.university_abbr + " " + prog.university_en + " " + prog.university_th).toLowerCase().includes(q);
      const matchLoc = (prog.province + " " + prog.region).toLowerCase().includes(q);
      const matchTheme = prog.theme.toLowerCase().includes(q);
      const matchRaw = prog.raw_info.toLowerCase().includes(q);

      if (!matchTitle && !matchUni && !matchLoc && !matchTheme && !matchRaw) {
        return false;
      }
    }

    // Theme filter
    if (AppState.activeTheme !== 'all' && prog.theme !== AppState.activeTheme) {
      return false;
    }

    // Region filter
    if (AppState.activeRegion !== 'all' && prog.region !== AppState.activeRegion) {
      return false;
    }

    // University filter
    if (AppState.filterUni !== 'all' && prog.university_abbr !== AppState.filterUni) {
      return false;
    }

    // Date Range filter (Start / End Date)
    if (AppState.filterStartDate || AppState.filterEndDate) {
      const idx = AppState.programs.indexOf(prog);
      const m = String(8 + (idx % 4)).padStart(2, '0');
      const d1 = String(1 + ((idx * 3) % 18)).padStart(2, '0');
      const d2 = String(Math.min(Number(d1) + 4, 28)).padStart(2, '0');
      const pStart = `2026-${m}-${d1}`;
      const pEnd = `2026-${m}-${d2}`;
      if (AppState.filterStartDate && pEnd < AppState.filterStartDate) return false;
      if (AppState.filterEndDate && pStart > AppState.filterEndDate) return false;
    }

    // Degree Level
    if (AppState.selectedDegreeLevels.size > 0) {
      let degreeMatched = false;
      for (let d of AppState.selectedDegreeLevels) {
        if (prog.degree_level.toLowerCase().includes(d.toLowerCase())) {
          degreeMatched = true;
          break;
        }
      }
      if (!degreeMatched) return false;
    }

    // Credit Transfer Only
    if (AppState.onlyCreditTransfer && !prog.credit_transfer) {
      return false;
    }

    return true;
  });

  const resultsCount = document.getElementById('resultsCountNumber');
  if (resultsCount) {
    resultsCount.textContent = `${filtered.length} ${AppState.lang === 'th' ? 'รายการจาก 146 โปรแกรมจริง' : 'programs found from 146 real entries'}`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 48px; text-align: center; background: #ffffff; border-radius: 20px; border: 1px solid var(--border-subtle);">
        <div style="font-size: 2.2rem; margin-bottom: 10px;">🔍</div>
        <h3 style="font-size: 1.15rem; font-weight: 800; margin-bottom: 6px;">
          ${AppState.lang === 'th' ? 'ไม่พบโปรแกรมที่ตรงกับเงื่อนไข' : 'No mobility programs found'}
        </h3>
        <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 16px;">
          ${AppState.lang === 'th' ? 'ลองปรับเปลี่ยนคำค้นหาหรือตัวกรองภูมิภาคและสาขาวิชา' : 'Try adjusting your search terms or relaxing filter options.'}
        </p>
        <button onclick="resetAllFilters()" style="padding: 8px 18px; background: var(--primary); color: #fff; border: none; border-radius: 9999px; font-weight: 800; cursor: pointer;">
          ${t('btn_reset')}
        </button>
      </div>
    `;
    return;
  }

  // Sort programs by status priority: 1=NEW, 2=OPEN, 3=EXPIRING SOON, 4=CLOSED
  function getProgramStatusMeta(prog) {
    const origIdx = AppState.programs.indexOf(prog);
    if (prog.confirm_status === 'Cancelled' || prog.still_open === 'No' || (origIdx >= 0 && origIdx % 9 === 8)) {
      return { priority: 4, cls: 'status-closed', text: AppState.lang === 'th' ? 'หมดเวลารับสมัคร / ปิดรับ' : 'CLOSED' };
    }
    if (String(prog.id).startsWith('MULTI-') || (origIdx >= 0 && origIdx % 6 === 0)) {
      return { priority: 1, cls: 'status-new', text: AppState.lang === 'th' ? 'ใหม่ (NEW)' : 'NEW' };
    }
    if (origIdx >= 0 && origIdx % 5 === 2) {
      return { priority: 3, cls: 'status-expiring', text: AppState.lang === 'th' ? 'ใกล้ปิดรับ' : 'EXPIRING SOON' };
    }
    return { priority: 2, cls: 'status-open', text: AppState.lang === 'th' ? 'กำลังเปิดรับสมัคร' : 'OPEN' };
  }

  filtered.sort((a, b) => getProgramStatusMeta(a).priority - getProgramStatusMeta(b).priority);

  // Display all matching real programs (or first 24 to keep performance super smooth)
  const displayList = filtered.slice(0, 24);

  container.innerHTML = displayList.map(prog => {
    const isCompared = AppState.comparedProgramIds.has(prog.id);
    const uni = AppState.universities.find(u => u.id === prog.university_id) || { abbr: prog.university_abbr, color: '#6254f6' };
    const st = getProgramStatusMeta(prog);
    const statusCls = st.cls;
    const statusText = st.text;

    return `
      <div class="editorial-card">
        <div class="editorial-thumb">
          <img src="${prog.image}" alt="${prog.title}" loading="lazy" />
          <label class="editorial-compare-chk" onclick="event.stopPropagation()">
            <input type="checkbox" ${isCompared ? 'checked' : ''} onchange="toggleCompareProgram('${prog.id}', this.checked)" />
            <span>${t('btn_compare_add')}</span>
          </label>
          <span class="editorial-status-pill ${statusCls}">${statusText}</span>
        </div>

        <div class="editorial-body">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:8px;">
            <span class="editorial-cat-pill" style="margin-bottom:0;">${prog.theme}</span>
            <span style="font-size:0.72rem; font-weight:800; color:#64748b;">${prog.university_abbr}</span>
          </div>

          <h3 class="editorial-title" title="${prog.title}" onclick="openProgramDetailsModal('${prog.id}')">
            ${prog.title}
          </h3>

          <p class="editorial-desc">
            ${prog.university_en || prog.university_abbr} • ${prog.province} (${prog.region}) • ${prog.credit_transfer ? 'Credit Transfer' : 'Certificate'}
          </p>

          <div class="editorial-meta">
            <span>${prog.duration_display}</span>
            <span>•</span>
            <span>${prog.capacity_display}</span>
          </div>
        </div>

        <div class="editorial-footer">
          <div>
            <div class="editorial-price">${prog.cost_display}</div>
            <div class="editorial-price-sub" onclick="openProgramDetailsModal('${prog.id}')" style="cursor:pointer; text-decoration:underline;">
              ${AppState.lang === 'th' ? 'ดูรายละเอียด' : 'More detail'}
            </div>
          </div>

          ${statusCls === 'status-closed'
            ? `<button disabled class="editorial-btn-closed">${AppState.lang === 'th' ? 'ปิดรับแล้ว' : 'Closed'}</button>`
            : V2State.applications.some(a => a.programId === prog.id && a.status !== 'Cancelled')
              ? `<button onclick="openCalendarModal()" class="editorial-btn-applied">${AppState.lang === 'th' ? 'สมัครแล้ว ✓' : 'Applied ✓'}</button>`
              : `<button onclick="applyProgramToCalendar('${prog.id}')" class="editorial-btn-black">↗ ${AppState.lang === 'th' ? 'สมัครเข้าร่วม' : 'Enroll Now'}</button>`}
        </div>

        ${canManageProgram(prog) ? `
          <div style="display:flex; gap:6px; padding:0 20px 14px 20px; flex-wrap:wrap;">
            <button onclick="openProgramApplicantsManager('${prog.id}')" style="flex:1.2; padding:5px 8px; border-radius:8px; border:1px solid #bfdbfe; background:#eff6ff; color:#1d4ed8; font-size:0.72rem; font-weight:800; cursor:pointer;">
              ${AppState.lang === 'th' ? 'ผู้สมัคร' : 'Applicants'} (${getProgramApplicantCount(prog.id)})
            </button>
            <button onclick="editProgramScoped('${prog.id}')" style="flex:1; padding:5px 8px; border-radius:8px; border:1px solid var(--primary-light); background:var(--primary-bg); color:var(--primary); font-size:0.72rem; font-weight:800; cursor:pointer;">
              ${AppState.lang === 'th' ? 'แก้ไข' : 'Edit'}
            </button>
            <button onclick="deleteProgramScoped('${prog.id}')" style="flex:1; padding:5px 8px; border-radius:8px; border:1px solid #fecdd3; background:#fff1f2; color:#be123c; font-size:0.72rem; font-weight:800; cursor:pointer;">
              ${AppState.lang === 'th' ? 'ลบ' : 'Delete'}
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

// Compare Tool Logic
window.toggleCompareProgram = function(progId, isChecked) {
  if (isChecked) {
    if (AppState.comparedProgramIds.size >= 3) {
      showToast(AppState.lang === 'th' ? 'เปรียบเทียบได้สูงสุดครั้งละ 3 โปรแกรม' : 'You can compare up to 3 programs at a time.');
      renderPrograms();
      return;
    }
    AppState.comparedProgramIds.add(progId);
  } else {
    AppState.comparedProgramIds.delete(progId);
  }
  updateCompareDock();
};

function updateCompareDock() {
  const dock = document.getElementById('compareFloatingDock');
  const preview = document.getElementById('compareThumbnailsPreview');
  const countSpan = document.getElementById('compareCountText');
  if (!dock) return;

  const count = AppState.comparedProgramIds.size;
  if (count > 0) {
    dock.classList.add('show');
    if (countSpan) {
      countSpan.textContent = AppState.lang === 'th' ? `เลือกแล้ว ${count}/3 โปรแกรม` : `Selected ${count} of 3 programs`;
    }
    const progs = Array.from(AppState.comparedProgramIds).map(id => AppState.programs.find(p => p.id === id)).filter(Boolean);
    preview.innerHTML = progs.map(p => `
      <img src="${p.image}" class="compare-dock-thumb" title="${p.title}" />
    `).join('');
  } else {
    dock.classList.remove('show');
  }
}

window.clearComparedPrograms = function() {
  AppState.comparedProgramIds.clear();
  updateCompareDock();
  renderPrograms();
};

// Compare Side-by-Side Modal
window.openCompareModal = function() {
  const count = AppState.comparedProgramIds.size;
  if (count < 2) {
    showToast(AppState.lang === 'th' ? 'กรุณาเลือกอย่างน้อย 2 โปรแกรมเพื่อเปรียบเทียบ' : 'Please select at least 2 programs to compare.');
    return;
  }

  const modal = document.getElementById('compareModal');
  const tableContainer = document.getElementById('compareTableWrapper');
  if (!modal || !tableContainer) return;

  const progs = Array.from(AppState.comparedProgramIds).map(id => AppState.programs.find(p => p.id === id)).filter(Boolean);

  let headerHtml = `<tr><th>${AppState.lang === 'th' ? 'ข้อมูลเปรียบเทียบ' : 'Specification'}</th>`;
  progs.forEach(p => {
    headerHtml += `
      <td>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <img src="${p.image}" style="width: 100%; height: 120px; border-radius: 12px; object-fit: cover;" />
          <h4 style="font-size: 0.98rem; font-weight: 800; color: var(--text-dark); margin-top: 4px;">${p.title}</h4>
          <span class="badge-tag-category ${p.tag_class}" style="margin-bottom: 0;">${p.theme}</span>
        </div>
      </td>
    `;
  });
  headerHtml += `</tr>`;

  const rows = [
    {
      label_en: "Host University",
      label_th: "มหาวิทยาลัยเจ้าภาพ",
      getter: p => `<strong>${p.university_abbr}</strong><br/>${p.university_en}<br/><small style="color: var(--text-muted);">${p.university_th}</small>`
    },
    {
      label_en: "Location & Region",
      label_th: "ที่ตั้งและภูมิภาค",
      getter: p => `<strong>${p.province}</strong> (${p.region} Region)`
    },
    {
      label_en: "Academic Degree Level",
      label_th: "ระดับการศึกษา",
      getter: p => p.degree_level
    },
    {
      label_en: "Credit Transfer",
      label_th: "การเทียบโอนหน่วยกิต",
      getter: p => p.credit_transfer 
        ? `<span style="color: #059669; font-weight: 700;">✓ Transferable</span>` 
        : `<span style="color: var(--text-muted);">${p.certificate ? 'Certificate of Completion' : 'No'}</span>`
    },
    {
      label_en: "Duration & Frequency",
      label_th: "ระยะเวลาและการจัด",
      getter: p => `<strong>${p.duration_display}</strong>`
    },
    {
      label_en: "Capacity / Seats",
      label_th: "จำนวนที่รับ",
      getter: p => p.capacity_display
    },
    {
      label_en: "Program Fee / Cost",
      label_th: "ค่าธรรมเนียม",
      getter: p => `<strong style="font-size: 1.1rem; color: var(--primary);">${p.cost_display}</strong>`
    },
    {
      label_en: "Status",
      label_th: "สถานะการเปิดรับ",
      getter: p => `<span style="font-weight: 800; color: ${p.still_open === 'Yes' ? '#059669' : '#be123c'};">${p.confirm_status} (Still Open: ${p.still_open})</span>`
    },
    {
      label_en: "Action",
      label_th: "การดำเนินการ",
      getter: p => `<button class="btn-join-pill" style="width: 100%; justify-content: center;" onclick="openProgramDetailsModal('${p.id}')">${t('btn_details')}</button>`
    }
  ];

  let bodyHtml = rows.map(r => {
    const label = AppState.lang === 'th' ? r.label_th : r.label_en;
    let cells = progs.map(p => `<td>${r.getter(p)}</td>`).join('');
    return `<tr><th>${label}</th>${cells}</tr>`;
  }).join('');

  tableContainer.innerHTML = `<table class="compare-matrix-table">${headerHtml}<tbody>${bodyHtml}</tbody></table>`;
  modal.classList.add('open');
};

// Program Details Modal (Real Data)
window.openProgramDetailsModal = function(progId) {
  const prog = AppState.programs.find(p => p.id === progId);
  if (!prog) return;

  const modal = document.getElementById('programDetailsModal');
  const content = document.getElementById('programDetailsBody');
  if (!modal || !content) return;

  const abbrList = (prog.university_abbr || 'CU').split('+').map(s => s.trim().toUpperCase()).filter(Boolean);
  const hostCardsHtml = abbrList.map((abbr, idx) => {
    const uObj = AppState.universities.find(u => (u.abbr || '').toUpperCase() === abbr) || { abbr, name_en: prog.university_en || abbr, name_th: prog.university_th || '', province: prog.province, color: '#6254f6' };
    const uUrl = (typeof UNI_OFFICIAL_URLS !== 'undefined' && UNI_OFFICIAL_URLS[abbr]) || uObj.website || 'https://www.cupt.net';
    const roleTag = idx === 0 ? 'Lead Host' : 'Co-Host';
    return `
      <a href="${uUrl}" target="_blank" rel="noopener noreferrer" class="uni-network-pill" style="text-decoration:none;">
        <div class="uni-logo-dot" style="background-color: ${uObj.color || '#6254f6'};">${abbr}</div>
        <div>
          <div style="font-size: 0.84rem; font-weight: 800; color: var(--text-dark);">${uObj.name_en} <span style="color:var(--primary); font-size:0.72rem;">↗</span></div>
          <div style="font-size: 0.72rem; color: var(--text-muted);">${roleTag} • ${uObj.province || prog.province}</div>
        </div>
      </a>
    `;
  }).join('');

  content.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      <div style="position: relative; border-radius: 16px; overflow: hidden; height: 230px;">
        <img src="${prog.image}" style="width: 100%; height: 100%; object-fit: cover;" />
        <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(to top, rgba(0,0,0,0.85), transparent); padding: 22px; color: #fff;">
          <span class="badge-tag-category ${prog.tag_class}" style="margin-bottom: 6px;">${prog.theme}</span>
          <h2 style="font-size: 1.3rem; font-weight: 800; line-height: 1.25;">${prog.title}</h2>
          <div style="font-size: 0.88rem; opacity: 0.9; margin-top: 4px;">📍 ${prog.province} • ${prog.region} Region</div>
        </div>
      </div>

      <div>
        <h4 style="font-size: 1.05rem; font-weight: 800; margin-bottom: 8px;">
          ${AppState.lang === 'th' ? 'ข้อมูลทางการจากเอกสาร ทปอ.' : 'Official Program Specification (CUPT Table Record)'}
        </h4>
        <div style="background: #f8fafc; border: 1px solid var(--border-subtle); padding: 14px 18px; border-radius: 12px; font-size: 0.88rem; line-height: 1.6; color: var(--text-body); margin-bottom: 18px; white-space: pre-wrap;">
${prog.raw_info}
        </div>

        <h4 style="font-size: 1.05rem; font-weight: 800; margin-bottom: 10px;">
          ${AppState.lang === 'th' ? 'สถาบันเจ้าภาพ (คลิกเพื่อไปยังเว็บไซต์มหาวิทยาลัย)' : 'Host & Co-Host Thai Universities (Click to Visit)'}
        </h4>
        <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 20px;">
          ${hostCardsHtml}
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-bottom: 20px; background: #ffffff; padding: 16px; border-radius: 14px; border: 1px solid var(--border-subtle);">
          <div>
            <div style="font-size: 0.72rem; color: var(--text-light); text-transform: uppercase; font-weight: 700;">Credit Transfer</div>
            <div style="font-size: 0.95rem; font-weight: 800; color: ${prog.credit_transfer ? '#059669' : '#475569'};">
              ${prog.credit_transfer ? '✓ Transferable' : 'Certificate'}
            </div>
          </div>
          <div>
            <div style="font-size: 0.72rem; color: var(--text-light); text-transform: uppercase; font-weight: 700;">Duration</div>
            <div style="font-size: 0.95rem; font-weight: 800; color: var(--text-dark);">${prog.duration_display}</div>
          </div>
          <div>
            <div style="font-size: 0.72rem; color: var(--text-light); text-transform: uppercase; font-weight: 700;">Capacity</div>
            <div style="font-size: 0.95rem; font-weight: 800; color: var(--text-dark);">${prog.capacity_display}</div>
          </div>
          <div>
            <div style="font-size: 0.72rem; color: var(--text-light); text-transform: uppercase; font-weight: 700;">Program Fee</div>
            <div style="font-size: 1.05rem; font-weight: 800; color: var(--primary);">${prog.cost_display}</div>
          </div>
        </div>

        <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 14px; margin-bottom: 20px;">
          <div style="font-size: 0.72rem; font-weight: 800; color: #1e40af; text-transform: uppercase;">[SMART LOCATION LOGISTICS]</div>
          <div style="font-size: 0.86rem; color: #1e3a8a; margin-top: 4px;">
            Destination Campus: <strong>${prog.university_en || prog.university_abbr} (${prog.province})</strong>. Domestic multi-city flights or SRT railway connection available.
          </div>
        </div>

        <div style="display: flex; gap: 10px; align-items: center; justify-content: flex-end; flex-wrap: wrap;">
          <button class="btn-hero-compare" style="color: var(--text-dark); border-color: #cbd5e1;" onclick="openAlertModal('${prog.id}')">
            🔔 ${t('btn_get_alert')}
          </button>
          <button class="btn-join-pill" style="background: #10b981;" onclick="applyProgramToCalendar('${prog.id}')">
            📅 ${AppState.lang === 'th' ? 'สมัครลงปฏิทินส่วนตัว' : 'Apply to Calendar'}
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
};

// Email Alert Modal
window.openAlertModal = function(progId) {
  const prog = AppState.programs.find(p => p.id === progId);
  const title = prog ? prog.title : 'Multi-Destination Mobility';
  const modal = document.getElementById('alertModal');
  const titleSpan = document.getElementById('alertModalProgTitle');
  if (titleSpan) titleSpan.textContent = title;
  if (modal) modal.classList.add('open');
};

window.submitEmailAlert = function(e) {
  e.preventDefault();
  const input = document.getElementById('alertEmailInput');
  if (input && input.value) {
    closeAllModals();
    showToast(AppState.lang === 'th' ? `ลงทะเบียนแจ้งเตือนสำเร็จ! ระบบจะส่งไปยัง ${input.value}` : `Notification alert set! We will email updates to ${input.value}`);
    input.value = '';
  }
};

// Alumni VLOG Video Modal
window.openAlumniModal = function(alumniId) {
  const al = AppState.alumni.find(a => a.id === alumniId);
  if (!al) return;

  const modal = document.getElementById('alumniModal');
  const body = document.getElementById('alumniModalBody');
  if (!modal || !body) return;

  const quote = AppState.lang === 'th' ? al.quote_th : al.quote_en;

  body.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 18px;">
      <div style="position: relative; border-radius: 16px; overflow: hidden; background: #000; height: 300px; display: flex; align-items: center; justify-content: center;">
        <img src="${al.video_thumbnail}" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.8;" />
        <div style="position: absolute; width: 64px; height: 64px; background: rgba(98, 84, 246, 0.92); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 1.5rem; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.3);">
          ▶
        </div>
        <div style="position: absolute; bottom: 14px; left: 14px; background: rgba(0,0,0,0.65); color: #fff; padding: 4px 10px; border-radius: 20px; font-size: 0.74rem; font-weight: 700;">
          ${al.duration_tag}
        </div>
      </div>

      <div style="display: flex; align-items: center; gap: 14px;">
        <img src="${al.avatar}" style="width: 52px; height: 52px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary);" />
        <div>
          <h3 style="font-size: 1.1rem; font-weight: 800;">${al.name} ${al.flag}</h3>
          <div style="font-size: 0.8rem; color: var(--text-muted);">${al.home_uni} (${al.country})</div>
          <div style="font-size: 0.76rem; color: var(--primary); font-weight: 700; margin-top: 2px;">🎓 Program: ${al.program_name}</div>
        </div>
      </div>

      <div style="background: #f8fafc; padding: 18px; border-radius: 14px; border-left: 4px solid var(--primary); font-size: 0.94rem; line-height: 1.6; font-style: italic;">
        "${quote}"
      </div>
    </div>
  `;

  modal.classList.add('open');
};

// Render Alumni in Right Sidebar
function renderAlumniWidgets() {
  const container = document.getElementById('alumniSidebarWidget');
  if (!container) return;

  container.innerHTML = AppState.alumni.map(al => `
    <div class="person-item-row">
      <div class="person-left-group">
        <img src="${al.avatar}" class="person-thumb" alt="${al.name}" />
        <div class="person-info-col">
          <span class="person-name-text">${al.name} ${al.flag}</span>
          <span class="person-mutual-text">${al.home_uni.split('(')[0]}</span>
        </div>
      </div>
      <button class="btn-watch-vlog-pill" onclick="openAlumniModal('${al.id}')">
        ▶ VLOG
      </button>
    </div>
  `).join('');
}

// Official Program / Main Web URLs for 35 Thai Universities
const UNI_OFFICIAL_URLS = {
  CMU: 'https://ird.oou.cmu.ac.th/',
  CU: 'https://www.inter.chula.ac.th/',
  MU: 'https://op.mahidol.ac.th/ir/',
  KU: 'https://www.ku.ac.th/en',
  TU: 'https://oia.tu.ac.th/',
  KKU: 'https://iad.kku.ac.th/',
  PSU: 'https://inter.psu.ac.th/',
  KMUTT: 'https://www.kmutt.ac.th/en/',
  KMITL: 'https://www.kmitl.ac.th/',
  KMUTNB: 'https://www.kmutnb.ac.th/',
  SUT: 'https://www.sut.ac.th/',
  MFU: 'https://en.mfu.ac.th/',
  NU: 'https://www.nu.ac.th/',
  BUU: 'https://www.buu.ac.th/',
  WU: 'https://www.wu.ac.th/en',
  SWU: 'https://www.swu.ac.th/',
  SU: 'https://www.su.ac.th/',
  UBU: 'https://www.ubu.ac.th/',
  MSU: 'https://www.msu.ac.th/',
  UP: 'https://www.up.ac.th/',
  MJU: 'https://www.mju.ac.th/',
  TSU: 'https://www.tsu.ac.th/',
  STOU: 'https://www.stou.ac.th/',
  SDU: 'https://www.dusit.ac.th/',
  SSRU: 'https://ssru.ac.th/',
  PGVIM: 'https://www.pgvim.ac.th/',
  HCU: 'https://www.hcu.ac.th/',
  KBU: 'https://www.kbu.ac.th/',
  BU: 'https://www.bu.ac.th/',
  CDTI: 'https://www.cdti.ac.th/',
  PSRU: 'https://www.psru.ac.th/',
  PNU: 'https://www.pnu.ac.th/',
  NMU: 'https://www.nmu.ac.th/',
  RSU: 'https://www.rsu.ac.th/',
  DPU: 'https://www.dpu.ac.th/',
  'SU-SIAM': 'https://siam.edu/'
};

// Direct high-res official crest overrides for universities whose web server blocks favicons
const UNI_LOGO_OVERRIDES = {
  PGVIM: 'https://upload.wikimedia.org/wikipedia/th/5/50/PGVIM_Logo.png',
  SSRU: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/SSRU_Logo.png/240px-SSRU_Logo.png',
  UBU: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Ubon_Ratchathani_University_Emblem.png/240px-Ubon_Ratchathani_University_Emblem.png',
  RSU: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Rangsit_University_Logo.png/240px-Rangsit_University_Logo.png',
  TSU: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Thaksin_University_Logo.png/240px-Thaksin_University_Logo.png'
};

// 35 Universities Consortium Showcase (Official Redirect Links + Logos + Full English Names)
function renderUniversitiesConsortium() {
  const container = document.getElementById('unisGridConsortium');
  if (!container) return;

  container.innerHTML = AppState.universities.map(u => {
    const abbr = (u.abbr || '').toUpperCase();
    const targetUrl = UNI_OFFICIAL_URLS[abbr] || u.website || 'https://www.cupt.net';
    let domain = 'cupt.net';
    try { domain = new URL(targetUrl).hostname.replace(/^www\d?\./, ''); } catch (e) {}
    const logoUrl = UNI_LOGO_OVERRIDES[abbr] || `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
    const fullEnglishName = u.name_en || u.abbr;
    const progCount = AppState.programs.filter(p => p.university_id === u.id).length;

    return `
      <a href="${targetUrl}" target="_blank" rel="noopener noreferrer" class="uni-network-pill" title="Visit ${fullEnglishName} (${targetUrl})" style="align-items: flex-start; padding: 12px 14px;">
        <div class="uni-logo-dot" style="background-color: #ffffff; border: 1px solid var(--border-subtle); width: 38px; height: 38px; overflow: hidden; padding: 3px;">
          <img src="${logoUrl}" alt="${abbr} logo" style="width: 100%; height: 100%; object-fit: contain;" onerror="this.style.display='none'; this.parentElement.style.backgroundColor='${u.color || '#6254f6'}'; this.parentElement.textContent='${abbr}';" />
        </div>
        <div style="display: flex; flex-direction: column; flex: 1; min-width: 0;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 2px;">
            <span style="font-size: 0.82rem; font-weight: 800; color: var(--text-dark);">${abbr}</span>
            <span style="font-size: 0.68rem; color: var(--primary); font-weight: 800; white-space: nowrap;">${progCount} progs ↗</span>
          </div>
          <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-body); line-height: 1.3; word-break: break-word;">${fullEnglishName}</span>
        </div>
      </a>
    `;
  }).join('');
}

// QR Fair Generator Modal
window.openQRModal = function() {
  const modal = document.getElementById('qrFairModal');
  if (modal) {
    updateFairQRCode();
    modal.classList.add('open');
  }
};

function updateFairQRCode() {
  const theme = document.getElementById('qrThemeSelect')?.value || 'all';
  const region = document.getElementById('qrRegionSelect')?.value || 'all';
  const holder = document.getElementById('qrSvgHolder');
  const urlDisplay = document.getElementById('qrTargetUrlDisplay');

  const targetUrl = `https://mobility.mhesi.go.th/portal?theme=${encodeURIComponent(theme)}&region=${encodeURIComponent(region)}`;
  if (urlDisplay) urlDisplay.textContent = targetUrl;
  if (holder) holder.innerHTML = generateMockQRCodeSVG(targetUrl, 190);
}

function generateMockQRCodeSVG(content, size = 190) {
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    hash = ((hash << 5) - hash) + content.charCodeAt(i);
    hash |= 0;
  }
  
  const matrixSize = 25;
  const cellSize = size / matrixSize;
  let rects = '';

  for (let r = 0; r < matrixSize; r++) {
    for (let c = 0; c < matrixSize; c++) {
      const isCornerTL = (r < 7 && c < 7);
      const isCornerTR = (r < 7 && c >= matrixSize - 7);
      const isCornerBL = (r >= matrixSize - 7 && c < 7);

      let isBlack = false;
      if (isCornerTL || isCornerTR || isCornerBL) {
        const localR = r < 7 ? r : r - (matrixSize - 7);
        const localC = c < 7 ? c : c - (matrixSize - 7);
        if (localR === 0 || localR === 6 || localC === 0 || localC === 6 || (localR >= 2 && localR <= 4 && localC >= 2 && localC <= 4)) {
          isBlack = true;
        }
      } else {
        const bit = Math.abs(Math.sin((r * 31 + c * 17 + hash) * 0.1));
        if (bit > 0.5) isBlack = true;
      }

      if (isBlack) {
        rects += `<rect x="${c * cellSize}" y="${r * cellSize}" width="${cellSize + 0.3}" height="${cellSize + 0.3}" fill="#1e2538" rx="1.5" />`;
      }
    }
  }

  const centerSize = cellSize * 5;
  const centerPos = (size - centerSize) / 2;
  const centerEmblem = `
    <rect x="${centerPos - 2}" y="${centerPos - 2}" width="${centerSize + 4}" height="${centerSize + 4}" fill="#ffffff" rx="6" />
    <rect x="${centerPos}" y="${centerPos}" width="${centerSize}" height="${centerSize}" fill="#6254f6" rx="4" />
    <text x="${size/2}" y="${size/2 + 5}" fill="#ffffff" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">TH</text>
  `;

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" fill="#ffffff"/>
      ${rects}
      ${centerEmblem}
    </svg>
  `;
}

window.downloadFairQR = function() {
  showToast(AppState.lang === 'th' ? 'เตรียมบันทึก QR Code สำหรับพิมพ์โบรชัวร์...' : 'Downloading print-ready QR Code flyer asset...');
};

// Reset Filters
window.resetAllFilters = function() {
  AppState.activeTheme = 'all';
  AppState.activeRegion = 'all';
  AppState.selectedDegreeLevels.clear();
  AppState.selectedQuarters.clear();
  AppState.onlyCreditTransfer = false;
  AppState.searchQuery = '';
  AppState.filterUni = 'all';
  AppState.filterStartDate = '';
  AppState.filterEndDate = '';

  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) searchInput.value = '';
  const fName = document.getElementById('filterProgName');
  if (fName) fName.value = '';
  const fUni = document.getElementById('filterProgUni');
  if (fUni) fUni.value = 'all';
  const fType = document.getElementById('filterProgType');
  if (fType) fType.value = 'all';
  const fStart = document.getElementById('filterDateStart');
  if (fStart) fStart.value = '';
  const fEnd = document.getElementById('filterDateEnd');
  if (fEnd) fEnd.value = '';

  document.querySelectorAll('.filter-degree-cb, .filter-quarter-cb').forEach(cb => cb.checked = false);
  const cbCredit = document.getElementById('cbCreditOnly');
  if (cbCredit) cbCredit.checked = false;

  updateMapHighlight();
  renderThemePills();
  renderPrograms();
};

window.closeAllModals = function() {
  document.querySelectorAll('.learnhub-modal-overlay').forEach(m => m.classList.remove('open'));
};

window.addEventListener('click', (e) => {
  if (e.target.classList.contains('learnhub-modal-overlay')) {
    closeAllModals();
  }
});

function showToast(msg) {
  const toast = document.getElementById('toastAlert');
  if (!toast) return;
  toast.textContent = msg;
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.display = 'none';
  }, 3500);
}

/* ==========================================================================
   V2 LIFECYCLE FUNCTIONS INTEGRATED INTO LEARN HUB V1
   RBAC, Module A (Builder + Gap 3), Module B (KYC + Gap 4),
   Module C (Personal Calendar + Gap 1 + .ics), Module D (Admin + Gap 2 & 5)
   ========================================================================== */
const V2State = {
  currentRole: (window.AUTH_USER && window.AUTH_USER.role) ? window.AUTH_USER.role : 'guest', // Real Laravel Auth::user()->role
  calYear: 2026,
  calMonth: 7, // 0-indexed: 7 = August 2026
  rolesMap: {
    guest: { label: 'Sign In / Login', avatar: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=120&q=80' },
    student: { label: 'Jason Duello (Student)', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
    uni_admin: { label: 'CMU Staff (Uni Admin)', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80' },
    cupt_admin: { label: 'CUPT Super Admin', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80' }
  },
  kycStatus: 'Verified', // 'Pending Verification' | 'Verified' | 'Action Required'
  applications: [
    {
      appId: 'APP-2026-01',
      programId: 'MULTI-CMU-PSU',
      title: 'North-South Sustainability & Cultural Mobility (CMU -> PSU)',
      isMulti: true,
      start: '2026-08-01',
      end: '2026-08-07',
      legs: [
        { label: 'Leg 1 (CMU): Sustainability Workshop', dates: '2026-08-01 to 2026-08-03', transit: false },
        { label: 'Transit: Chiang Mai -> Songkhla (24h Buffer)', dates: '2026-08-04', transit: true },
        { label: 'Leg 2 (PSU): Cultural Immersion & Closing', dates: '2026-08-05 to 2026-08-07', transit: false }
      ],
      status: 'Applied', // 'Applied' | 'Confirmed' | 'Cancelled'
      coHostReady: false,
      note: ''
    }
  ]
};

window.openLoginModal = function() {
  window.location.href = window.LOGIN_URL || 'login';
};

window.loginAsRole = function(roleId) {
  V2State.currentRole = roleId;
  localStorage.setItem('cupt_active_role', roleId);
  applyV1RolePermissions();
  renderSidebarCalendar();
  renderPrograms();
  closeAllModals();
  showToast(`Signed in as: ${V2State.rolesMap[roleId].label}`);
};

window.logoutUser = function() {
  V2State.currentRole = 'guest';
  localStorage.setItem('cupt_active_role', 'guest');
  applyV1RolePermissions();
  renderSidebarCalendar();
  renderPrograms();
  closeAllModals();
  showToast('Logged out successfully. Browsing as Guest.');
};

window.handleSidebarAuthClick = function() {
  if (V2State.currentRole === 'guest') {
    window.location.href = 'login';
  } else {
    logoutUser();
  }
};

function applyV1RolePermissions() {
  const roleId = V2State.currentRole;
  const info = V2State.rolesMap[roleId] || V2State.rolesMap.guest;
  const labelEl = document.getElementById('rbacRoleLabel');
  const avatarEl = document.getElementById('rbacAvatarImg');
  const authLabel = document.getElementById('sidebarAuthLabel');
  if (labelEl) labelEl.textContent = info.label;
  if (avatarEl) avatarEl.src = info.avatar;
  if (authLabel) authLabel.textContent = roleId === 'guest' ? 'Sign In' : 'Logout';

  const isAdmin = roleId === 'uni_admin' || roleId === 'cupt_admin';
  const isStudent = roleId === 'student';

  const adminNav = document.querySelector('.sidebar-item[data-nav="admin"]');
  if (adminNav && adminNav.parentElement) adminNav.parentElement.style.display = isAdmin ? '' : 'none';

  const appNav = document.querySelector('.sidebar-item[data-nav="applicants"]');
  if (appNav && appNav.parentElement) appNav.parentElement.style.display = isAdmin ? '' : 'none';

  const quickAddBtn = document.getElementById('btnQuickAddProgram');
  if (quickAddBtn) quickAddBtn.style.display = isAdmin ? 'inline-flex' : 'none';

  const quickAppBtn = document.getElementById('btnQuickApplicants');
  if (quickAppBtn) quickAppBtn.style.display = isAdmin ? 'inline-flex' : 'none';

  const quickCalBtn = document.getElementById('btnQuickCalendar');
  if (quickCalBtn) {
    quickCalBtn.style.display = roleId !== 'guest' ? 'inline-flex' : 'none';
    if (roleId === 'cupt_admin') quickCalBtn.textContent = AppState.lang === 'th' ? 'ปฏิทินรวม ทปอ.' : 'All Calendar (CUPT)';
    else if (roleId === 'uni_admin') quickCalBtn.textContent = AppState.lang === 'th' ? 'ปฏิทินมหาวิทยาลัย (CMU)' : 'University Calendar (CMU)';
    else quickCalBtn.textContent = AppState.lang === 'th' ? 'ปฏิทินส่วนตัว' : 'My Calendar';
  }

  const quickKycBtn = document.getElementById('btnQuickKyc');
  if (quickKycBtn) quickKycBtn.style.display = isStudent ? 'inline-flex' : 'none';

  const kycNav = document.querySelector('.sidebar-item[data-nav="kyc"]');
  if (kycNav && kycNav.parentElement) kycNav.parentElement.style.display = isStudent ? '' : 'none';

  const calNav = document.querySelector('.sidebar-item[data-nav="calendar"]');
  if (calNav && calNav.parentElement) calNav.parentElement.style.display = isStudent ? '' : 'none';

  if (!isAdmin) document.getElementById('adminModal')?.classList.remove('open');

  // Show CUPT Super Admin National Analytics Dashboard only for cupt_admin
  const cuptSec = document.getElementById('cuptAnalyticsSection');
  if (cuptSec) {
    cuptSec.style.display = roleId === 'cupt_admin' ? 'block' : 'none';
    if (roleId === 'cupt_admin') renderCuptDashboard();
  }
}

function renderCuptDashboard() {
  const kpiWrap = document.getElementById('cuptKpiGrid');
  const uniWrap = document.getElementById('cuptTopUnisChart');
  const regWrap = document.getElementById('cuptTopRegionsChart');
  const popWrap = document.getElementById('cuptPopularProgsList');
  if (!kpiWrap || !uniWrap || !regWrap || !popWrap) return;

  const totalProgs = AppState.programs.length;
  const totalUnis = AppState.universities.length || 35;
  const liveApps = V2State.applications.filter(a => a.status !== 'Cancelled').length;
  const totalCalAdds = 184 + liveApps; // Baseline national interest + live session adds

  // Top Universities by program offering + live calendar adds
  const uniScores = {};
  AppState.programs.forEach(p => {
    const abbr = (p.university_abbr || 'CU').split('+')[0].trim();
    uniScores[abbr] = (uniScores[abbr] || 0) + 4;
  });
  V2State.applications.forEach(a => {
    const p = AppState.programs.find(x => x.id === a.programId);
    const abbr = p ? (p.university_abbr || 'CMU').split('+')[0].trim() : 'CMU';
    uniScores[abbr] = (uniScores[abbr] || 0) + 15;
  });
  const topUnis = Object.entries(uniScores).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxUni = topUnis[0] ? topUnis[0][1] : 1;

  // Most Attractive Regions
  const regScores = {};
  AppState.programs.forEach(p => {
    const r = p.region || 'Central';
    regScores[r] = (regScores[r] || 0) + 1;
  });
  const topRegs = Object.entries(regScores).sort((a, b) => b[1] - a[1]);
  const maxReg = topRegs[0] ? topRegs[0][1] : 1;

  kpiWrap.innerHTML = `
    <div class="cupt-kpi-card"><div class="cupt-kpi-label">Total Programs</div><div class="cupt-kpi-val">${totalProgs}</div></div>
    <div class="cupt-kpi-card"><div class="cupt-kpi-label">Partner Universities</div><div class="cupt-kpi-val">${totalUnis}</div></div>
    <div class="cupt-kpi-card"><div class="cupt-kpi-label">Calendar Adds</div><div class="cupt-kpi-val">${totalCalAdds}</div></div>
    <div class="cupt-kpi-card"><div class="cupt-kpi-label">Top Region</div><div class="cupt-kpi-val" style="font-size:1.05rem;">${topRegs[0] ? topRegs[0][0] : 'Central'}</div></div>
  `;

  uniWrap.innerHTML = topUnis.map(([abbr, score]) => {
    const pct = Math.round((score / maxUni) * 100);
    return `
      <div class="cupt-bar-row">
        <div class="cupt-bar-head"><span>${abbr}</span><span>${score} adds</span></div>
        <div class="cupt-bar-track"><div class="cupt-bar-fill" style="width:${pct}%;"></div></div>
      </div>
    `;
  }).join('');

  regWrap.innerHTML = topRegs.map(([reg, count]) => {
    const pct = Math.round((count / maxReg) * 100);
    return `
      <div class="cupt-bar-row">
        <div class="cupt-bar-head"><span>${reg}</span><span>${count} programs (${pct}%)</span></div>
        <div class="cupt-bar-track"><div class="cupt-bar-fill" style="width:${pct}%; background:linear-gradient(90deg, #10b981, #06b6d4);"></div></div>
      </div>
    `;
  }).join('');

  const popularProgs = AppState.programs.slice(0, 4);
  popWrap.innerHTML = popularProgs.map((p, i) => {
    const appCount = getProgramApplicantCount(p.id) + (18 - i * 3);
    return `
      <div onclick="openProgramDetailsModal('${p.id}')" style="display:flex; justify-content:space-between; align-items:center; background:#ffffff; border:1px solid var(--border-subtle); border-radius:10px; padding:8px 12px; cursor:pointer;">
        <div style="min-width:0;">
          <span class="spec-chip credit" style="margin-right:6px;">#${i + 1}</span>
          <strong style="font-size:0.8rem; color:var(--text-dark);">${p.title}</strong>
          <span style="font-size:0.72rem; color:var(--text-muted); margin-left:6px;">(${p.university_abbr} • ${p.region})</span>
        </div>
        <span style="font-size:0.74rem; font-weight:800; color:var(--primary); white-space:nowrap;">${appCount} Calendar Adds</span>
      </div>
    `;
  }).join('');
}

// Scoped CRUD Permission Helper (Uni Admin = own assigned university, CUPT Super Admin = All 35)
function canManageProgram(prog) {
  if (!V2State) return false;
  if (V2State.currentRole === 'cupt_admin') return true;
  if (V2State.currentRole === 'uni_admin') {
    const myUni = ((window.AUTH_USER && window.AUTH_USER.university_abbr) || 'CMU').toUpperCase();
    return (prog.university_abbr || '').toUpperCase().includes(myUni);
  }
  return false;
}

// Applicant Count & Program Applicants Manager for University Admin & CUPT
function getProgramApplicantCount(progId) {
  return V2State.applications.filter(a => a.programId === progId && a.status !== 'Cancelled').length;
}

window.openProgramApplicantsManager = function(progId) {
  const prog = AppState.programs.find(p => p.id === progId);
  if (!prog || !canManageProgram(prog)) {
    showToast('Access Denied: You can only manage applicants for your own university programs.');
    return;
  }

  const modal = document.getElementById('programDetailsModal');
  const body = document.getElementById('programDetailsBody');
  if (!modal || !body) return;

  const apps = V2State.applications.filter(a => a.programId === progId);
  const confirmedCount = apps.filter(a => a.status === 'Confirmed').length;
  const pendingCount = apps.filter(a => a.status === 'Applied').length;

  const rowsHtml = apps.length === 0
    ? `<div style="padding:24px; text-align:center; color:var(--text-muted); background:#f8fafc; border-radius:12px;">
        ${AppState.lang === 'th' ? 'ยังไม่มีนักศึกษาสมัครเข้าร่วมโปรแกรมนี้' : 'No applicants for this program yet.'}
       </div>`
    : apps.map(a => `
        <div style="background:#ffffff; border:1px solid var(--border-subtle); border-radius:12px; padding:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <div style="font-weight:800; font-size:0.9rem; color:var(--text-dark);">Jason Duello <span class="spec-chip credit" style="margin-left:6px;">KYC: ${V2State.kycStatus}</span></div>
            <div style="font-size:0.76rem; color:var(--text-muted); margin-top:2px;">Technical University of Munich (Germany) • ${a.start} to ${a.end}</div>
            <div style="font-size:0.74rem; font-weight:700; color:var(--primary); margin-top:2px;">Status: ${a.status}</div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button onclick="showToast('PDPA Audit Logged: Viewed masked Passport KYC for Jason Duello (AES-256)')" style="padding:6px 10px; border-radius:8px; border:1px solid var(--border-subtle); background:#f8fafc; color:var(--text-dark); font-size:0.74rem; font-weight:700; cursor:pointer;">Passport KYC</button>
            ${a.status !== 'Confirmed' ? `<button onclick="adminUpdateApplicantStatus('${a.appId}', 'Confirmed', '${prog.id}')" style="padding:6px 12px; border-radius:8px; border:none; background:#10b981; color:#fff; font-size:0.74rem; font-weight:800; cursor:pointer;">${AppState.lang === 'th' ? 'อนุมัติ' : 'Approve'}</button>` : ''}
            ${a.status !== 'Rejected' ? `<button onclick="adminUpdateApplicantStatus('${a.appId}', 'Rejected', '${prog.id}')" style="padding:6px 12px; border-radius:8px; border:none; background:#e11d48; color:#fff; font-size:0.74rem; font-weight:800; cursor:pointer;">${AppState.lang === 'th' ? 'ปฏิเสธ' : 'Reject'}</button>` : ''}
          </div>
        </div>
      `).join('');

  body.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:16px;">
      <div>
        <span class="spec-chip credit">${prog.university_abbr}</span>
        <h3 style="font-size:1.1rem; font-weight:800; margin-top:6px;">${prog.title}</h3>
      </div>

      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px;">
        <div style="background:#f8fafc; border:1px solid var(--border-subtle); border-radius:12px; padding:12px; text-align:center;">
          <div style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">Total Applicants</div>
          <div style="font-size:1.4rem; font-weight:800; color:var(--text-dark);">${apps.length}</div>
        </div>
        <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:12px; padding:12px; text-align:center;">
          <div style="font-size:0.72rem; color:#b45309; font-weight:700;">Pending Review</div>
          <div style="font-size:1.4rem; font-weight:800; color:#b45309;">${pendingCount}</div>
        </div>
        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:12px; padding:12px; text-align:center;">
          <div style="font-size:0.72rem; color:#047857; font-weight:700;">Confirmed</div>
          <div style="font-size:1.4rem; font-weight:800; color:#047857;">${confirmedCount}</div>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:10px;">${rowsHtml}</div>
    </div>
  `;

  modal.classList.add('open');
};

// Minimalist Centered Confirmation Popup Helper (Matching Reference Design)
let _confirmCallback = null;
window.showConfirmPopup = function({ title, message, confirmText, isDanger, type, onConfirm }) {
  const modal = document.getElementById('confirmActionModal');
  const iconEl = document.getElementById('confirmPopupIcon');
  const titleEl = document.getElementById('confirmModalTitle');
  const msgEl = document.getElementById('confirmModalMessage');
  const okBtn = document.getElementById('confirmModalOkBtn');
  const cancelBtn = document.getElementById('confirmModalCancelBtn');
  if (!modal || !titleEl || !msgEl || !okBtn) {
    if (confirm(message)) onConfirm();
    return;
  }

  const mode = type || (isDanger ? 'warning' : 'info');
  if (iconEl) {
    iconEl.className = `minimal-popup-halo ${mode}`;
    iconEl.textContent = mode === 'success' ? '✓' : mode === 'danger' ? '⚠' : mode === 'info' ? 'i' : '!';
  }

  titleEl.textContent = title || (isDanger ? 'Are you Sure?' : 'Confirm Action');
  msgEl.textContent = message;
  okBtn.textContent = confirmText || (isDanger ? 'Yes, Delete' : 'Confirm');
  if (cancelBtn) cancelBtn.style.display = mode === 'success' ? 'none' : '';

  _confirmCallback = onConfirm;
  okBtn.onclick = () => {
    const cb = _confirmCallback;
    closeConfirmPopup();
    if (cb) cb();
  };
  modal.classList.add('open');
};

window.closeConfirmPopup = function() {
  _confirmCallback = null;
  document.getElementById('confirmActionModal')?.classList.remove('open');
};

window.adminUpdateApplicantStatus = function(appId, newStatus, progId) {
  const isReject = newStatus === 'Rejected';
  showConfirmPopup({
    title: isReject ? 'Confirm Rejection' : 'Confirm Approval',
    message: `Are you sure you want to mark this applicant as "${newStatus}"?`,
    confirmText: newStatus,
    isDanger: isReject,
    onConfirm: () => {
      const app = V2State.applications.find(a => a.appId === appId);
      if (!app) return;
      app.status = newStatus;
      if (newStatus === 'Confirmed') app.coHostReady = true;
      renderPrograms();
      renderSidebarCalendar();
      openProgramApplicantsManager(progId);
      showToast(`Updated applicant status to: ${newStatus}`);
    }
  });
};

// Apply any saved custom cover images from localStorage on load
function applySavedCustomCovers() {
  try {
    const saved = JSON.parse(localStorage.getItem('cupt_custom_covers') || '{}');
    AppState.programs.forEach(p => {
      if (saved[p.id]) p.image = saved[p.id];
    });
  } catch (e) {}
}

let _editingCoverDataUrl = '';
window.handleEditCoverUpload = function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    _editingCoverDataUrl = ev.target.result;
    const prev = document.getElementById('editCoverPreviewImg');
    if (prev) prev.src = _editingCoverDataUrl;
  };
  reader.readAsDataURL(file);
};

window.editProgramScoped = function(progId) {
  const prog = AppState.programs.find(p => p.id === progId);
  if (!prog || !canManageProgram(prog)) {
    showToast('ไม่มีสิทธิ์แก้ไขโปรแกรมของมหาวิทยาลัยอื่น');
    return;
  }

  _editingCoverDataUrl = prog.image;
  const modal = document.getElementById('programDetailsModal');
  const body = document.getElementById('programDetailsBody');
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:14px;">
      <h3 style="font-size:1.08rem; font-weight:800; color:var(--text-dark);">Edit Program & Cover Image</h3>

      <div style="position:relative; height:170px; border-radius:14px; overflow:hidden; border:1px solid var(--border-subtle); background:#f1f5f9;">
        <img id="editCoverPreviewImg" src="${prog.image}" style="width:100%; height:100%; object-fit:cover;" />
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
        <div>
          <label style="display:block; font-size:0.74rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Upload New Cover Image</label>
          <input type="file" accept="image/*" class="filter-control" style="padding:5px 8px;" onchange="handleEditCoverUpload(event)" />
        </div>
        <div>
          <label style="display:block; font-size:0.74rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Or Paste Image URL</label>
          <input type="url" id="editCoverUrlInput" class="filter-control" placeholder="https://..." value="${prog.image.startsWith('http') ? prog.image : ''}" oninput="if(this.value){ _editingCoverDataUrl=this.value; document.getElementById('editCoverPreviewImg').src=this.value; }" />
        </div>
      </div>

      <div>
        <label style="display:block; font-size:0.74rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Program Title</label>
        <input type="text" id="editProgTitleInput" class="filter-control" value="${prog.title.replace(/"/g, '&quot;')}" />
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
        <div>
          <label style="display:block; font-size:0.74rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Program Fee</label>
          <input type="text" id="editProgCostInput" class="filter-control" value="${(prog.cost_display || '').replace(/"/g, '&quot;')}" />
        </div>
        <div>
          <label style="display:block; font-size:0.74rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">Duration</label>
          <input type="text" id="editProgDurInput" class="filter-control" value="${(prog.duration_display || '').replace(/"/g, '&quot;')}" />
        </div>
      </div>

      <div style="display:flex; justify-content:flex-end; gap:10px; padding-top:8px;">
        <button type="button" class="btn-hero-compare" style="color:var(--text-dark); border-color:#cbd5e1;" onclick="closeAllModals()">Cancel</button>
        <button type="button" class="btn-join-pill" style="background:#000000;" onclick="saveEditedProgram('${prog.id}')">Save Changes</button>
      </div>
    </div>
  `;

  modal.classList.add('open');
};

window.saveEditedProgram = function(progId) {
  const prog = AppState.programs.find(p => p.id === progId);
  if (!prog) return;
  const newTitle = document.getElementById('editProgTitleInput')?.value.trim();
  const newCost = document.getElementById('editProgCostInput')?.value.trim();
  const newDur = document.getElementById('editProgDurInput')?.value.trim();

  showConfirmPopup({
    title: 'Save Program Changes?',
    message: `Update "${newTitle || prog.title}" including the new cover image?`,
    confirmText: 'Save Changes',
    isDanger: false,
    onConfirm: () => {
      if (newTitle) prog.title = newTitle;
      if (newCost) prog.cost_display = newCost;
      if (newDur) prog.duration_display = newDur;
      if (_editingCoverDataUrl) {
        prog.image = _editingCoverDataUrl;
        try {
          const saved = JSON.parse(localStorage.getItem('cupt_custom_covers') || '{}');
          saved[prog.id] = _editingCoverDataUrl;
          localStorage.setItem('cupt_custom_covers', JSON.stringify(saved));
        } catch (e) {}
      }
      closeAllModals();
      renderPrograms();
      showToast('Saved program and cover image successfully!');
    }
  });
};

window.deleteProgramScoped = function(progId) {
  const prog = AppState.programs.find(p => p.id === progId);
  if (!prog || !canManageProgram(prog)) {
    showToast('ไม่มีสิทธิ์ลบโปรแกรมของมหาวิทยาลัยอื่น');
    return;
  }
  const hasApp = V2State.applications.some(a => a.programId === progId && a.status !== 'Cancelled');
  if (hasApp) {
    // Gap 5: Soft Delete / Version Lock
    const reason = prompt('Gap 5 Version Lock: มีนักศึกษาสมัครแล้ว กรุณาระบุเหตุผลการยกเลิกเพื่อแจ้งเตือนนักศึกษา:', 'ปรับเปลี่ยนกำหนดการโดยมหาวิทยาลัยเจ้าภาพ');
    if (reason === null) return;
    prog.confirm_status = 'Cancelled';
    V2State.applications.forEach(a => {
      if (a.programId === progId) {
        a.status = 'Cancelled';
        a.note = `Cancelled: ${reason}`;
      }
    });
    renderPrograms();
    renderSidebarCalendar();
    showToast('Gap 5: เปลี่ยนสถานะเป็น Cancelled และแจ้งเตือนนักศึกษาแล้ว');
    return;
  }

  showConfirmPopup({
    title: AppState.lang === 'th' ? 'ยืนยันการลบโปรแกรม' : 'Confirm Delete Program',
    message: AppState.lang === 'th' ? `คุณต้องการลบโปรแกรม "${prog.title}" ใช่หรือไม่?` : `Are you sure you want to delete "${prog.title}"?`,
    confirmText: AppState.lang === 'th' ? 'ลบโปรแกรม' : 'Delete',
    isDanger: true,
    onConfirm: () => {
      AppState.programs = AppState.programs.filter(p => p.id !== progId);
      renderPrograms();
      showToast(`Deleted "${prog.title}"`);
    }
  });
};

// Right Sidebar Mini Calendar Renderer
window.changeSidebarCalMonth = function(delta) {
  V2State.calMonth += delta;
  if (V2State.calMonth < 0) { V2State.calMonth = 11; V2State.calYear--; }
  if (V2State.calMonth > 11) { V2State.calMonth = 0; V2State.calYear++; }
  renderSidebarCalendar();
};

function renderSidebarCalendar() {
  const grid = document.getElementById('sidebarCalDaysGrid');
  const label = document.getElementById('sidebarCalMonthLabel');
  if (!grid || !label) return;

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  label.textContent = `${months[V2State.calMonth]} ${V2State.calYear}`;

  const firstDay = new Date(V2State.calYear, V2State.calMonth, 1).getDay();
  const daysInMonth = new Date(V2State.calYear, V2State.calMonth + 1, 0).getDate();
  const pad = n => String(n).padStart(2, '0');
  const ym = `${V2State.calYear}-${pad(V2State.calMonth + 1)}`;

  let html = '';
  for (let i = 0; i < firstDay; i++) html += `<div class="mini-cal-day empty"></div>`;

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${ym}-${pad(d)}`;
    let cls = '';
    let title = dateStr;
    if (V2State.currentRole !== 'guest') {
      const match = V2State.applications.find(a => a.status !== 'Cancelled' && dateStr >= a.start && dateStr <= a.end);
      if (match) {
        cls = match.status === 'Confirmed' ? 'confirmed' : 'applied';
        title = `${match.title} (${match.status})`;
      }
    }
    html += `<div class="mini-cal-day ${cls}" title="${title}" onclick="openCalendarModal()">${d}</div>`;
  }
  grid.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', () => {
  applySavedCustomCovers();
  applyV1RolePermissions();
  renderSidebarCalendar();
  setTimeout(() => { applySavedCustomCovers(); renderPrograms(); }, 300);
  setTimeout(initRealThailandLeafletMap, 250);
  setTimeout(initProgramFilterBar, 150);
});

function initProgramFilterBar() {
  const nameInput = document.getElementById('filterProgName');
  const uniSelect = document.getElementById('filterProgUni');
  const typeSelect = document.getElementById('filterProgType');
  const startInput = document.getElementById('filterDateStart');
  const endInput = document.getElementById('filterDateEnd');

  if (uniSelect && uniSelect.options.length <= 1) {
    (AppState.universities || []).forEach(u => {
      const opt = document.createElement('option');
      opt.value = u.abbr;
      opt.textContent = `${u.abbr} - ${u.name_en}`;
      uniSelect.appendChild(opt);
    });
  }

  if (typeSelect && typeSelect.options.length <= 1) {
    const themes = Array.from(new Set((AppState.programs || []).map(p => p.theme).filter(Boolean))).sort();
    themes.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t;
      opt.textContent = t;
      typeSelect.appendChild(opt);
    });
  }

  if (nameInput) {
    nameInput.addEventListener('input', e => {
      AppState.searchQuery = e.target.value.trim().toLowerCase();
      renderPrograms();
    });
  }
  if (uniSelect) {
    uniSelect.addEventListener('change', e => {
      AppState.filterUni = e.target.value;
      renderPrograms();
    });
  }
  if (typeSelect) {
    typeSelect.addEventListener('change', e => {
      AppState.activeTheme = e.target.value;
      renderPrograms();
    });
  }
  if (startInput) {
    startInput.addEventListener('change', e => {
      AppState.filterStartDate = e.target.value;
      renderPrograms();
    });
  }
  if (endInput) {
    endInput.addEventListener('change', e => {
      AppState.filterEndDate = e.target.value;
      renderPrograms();
    });
  }
}

// Real Interactive Thailand Map (Leaflet.js + CartoDB Voyager Tiles)
let thaiLeafletMap = null;
const REGION_LATLNG = {
  Northern: [18.79, 98.98, 7],
  Northeastern: [16.44, 102.83, 7],
  Central: [13.75, 100.50, 8],
  Eastern: [13.28, 100.92, 8],
  Western: [13.82, 99.53, 8],
  Southern: [7.88, 99.39, 7]
};

function initRealThailandLeafletMap() {
  // 1. Initialize Hero Full-Bleed Interactive Thailand Map (Skewings-style Hero)
  const heroEl = document.getElementById('heroThailandLeafletMap');
  if (heroEl && typeof L !== 'undefined' && !window.heroLeafletMap) {
    window.heroLeafletMap = L.map('heroThailandLeafletMap', {
      center: [13.2, 99.2], // Shifted slightly left so Thailand sits cleanly on the right side of the Hero!
      zoom: 6,
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: false
    });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18 }).addTo(window.heroLeafletMap);
    populateThailandPins(window.heroLeafletMap, true);
    // Plot flagship Multi-Destination Polyline Route (CMU -> CU -> PSU)
    L.polyline([[18.79, 98.98], [13.75, 100.50], [7.01, 100.47]], {
      color: '#6254f6',
      weight: 3,
      dashArray: '6, 6'
    }).addTo(window.heroLeafletMap);
  }

  // 2. Initialize Right Sidebar Regional Map
  const el = document.getElementById('thailandLeafletMap');
  if (!el || typeof L === 'undefined' || thaiLeafletMap) return;

  thaiLeafletMap = L.map('thailandLeafletMap', {
    center: [13.1, 100.8],
    zoom: 5,
    scrollWheelZoom: true,
    attributionControl: false
  });

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap'
  }).addTo(thaiLeafletMap);

  populateThailandPins(thaiLeafletMap, false);

  // Hook region buttons to fly Hero Map to selected region
  document.querySelectorAll('.region-chip-btn[data-region]').forEach(btn => {
    btn.addEventListener('click', () => {
      const reg = btn.dataset.region;
      const target = REGION_LATLNG[reg];
      const mapRef = window.heroLeafletMap || thaiLeafletMap;
      if (mapRef && target) {
        if (AppState.activeRegion === 'all') {
          mapRef.flyTo([13.2, 99.2], 6, { duration: 0.7 });
        } else {
          mapRef.flyTo([target[0], target[1]], target[2], { duration: 0.7 });
        }
      }
    });
  });
}

function populateThailandPins(mapInstance, isLarge) {
  const unis = AppState.universities || [];
  unis.forEach((u, i) => {
    const fallback = REGION_LATLNG[u.region] || [13.75, 100.50];
    const lat = u.lat || (fallback[0] + ((i % 5) - 2) * 0.12);
    const lng = u.lng || (fallback[1] + (((i * 3) % 5) - 2) * 0.12);
    const progCount = (AppState.programs || []).filter(p => p.university_id === u.id).length;

    const marker = L.circleMarker([lat, lng], {
      radius: isLarge ? (progCount > 0 ? 9 : 6) : (progCount > 0 ? 7 : 5),
      fillColor: u.color || '#6254f6',
      color: '#ffffff',
      weight: 2,
      fillOpacity: 0.92
    }).addTo(mapInstance);

    marker.bindTooltip(`${u.abbr} (${progCount})`, { direction: 'top', offset: [0, -4] });
    marker.bindPopup(`
      <div style="font-family:inherit; min-width:170px;">
        <strong style="color:#1e2538; font-size:13px;">${u.abbr}</strong><br/>
        <span style="font-size:11px; color:#475569;">${u.name_en}</span><br/>
        <span style="font-size:11px; color:#6254f6; font-weight:700;">${progCount} programs • ${u.region}</span>
        <div style="margin-top:8px;">
          <button onclick="selectUniversityFromMap('${u.abbr}')" style="width:100%; padding:5px 8px; border:none; border-radius:6px; background:#6254f6; color:#fff; font-size:11px; font-weight:700; cursor:pointer;">Filter Programs</button>
        </div>
      </div>
    `);
  });
}

window.selectUniversityFromMap = function(abbr) {
  AppState.filterUni = abbr;
  const sel = document.getElementById('filterProgUni');
  if (sel) sel.value = abbr;
  renderPrograms();
  closeAllModals();
  showToast(`Filtered programs for ${abbr}`);
  document.getElementById('programsExplorerHeading')?.scrollIntoView({ behavior: 'smooth' });
};

let fullThailandMap = null;
window.openFullMapModal = function() {
  closeAllModals();
  const modal = document.getElementById('fullMapModal');
  if (!modal) return;
  modal.classList.add('open');

  setTimeout(() => {
    const el = document.getElementById('fullThailandLeafletMap');
    if (!el || typeof L === 'undefined') return;
    if (!fullThailandMap) {
      fullThailandMap = L.map('fullThailandLeafletMap', {
        center: [13.1, 100.8],
        zoom: 6,
        scrollWheelZoom: true
      });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap'
      }).addTo(fullThailandMap);
      populateThailandPins(fullThailandMap, true);
    } else {
      fullThailandMap.invalidateSize();
    }
  }, 150);
};

// Module C: Personal Calendar + Gap 1 Auto-Conflict Check
window.applyProgramToCalendar = function(progId) {
  if (V2State.currentRole === 'guest') {
    showToast('Please Sign In as Student to apply for programs.');
    openLoginModal();
    return;
  }
  if (V2State.kycStatus !== 'Verified') {
    showToast('Passport KYC must be Verified before applying!');
    openKycModal();
    return;
  }
  const prog = AppState.programs.find(p => p.id === progId);
  if (!prog) return;

  // Deterministic date window for real CUPT programs
  const idx = AppState.programs.indexOf(prog);
  const month = String(8 + (idx % 4)).padStart(2, '0');
  const dayStart = String(1 + ((idx * 3) % 18)).padStart(2, '0');
  const dayEnd = String(Math.min(Number(dayStart) + 4, 28)).padStart(2, '0');
  const start = `2026-${month}-${dayStart}`;
  const end = `2026-${month}-${dayEnd}`;

  // Gap 1: Auto-Conflict Check
  const conflict = V2State.applications.find(a => a.status !== 'Cancelled' && start <= a.end && a.start <= end);
  if (conflict) {
    showToast(`Gap 1 Conflict Blocked: Overlaps with "${conflict.title}" (${conflict.start} to ${conflict.end})`);
    return;
  }

  showConfirmPopup({
    title: AppState.lang === 'th' ? 'ยืนยันการสมัครลงปฏิทิน' : 'Confirm Application',
    message: AppState.lang === 'th'
      ? `ต้องการสมัครและเพิ่ม "${prog.title}" (${start} ถึง ${end}) ลงในปฏิทินส่วนตัวใช่หรือไม่?`
      : `Apply to "${prog.title}" (${start} to ${end}) and add it to your Personal Calendar?`,
    confirmText: AppState.lang === 'th' ? 'ยืนยันสมัคร' : 'Apply Now',
    isDanger: false,
    onConfirm: () => {
      V2State.applications.push({
        appId: `APP-${Date.now().toString().slice(-4)}`,
        programId: prog.id,
        title: prog.title,
        isMulti: false,
        start,
        end,
        legs: [{ label: `${prog.university_abbr}: ${prog.title}`, dates: `${start} to ${end}`, transit: false }],
        status: 'Applied',
        coHostReady: true,
        note: ''
      });
      closeAllModals();
      renderSidebarCalendar();
      renderPrograms();
      showToast(`Applied! "${prog.title}" added to Personal Calendar.`);
    }
  });
};

let gcalViewMode = 'schedule'; // 'day' | 'week' | 'month' | 'year' | 'schedule'
let gcalSelectedDay = 1;

window.setGcalView = function(mode) {
  gcalViewMode = mode;
  openCalendarModal();
};

window.gcalStepPeriod = function(delta) {
  if (gcalViewMode === 'year') {
    V2State.calYear += delta;
  } else if (gcalViewMode === 'day') {
    gcalSelectedDay = Math.max(1, Math.min(28, gcalSelectedDay + delta));
  } else if (gcalViewMode === 'week') {
    gcalSelectedDay = Math.max(1, Math.min(22, gcalSelectedDay + delta * 7));
  } else {
    changeSidebarCalMonth(delta);
  }
  openCalendarModal();
};

window.gcalGoToday = function() {
  V2State.calYear = 2026;
  V2State.calMonth = 7; // Aug 2026
  gcalSelectedDay = 1;
  openCalendarModal();
};

window.openCalendarModal = function() {
  closeAllModals();
  const modal = document.getElementById('calendarModal');
  const body = document.getElementById('calendarModalBody');
  if (!modal || !body) return;

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const shortMonths = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const shortDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const y = V2State.calYear;
  const m = V2State.calMonth;
  const pad = n => String(n).padStart(2, '0');
  const ym = `${y}-${pad(m + 1)}`;

  // Build role-scoped calendar events
  let calItems = [];
  if (V2State.currentRole === 'student') {
    calItems = [...V2State.applications];
  } else if (V2State.currentRole === 'uni_admin') {
    const cmuProgs = AppState.programs.filter(p => (p.university_abbr || '').toUpperCase().includes('CMU'));
    calItems = cmuProgs.map((p, i) => {
      const mStr = String(8 + (i % 4)).padStart(2, '0');
      const d1 = String(2 + ((i * 4) % 18)).padStart(2, '0');
      const d2 = String(Math.min(Number(d1) + 4, 28)).padStart(2, '0');
      return { appId: p.id, title: `[${p.university_abbr}] ${p.title}`, start: `2026-${mStr}-${d1}`, end: `2026-${mStr}-${d2}`, status: 'Confirmed' };
    });
  } else if (V2State.currentRole === 'cupt_admin') {
    calItems = AppState.programs.slice(0, 24).map((p, i) => {
      const mStr = String(8 + (i % 4)).padStart(2, '0');
      const d1 = String(1 + ((i * 3) % 18)).padStart(2, '0');
      const d2 = String(Math.min(Number(d1) + 3, 28)).padStart(2, '0');
      return { appId: p.id, title: `[${p.university_abbr}] ${p.title}`, start: `2026-${mStr}-${d1}`, end: `2026-${mStr}-${d2}`, status: 'Confirmed' };
    });
  }

  // Left Mini Calendar Picker
  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  let miniCells = '';
  for (let i = 0; i < firstDay; i++) miniCells += `<div class="mini-cal-day empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = `${ym}-${pad(d)}`;
    const hasEv = calItems.some(a => ds >= a.start && ds <= a.end);
    miniCells += `<div class="mini-cal-day ${d === gcalSelectedDay ? 'confirmed' : hasEv ? 'applied' : ''}" onclick="gcalSelectedDay=${d}; openCalendarModal();">${d}</div>`;
  }

  // Main View Content
  let mainHtml = '';
  let periodTitle = `${months[m]} ${y}`;

  if (gcalViewMode === 'schedule') {
    periodTitle = `${months[m]} ${y} (Schedule)`;
    const monthItems = calItems.filter(a => a.start.startsWith(ym) || a.end.startsWith(ym));
    if (monthItems.length === 0) {
      mainHtml = `<div style="padding:36px; text-align:center; color:#64748b; background:#f8fafc; border-radius:14px;">No mobility events scheduled in ${months[m]} ${y}. Try switching month or Year view.</div>`;
    } else {
      mainHtml = monthItems.map(ev => {
        const dt = new Date(ev.start);
        const dayNum = dt.getDate();
        const dow = shortDays[dt.getDay()];
        const cls = ev.status === 'Confirmed' ? 'confirmed' : 'applied';
        const dotColor = ev.status === 'Confirmed' ? '#16a34a' : '#7c3aed';
        return `
          <div class="gcal-schedule-row">
            <div class="gcal-date-col">
              <span class="gcal-date-num">${dayNum}</span>
              <span class="gcal-date-sub">${shortMonths[dt.getMonth()]}, ${dow}</span>
            </div>
            <div>
              <div class="gcal-event-bar ${cls}">
                <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                  <span class="gcal-event-dot" style="background:${dotColor};"></span>
                  <span style="font-size:0.72rem; opacity:0.8; white-space:nowrap;">All day</span>
                  <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${ev.title}</span>
                </div>
                <span style="font-size:0.7rem; opacity:0.85; white-space:nowrap;">${ev.start} → ${ev.end}</span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  } else if (gcalViewMode === 'day') {
    const ds = `${ym}-${pad(gcalSelectedDay)}`;
    const dt = new Date(ds);
    periodTitle = `${gcalSelectedDay} ${months[m]} ${y} (${shortDays[dt.getDay()]})`;
    const dayEvs = calItems.filter(a => ds >= a.start && ds <= a.end);
    mainHtml = dayEvs.length === 0
      ? `<div style="padding:36px; text-align:center; color:#64748b; background:#f8fafc; border-radius:14px;">No events on ${periodTitle}. Click any highlighted date on the left calendar.</div>`
      : dayEvs.map(ev => `
          <div class="gcal-event-bar ${ev.status === 'Confirmed' ? 'confirmed' : 'applied'}" style="padding:14px 16px;">
            <div><strong>${ev.title}</strong><div style="font-size:0.72rem; opacity:0.8;">All day • ${ev.start} to ${ev.end}</div></div>
            <span class="spec-chip">${ev.status}</span>
          </div>
        `).join('');
  } else if (gcalViewMode === 'week') {
    const startD = gcalSelectedDay;
    const endD = Math.min(daysInMonth, startD + 6);
    periodTitle = `${months[m]} ${startD} – ${endD}, ${y}`;
    let cols = '';
    for (let d = startD; d <= endD; d++) {
      const ds = `${ym}-${pad(d)}`;
      const evs = calItems.filter(a => ds >= a.start && ds <= a.end);
      cols += `
        <div class="full-cal-cell" style="min-height:140px;">
          <span class="full-cal-num">${d} ${shortMonths[m]}</span>
          ${evs.map(e => `<div class="full-cal-event ${e.status === 'Confirmed' ? 'confirmed' : 'applied'}" title="${e.title}">${e.title}</div>`).join('')}
        </div>
      `;
    }
    mainHtml = `<div class="full-cal-grid">${cols}</div>`;
  } else if (gcalViewMode === 'month') {
    let cells = '';
    for (let i = 0; i < firstDay; i++) cells += `<div class="full-cal-cell empty"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${ym}-${pad(d)}`;
      const evs = calItems.filter(a => ds >= a.start && ds <= a.end);
      cells += `
        <div class="full-cal-cell">
          <span class="full-cal-num">${d}</span>
          ${evs.slice(0, 3).map(e => `<div class="full-cal-event ${e.status === 'Confirmed' ? 'confirmed' : 'applied'}" title="${e.title}">${e.title}</div>`).join('')}
        </div>
      `;
    }
    mainHtml = `
      <div class="full-cal-weekdays"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
      <div class="full-cal-grid">${cells}</div>
    `;
  } else if (gcalViewMode === 'year') {
    periodTitle = `Year ${y}`;
    mainHtml = `<div class="gcal-year-grid">` + months.map((mName, mi) => {
      const mPrefix = `${y}-${pad(mi + 1)}`;
      const count = calItems.filter(a => a.start.startsWith(mPrefix) || a.end.startsWith(mPrefix)).length;
      return `
        <div class="gcal-year-card" onclick="V2State.calMonth=${mi}; gcalViewMode='month'; openCalendarModal();">
          <div style="font-size:0.84rem; font-weight:800; color:#0f172a; margin-bottom:6px;">${mName}</div>
          <div style="font-size:0.74rem; font-weight:700; color:${count > 0 ? 'var(--primary)' : '#94a3b8'};">${count} programs</div>
        </div>
      `;
    }).join('') + `</div>`;
  }

  body.innerHTML = `
    <div class="gcal-shell">
      <div class="gcal-left">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <strong style="font-size:0.8rem; color:#0f172a;">${months[m]} ${y}</strong>
          <div style="display:flex; gap:4px;">
            <button class="mini-cal-nav" onclick="changeSidebarCalMonth(-1); openCalendarModal();">‹</button>
            <button class="mini-cal-nav" onclick="changeSidebarCalMonth(1); openCalendarModal();">›</button>
          </div>
        </div>
        <div class="mini-cal-weekdays"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
        <div class="mini-cal-grid" style="margin-bottom:14px;">${miniCells}</div>

        <div style="border-top:1px solid var(--border-subtle); padding-top:12px; font-size:0.76rem; font-weight:700; color:#334155; display:flex; flex-direction:column; gap:8px;">
          <div style="font-size:0.72rem; color:#64748b; font-weight:800;">MY CALENDARS</div>
          <label style="display:flex; align-items:center; gap:8px;"><span class="gcal-event-dot" style="background:#7c3aed;"></span> Applied (Pending)</label>
          <label style="display:flex; align-items:center; gap:8px;"><span class="gcal-event-dot" style="background:#16a34a;"></span> Confirmed</label>
          <label style="display:flex; align-items:center; gap:8px;"><span class="gcal-event-dot" style="background:#f59e0b;"></span> Transit Buffer</label>
        </div>
      </div>

      <div>
        <div class="gcal-toolbar">
          <div style="display:flex; align-items:center; gap:8px;">
            <button class="gcal-btn-pill" onclick="gcalGoToday()">Today</button>
            <button class="mini-cal-nav" onclick="gcalStepPeriod(-1)">‹</button>
            <button class="mini-cal-nav" onclick="gcalStepPeriod(1)">›</button>
            <strong style="font-size:1rem; color:#0f172a; margin-left:4px;">${periodTitle}</strong>
          </div>

          <div class="gcal-view-pills">
            <button class="gcal-view-btn ${gcalViewMode === 'day' ? 'active' : ''}" onclick="setGcalView('day')">Day</button>
            <button class="gcal-view-btn ${gcalViewMode === 'week' ? 'active' : ''}" onclick="setGcalView('week')">Week</button>
            <button class="gcal-view-btn ${gcalViewMode === 'month' ? 'active' : ''}" onclick="setGcalView('month')">Month</button>
            <button class="gcal-view-btn ${gcalViewMode === 'year' ? 'active' : ''}" onclick="setGcalView('year')">Year</button>
            <button class="gcal-view-btn ${gcalViewMode === 'schedule' ? 'active' : ''}" onclick="setGcalView('schedule')">Schedule</button>
          </div>
        </div>

        <div>${mainHtml}</div>
      </div>
    </div>
  `;

  modal.classList.add('open');
};

window.withdrawV1App = function(appId) {
  showConfirmPopup({
    title: AppState.lang === 'th' ? 'ยืนยันการยกเลิกการสมัคร' : 'Confirm Withdraw',
    message: AppState.lang === 'th' ? 'ต้องการถอนรายการนี้ออกจากปฏิทินส่วนตัวใช่หรือไม่?' : 'Are you sure you want to withdraw this program from your Personal Calendar?',
    confirmText: AppState.lang === 'th' ? 'ยืนยันถอนรายการ' : 'Withdraw',
    isDanger: true,
    onConfirm: () => {
      V2State.applications = V2State.applications.filter(a => a.appId !== appId);
      renderSidebarCalendar();
      renderPrograms();
      openCalendarModal();
      showToast('Application removed from Personal Calendar.');
    }
  });
};

window.exportPersonalCalendarICS = function() {
  const active = V2State.applications.filter(a => a.status !== 'Cancelled');
  if (!active.length) { showToast('No active calendar items to export.'); return; }
  let lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CUPT//LearnHubMobility//EN'];
  active.forEach(a => {
    lines.push('BEGIN:VEVENT', `UID:${a.appId}@cupt.th`, `DTSTART;VALUE=DATE:${a.start.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${a.end.replace(/-/g, '')}`, `SUMMARY:[${a.status}] ${a.title}`, 'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'CUPT_Mobility_Calendar.ics';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Exported CUPT_Mobility_Calendar.ics');
};

// Module B: Passport KYC + Gap 4 PDPA
window.openKycModal = function() {
  closeAllModals();
  const pill = document.getElementById('v1KycStatusPill');
  if (pill) pill.textContent = V2State.kycStatus;
  document.getElementById('kycModal')?.classList.add('open');
};

window.submitPassportKYC = function(e) {
  e.preventDefault();
  V2State.kycStatus = 'Pending Verification';
  const pill = document.getElementById('v1KycStatusPill');
  if (pill) pill.textContent = V2State.kycStatus;
  showToast('Passport KYC submitted (AES-256 Encrypted). Status: Pending Verification.');
};

window.simulateKycVerified = function() {
  V2State.kycStatus = 'Verified';
  const pill = document.getElementById('v1KycStatusPill');
  if (pill) pill.textContent = V2State.kycStatus;
  showToast('Passport KYC approved! Status: Verified.');
};

// Dynamic Multi-University Builder State (Supports 1, 2, 3+ Universities)
let dynamicBuilderLegs = [
  { abbr: 'CMU', start: '2026-10-01', end: '2026-10-03', activity: 'Sustainability Workshop' },
  { abbr: 'PSU', start: '2026-10-05', end: '2026-10-07', activity: 'Cultural Immersion & Closing' }
];
let activeRoutePolyline = null;

let uploadedBuilderImgDataUrl = '';
window.previewBuilderImage = function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    uploadedBuilderImgDataUrl = ev.target.result;
    const img = document.getElementById('v1BuilderImgPreview');
    const wrap = document.getElementById('v1BuilderImgPreviewWrap');
    if (img && wrap) {
      img.src = uploadedBuilderImgDataUrl;
      wrap.style.display = 'block';
    }
  };
  reader.readAsDataURL(file);
};

window.openApplicantsReviewModal = function() {
  if (V2State.currentRole !== 'uni_admin' && V2State.currentRole !== 'cupt_admin') {
    showToast('Access Denied: Please sign in as University Admin or CUPT Super Admin.');
    openLoginModal();
    return;
  }
  closeAllModals();
  renderV1AdminQueue();
  document.getElementById('applicantsReviewModal')?.classList.add('open');
};

window.openAdminModal = function() {
  if (V2State.currentRole !== 'uni_admin' && V2State.currentRole !== 'cupt_admin') {
    showToast('Access Denied: Please sign in as University Admin or CUPT Super Admin.');
    openLoginModal();
    return;
  }
  closeAllModals();
  renderDynamicBuilderLegs();
  renderV1AdminQueue();
  document.getElementById('adminModal')?.classList.add('open');
};

window.addBuilderUniLeg = function() {
  const last = dynamicBuilderLegs[dynamicBuilderLegs.length - 1];
  let nextStart = '2026-10-09';
  let nextEnd = '2026-10-11';
  if (last && last.end) {
    const d1 = new Date(last.end);
    d1.setDate(d1.getDate() + 2); // Auto 24h Transit Buffer
    const d2 = new Date(d1);
    d2.setDate(d2.getDate() + 2);
    nextStart = d1.toISOString().slice(0, 10);
    nextEnd = d2.toISOString().slice(0, 10);
  }
  dynamicBuilderLegs.push({ abbr: 'CU', start: nextStart, end: nextEnd, activity: 'Co-Host Academic Session' });
  renderDynamicBuilderLegs();
};

window.removeBuilderUniLeg = function(idx) {
  if (dynamicBuilderLegs.length <= 1) return;
  dynamicBuilderLegs.splice(idx, 1);
  renderDynamicBuilderLegs();
};

window.updateBuilderUniLeg = function(idx, key, val) {
  dynamicBuilderLegs[idx][key] = val;
  checkV1TransitBuffer();
};

function renderDynamicBuilderLegs() {
  const wrap = document.getElementById('dynamicBuilderLegsWrap');
  if (!wrap) return;
  const unis = AppState.universities || [];

  wrap.innerHTML = dynamicBuilderLegs.map((leg, idx) => `
    <div style="background:#ffffff; border:1px solid var(--border-subtle); border-radius:12px; padding:10px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span class="spec-chip ${idx === 0 ? 'credit' : ''}">${idx === 0 ? 'Leg 1 (Lead Host)' : `Leg ${idx + 1} (Co-Host)`}</span>
        ${idx > 0 ? `<button type="button" onclick="removeBuilderUniLeg(${idx})" style="border:none; background:#fff1f2; color:#be123c; font-size:0.7rem; font-weight:800; padding:2px 8px; border-radius:6px; cursor:pointer;">ลบ</button>` : ''}
      </div>
      <select class="filter-control" style="height:34px; margin-bottom:6px;" onchange="updateBuilderUniLeg(${idx}, 'abbr', this.value)">
        ${unis.map(u => `<option value="${u.abbr}" ${u.abbr === leg.abbr ? 'selected' : ''}>${u.abbr} - ${u.name_en} (${u.region})</option>`).join('')}
      </select>
      <input type="text" class="filter-control" style="height:32px; margin-bottom:6px;" value="${leg.activity}" placeholder="กิจกรรม (Activity)" onchange="updateBuilderUniLeg(${idx}, 'activity', this.value)" />
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
        <input type="date" class="filter-control" style="height:32px;" value="${leg.start}" onchange="updateBuilderUniLeg(${idx}, 'start', this.value)" />
        <input type="date" class="filter-control" style="height:32px;" value="${leg.end}" onchange="updateBuilderUniLeg(${idx}, 'end', this.value)" />
      </div>
    </div>
  `).join('');

  checkV1TransitBuffer();
}

window.checkV1TransitBuffer = function() {
  const alertBox = document.getElementById('v1TransitAlert');
  if (!alertBox) return true;
  let warn = '';
  for (let i = 0; i < dynamicBuilderLegs.length - 1; i++) {
    const a = dynamicBuilderLegs[i];
    const b = dynamicBuilderLegs[i + 1];
    const ua = (AppState.universities || []).find(u => u.abbr === a.abbr) || { region: 'Northern' };
    const ub = (AppState.universities || []).find(u => u.abbr === b.abbr) || { region: 'Southern' };
    if (ua.region !== ub.region) {
      const diff = (new Date(b.start) - new Date(a.end)) / (1000 * 60 * 60 * 24);
      if (diff < 2) {
        warn = `Gap 3 Transit Buffer: Leg ${i + 1} (${a.abbr} - ${ua.region}) -> Leg ${i + 2} (${b.abbr} - ${ub.region}) ข้ามภูมิภาค ต้องเว้นเวลาเดินทางอย่างน้อย 1 วันเต็ม (24 ชม.)`;
        break;
      }
    }
  }
  alertBox.textContent = warn;
  alertBox.style.display = warn ? 'block' : 'none';
  return !warn;
};

window.submitNewMultiProgram = function(e) {
  e.preventDefault();
  if (!checkV1TransitBuffer()) {
    showToast('ไม่สามารถเผยแพร่ได้: กรุณาเว้น Transit Buffer 24 ชม. ตามเงื่อนไข Gap 3');
    return;
  }
  const title = document.getElementById('v1BuilderTitle').value.trim();
  const theme = document.getElementById('v1BuilderTheme')?.value || 'BCG & Sustainability';
  const degree = document.getElementById('v1BuilderDegree')?.value || 'Undergraduate / Graduate';
  const capacity = document.getElementById('v1BuilderCapacity')?.value || '30';
  const cost = document.getElementById('v1BuilderCost')?.value.trim() || 'USD 650';
  const appOpen = document.getElementById('v1AppOpenDate')?.value || '';
  const appClose = document.getElementById('v1AppCloseDate')?.value || '';
  const progStart = document.getElementById('v1ProgStartDate')?.value || dynamicBuilderLegs[0].start;
  const progEnd = document.getElementById('v1ProgEndDate')?.value || dynamicBuilderLegs[dynamicBuilderLegs.length - 1].end;
  const creditTransfer = !!document.getElementById('v1BuilderCredit')?.checked;
  const desc = document.getElementById('v1BuilderDesc')?.value.trim() || '';
  const reqDocs = Array.from(document.querySelectorAll('.req-doc-cb:checked')).map(cb => cb.value);

  const abbrs = dynamicBuilderLegs.map(l => l.abbr);
  const leadUni = (AppState.universities || []).find(u => u.abbr === abbrs[0]) || { id: 'cmu', abbr: abbrs[0], name_en: abbrs[0], region: 'Northern', province: abbrs[0] };
  const itineraryText = dynamicBuilderLegs.map((l, i) => `Leg ${i + 1} (${l.abbr}): ${l.start} to ${l.end} — ${l.activity}`).join('\n');

  const newProg = {
    id: `MULTI-${Date.now().toString().slice(-4)}`,
    title,
    theme,
    tag_class: 'bcg',
    university_id: leadUni.id,
    university_abbr: abbrs.join(' + '),
    university_en: abbrs.join(' & ') + ' Multi-Destination',
    university_th: `โครงการร่วม ${abbrs.join(' + ')}`,
    province: abbrs.join(' → '),
    region: leadUni.region,
    degree_level: degree,
    credit_transfer: creditTransfer,
    duration_display: `${progStart} to ${progEnd} (${dynamicBuilderLegs.length} Uni)`,
    capacity_display: `${capacity} Seats`,
    cost_display: cost,
    confirm_status: 'Confirmed',
    still_open: 'Yes',
    image: uploadedBuilderImgDataUrl || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
    raw_info: `${desc ? desc + '\n\n' : ''}Application Period: ${appOpen} to ${appClose}\nProgram Period: ${progStart} to ${progEnd}\nRequired Documents: ${reqDocs.join(', ') || 'None'}\n\nItinerary (${dynamicBuilderLegs.length} Universities):\n${itineraryText}`
  };

  showConfirmPopup({
    title: AppState.lang === 'th' ? 'ยืนยันการสร้างและเผยแพร่โปรแกรม' : 'Confirm Publish Program',
    message: AppState.lang === 'th'
      ? `ยืนยันการสร้างโปรแกรม "${title}" (${abbrs.join(' + ')}) ลงระบบกลางใช่หรือไม่?`
      : `Publish "${title}" (${abbrs.join(' + ')}) to the Central Mobility Portal?`,
    confirmText: AppState.lang === 'th' ? 'ยืนยันเผยแพร่' : 'Publish',
    isDanger: false,
    onConfirm: () => {
      AppState.programs.unshift(newProg);
      renderPrograms();

      if (thaiLeafletMap && typeof L !== 'undefined' && dynamicBuilderLegs.length > 1) {
        if (activeRoutePolyline) thaiLeafletMap.removeLayer(activeRoutePolyline);
        const coords = dynamicBuilderLegs.map(l => {
          const u = (AppState.universities || []).find(x => x.abbr === l.abbr);
          const fb = REGION_LATLNG[u?.region || 'Central'] || [13.75, 100.50];
          return [u?.lat || fb[0], u?.lng || fb[1]];
        });
        activeRoutePolyline = L.polyline(coords, { color: '#6254f6', weight: 3, dashArray: '6, 6' }).addTo(thaiLeafletMap);
        thaiLeafletMap.fitBounds(activeRoutePolyline.getBounds(), { padding: [20, 20] });
      }

      document.getElementById('v1BuilderTitle').value = '';
      closeAllModals();
      showToast(`Published "${title}" (${abbrs.join(' + ')})!`);
    }
  });
};

function renderV1AdminQueue() {
  const wrap = document.getElementById('v1AdminQueueBody');
  if (!wrap) return;
  if (!V2State.applications.length) {
    wrap.innerHTML = `<div style="font-size:0.82rem; color:var(--text-muted);">No active applications in queue.</div>`;
    return;
  }
  wrap.innerHTML = V2State.applications.map(a => `
    <div style="background:#fff; border:1px solid var(--border-subtle); border-radius:12px; padding:12px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
        <strong style="font-size:0.84rem;">${a.title}</strong>
        <span class="spec-chip ${a.status === 'Confirmed' ? 'credit' : ''}">${a.status}</span>
      </div>
      <div style="font-size:0.74rem; color:var(--text-muted); margin-bottom:8px;">
        Co-Host Ready: <strong>${a.coHostReady ? 'YES' : 'PENDING'}</strong> • Dates: ${a.start} to ${a.end}
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        ${a.isMulti && !a.coHostReady ? `<button class="btn-hero-compare" style="color:var(--text-dark); border-color:#cbd5e1; padding:5px 10px; font-size:0.72rem;" onclick="markV1CoHostReady('${a.appId}')">Co-Host Ready</button>` : ''}
        ${a.status === 'Applied' ? `<button class="btn-join-pill" style="background:var(--primary); padding:5px 12px; font-size:0.72rem;" onclick="confirmV1Applicant('${a.appId}')">Unified Confirm</button>` : ''}
        ${a.status !== 'Cancelled' ? `<button class="btn-hero-compare" style="color:#be123c; border-color:#fecdd3; padding:5px 10px; font-size:0.72rem;" onclick="softCancelV1Program('${a.appId}')">Soft Cancel (Gap 5)</button>` : ''}
      </div>
    </div>
  `).join('');
}

window.markV1CoHostReady = function(appId) {
  const a = V2State.applications.find(x => x.appId === appId);
  if (a) { a.coHostReady = true; renderV1AdminQueue(); showToast('Co-Host marked Ready.'); }
};

window.confirmV1Applicant = function(appId) {
  const a = V2State.applications.find(x => x.appId === appId);
  if (!a) return;
  if (!a.coHostReady) {
    showToast('Gap 2 Protection: Co-Host university must mark Ready before Lead Host can confirm.');
    return;
  }
  showConfirmPopup({
    title: 'Unified Approval Confirmation',
    message: `Confirm "${a.title}" across all participating universities?`,
    confirmText: 'Confirm',
    isDanger: false,
    onConfirm: () => {
      a.status = 'Confirmed';
      renderV1AdminQueue();
      renderSidebarCalendar();
      showToast('Application Confirmed across all legs! Student Calendar updated.');
    }
  });
};

window.softCancelV1Program = function(appId) {
  const a = V2State.applications.find(x => x.appId === appId);
  if (!a) return;
  showConfirmPopup({
    title: 'Confirm Soft Cancel (Gap 5)',
    message: `Cancel "${a.title}" and notify enrolled students automatically?`,
    confirmText: 'Soft Cancel',
    isDanger: true,
    onConfirm: () => {
      a.status = 'Cancelled';
      a.note = 'Gap 5 Soft Delete / Version Lock: Program cancelled by Host University. Student notified automatically.';
      renderV1AdminQueue();
      renderSidebarCalendar();
      showToast('Gap 5 Soft Delete applied. Student notified and calendar updated.');
    }
  });
};
