// MyNotes Platform Core JavaScript Engine
// Supports Universal Academic Platform: Class 1-12, Diploma, and 35+ Engineering Branches

// DOM Elements
const loader = document.getElementById('loader');
const connectionStatus = document.getElementById('connectionStatus');
const connectionText = document.getElementById('connectionText');
const loginContainer = document.getElementById('loginContainer');
const appContainer = document.getElementById('appContainer');
const loginFormContainer = document.getElementById('loginFormContainer');
const registerFormContainer = document.getElementById('registerFormContainer');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const registerLink = document.getElementById('registerLink');
const loginLink = document.getElementById('loginLink');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const regUsernameInput = document.getElementById('regUsername');
const regEmailInput = document.getElementById('regEmail');
const regPasswordInput = document.getElementById('regPassword');
const regConfirmPasswordInput = document.getElementById('regConfirmPassword');
const profileImageInput = document.getElementById('profileImageInput');
const profileUploadBtn = document.getElementById('profileUploadBtn');
const profilePlaceholder = document.getElementById('profilePlaceholder');
const profileImage = document.getElementById('profileImage');
const guestBtn = document.getElementById('guestBtn');
const loginRequirementMessage = document.getElementById('loginRequirementMessage');

const headerProfilePlaceholder = document.getElementById('headerProfilePlaceholder');
const headerProfileImage = document.getElementById('headerProfileImage');
const headerProfileImageInput = document.getElementById('headerProfileImageInput');
const headerProfilePhotoBtn = document.getElementById('headerProfilePhotoBtn');
const userName = document.getElementById('userName');
const userEmail = document.getElementById('userEmail');
const logoutBtn = document.getElementById('logoutBtn');
const contactBtn = document.getElementById('contactBtn');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const paletteSelect = document.getElementById('paletteSelect');
const appLogoBtn = document.getElementById('appLogoBtn');

// Navigation Tabs
const tabAllNotes = document.getElementById('tabAllNotes');
const tabSchoolNotes = document.getElementById('tabSchoolNotes');
const tabEngineeringNotes = document.getElementById('tabEngineeringNotes');
const tabExploreSubjects = document.getElementById('tabExploreSubjects');
const tabArticles = document.getElementById('tabArticles');
const tabCurrentAffairs = document.getElementById('tabCurrentAffairs');
const tabSavedNotes = document.getElementById('tabSavedNotes');
const tabAdminPortal = document.getElementById('tabAdminPortal');
const tabUploadNotes = document.getElementById('tabUploadNotes');
const savedCount = document.getElementById('savedCount');

// Upload Elements
const uploadSection = document.getElementById('uploadSection');
const educationLevel = document.getElementById('educationLevel');
const classLevelGroup = document.getElementById('classLevelGroup');
const classLevel = document.getElementById('classLevel');
const streamGroup = document.getElementById('streamGroup');
const streamSelect = document.getElementById('streamSelect');
const branchGroup = document.getElementById('branchGroup');
const branchSelect = document.getElementById('branchSelect');
const customBranchGroup = document.getElementById('customBranchGroup');
const customBranchInput = document.getElementById('customBranchInput');
const yearSemesterGroup = document.getElementById('yearSemesterGroup');
const noteYear = document.getElementById('noteYear');
const noteSemester = document.getElementById('noteSemester');
const noteSubject = document.getElementById('noteSubject');
const customSubjectGroup = document.getElementById('customSubjectGroup');
const customSubjectInput = document.getElementById('customSubjectInput');
const noteCategory = document.getElementById('noteCategory');
const noteTitle = document.getElementById('noteTitle');
const noteTags = document.getElementById('noteTags');
const academicYear = document.getElementById('academicYear');
const noteDescription = document.getElementById('noteDescription');
const resourceModeButtons = document.querySelectorAll('[data-resource-mode]');
const fileUploadMode = document.getElementById('fileUploadMode');
const externalResourceForm = document.getElementById('externalResourceForm');
const resourceUrlInput = document.getElementById('resourceUrlInput');
const externalResourceHeading = document.getElementById('externalResourceHeading');
const externalResourceHelp = document.getElementById('externalResourceHelp');

const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const selectedFilesBar = document.getElementById('selectedFilesBar');
const selectedFilesCount = document.getElementById('selectedFilesCount');
const startUploadBtn = document.getElementById('startUploadBtn');
const cancelSelectionBtn = document.getElementById('cancelSelectionBtn');
const progressContainer = document.getElementById('progressContainer');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

// Search & Advanced Filter Elements
const searchInput = document.getElementById('searchInput');
const typeFilterButtons = document.querySelectorAll('#typeFilterButtons .filter-btn');
const filterEducationLevel = document.getElementById('filterEducationLevel');
const filterBranch = document.getElementById('filterBranch');
const filterSemester = document.getElementById('filterSemester');
const filterCategory = document.getElementById('filterCategory');
const sortBySelect = document.getElementById('sortBySelect');
const activeFilterChipsBar = document.getElementById('activeFilterChipsBar');
const chipsContainer = document.getElementById('chipsContainer');
const clearAllFiltersBtn = document.getElementById('clearAllFiltersBtn');

// View Containers
const feedViewContainer = document.getElementById('feedViewContainer');
const filesGrid = document.getElementById('filesGrid');
const notesCount = document.getElementById('notesCount');
const activeViewBadge = document.getElementById('activeViewBadge');

const schoolDirectoryView = document.getElementById('schoolDirectoryView');
const schoolClassCardsGrid = document.getElementById('schoolClassCardsGrid');
const engineeringDirectoryView = document.getElementById('engineeringDirectoryView');
const engineeringBranchCardsGrid = document.getElementById('engineeringBranchCardsGrid');
const subjectsDirectoryView = document.getElementById('subjectsDirectoryView');
const subjectsCatalogGrid = document.getElementById('subjectsCatalogGrid');

const articlesViewContainer = document.getElementById('articlesViewContainer');
const articlesGrid = document.getElementById('articlesGrid');
const articleSingleContainer = document.getElementById('articleSingleContainer');
const createArticleBtn = document.getElementById('createArticleBtn');

const currentAffairsViewContainer = document.getElementById('currentAffairsViewContainer');
const newsGrid = document.getElementById('newsGrid');
const newsCategoryFilter = document.getElementById('newsCategoryFilter');
const refreshNewsBtn = document.getElementById('refreshNewsBtn');

const adminLoginViewContainer = document.getElementById('adminLoginViewContainer');
const adminLoginForm = document.getElementById('adminLoginForm');
const adminUsernameInput = document.getElementById('adminUsername');
const adminPasswordInput = document.getElementById('adminPassword');
const adminLoginBackBtn = document.getElementById('adminLoginBackBtn');
const adminLoginLink = document.getElementById('adminLoginLink');

const adminDashboardViewContainer = document.getElementById('adminDashboardViewContainer');
const refreshAdminStatsBtn = document.getElementById('refreshAdminStatsBtn');
const statTotalUsers = document.getElementById('statTotalUsers');
const statTotalNotes = document.getElementById('statTotalNotes');
const statTotalDownloads = document.getElementById('statTotalDownloads');
const statPendingReports = document.getElementById('statPendingReports');

const adminSubTabUsers = document.getElementById('adminSubTabUsers');
const adminSubTabNotes = document.getElementById('adminSubTabNotes');
const adminSubTabReports = document.getElementById('adminSubTabReports');
const adminSubTabArticles = document.getElementById('adminSubTabArticles');
const adminSubTabNews = document.getElementById('adminSubTabNews');

const adminPanelUsers = document.getElementById('adminPanelUsers');
const adminPanelNotes = document.getElementById('adminPanelNotes');
const adminPanelReports = document.getElementById('adminPanelReports');
const adminPanelArticles = document.getElementById('adminPanelArticles');
const adminPanelNews = document.getElementById('adminPanelNews');

const adminUsersTableBody = document.getElementById('adminUsersTableBody');
const adminNotesTableBody = document.getElementById('adminNotesTableBody');
const adminNotesSearch = document.getElementById('adminNotesSearch');
const adminReportsTableBody = document.getElementById('adminReportsTableBody');
const adminArticleForm = document.getElementById('adminArticleForm');
const adminArticlesList = document.getElementById('adminArticlesList');
const adminNewsList = document.getElementById('adminNewsList');
const adminSyncNewsBtn = document.getElementById('adminSyncNewsBtn');

const guideAssistantLauncher = document.getElementById('guideAssistantLauncher');
const guideAssistant = document.getElementById('guideAssistant');
const guideAssistantClose = document.getElementById('guideAssistantClose');
const guideAssistantForm = document.getElementById('guideAssistantForm');
const guideAssistantInput = document.getElementById('guideAssistantInput');
const guideAssistantMessages = document.getElementById('guideAssistantMessages');

// Modals
const previewModal = document.getElementById('previewModal');
const closePreview = document.getElementById('closePreview');
const previewTitle = document.getElementById('previewTitle');
const previewBody = document.getElementById('previewBody');
const modalDownloadBtn = document.getElementById('modalDownloadBtn');

const deleteConfirmModal = document.getElementById('deleteConfirmModal');
const deleteConfirmText = document.getElementById('deleteConfirmText');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

const reportModal = document.getElementById('reportModal');
const closeReportModal = document.getElementById('closeReportModal');
const reportForm = document.getElementById('reportForm');
const reportReason = document.getElementById('reportReason');
const reportDetails = document.getElementById('reportDetails');
const cancelReportBtn = document.getElementById('cancelReportBtn');

const contactModal = document.getElementById('contactModal');
const closeContact = document.getElementById('closeContact');
const contactForm = document.getElementById('contactForm');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');
const notificationIcon = document.getElementById('notificationIcon');

// Application State
let currentUser = null;
let selectedProfileImageData = '';
const uploaderAvatarCache = new Map();
const pendingUploaderAvatarRequests = new Set();
let uploaderAvatarObserver = null;
let notesFeed = [];
let pendingFiles = [];
let activeView = 'feed'; // 'feed', 'school', 'engineering', 'subjects', 'saved', 'upload'
let activeFormatFilter = 'all';
let activeEducationFilter = 'all';
let activeBranchFilter = 'all';
let activeSemesterFilter = 'all';
let activeCategoryFilter = 'all';
let activeSearchQuery = '';
let activeSort = 'newest';
let pendingDeleteId = null;
let pendingReportNote = null;
let activePreviewNote = null;
let pendingPreviewNote = null;
let activeEditNote = null;
let activeResourceType = 'file';
let adminNotesCache = [];
let guideConversation = [];
let bookmarkedIds = JSON.parse(localStorage.getItem('bookmarkedNotes') || '[]');
let authToken = localStorage.getItem('authToken') || null;

// Academic Taxonomy Datasets
const PREDEFINED_SUBJECTS = {
    school_primary: ['Mathematics', 'English', 'Hindi', 'Science', 'Environmental Studies', 'Computer', 'General Knowledge', 'Social Studies', 'Art', '+ Add Custom Subject...'],
    school_middle: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science', 'History', 'Geography', 'Civics', 'Computer Science', 'Sanskrit', 'General Knowledge', '+ Add Custom Subject...'],
    school_secondary: ['Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'Social Science', 'History', 'Geography', 'Political Science', 'Economics', 'Computer Applications', 'Information Technology', 'Sanskrit', '+ Add Custom Subject...'],
    school_science: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science', 'English', 'Physical Education', 'Informatics Practices', '+ Add Custom Subject...'],
    school_commerce: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'Applied Mathematics', 'English', 'Entrepreneurship', 'Informatics Practices', '+ Add Custom Subject...'],
    school_arts: ['History', 'Political Science', 'Geography', 'Economics', 'Sociology', 'Psychology', 'Philosophy', 'English', 'Hindi', 'Fine Arts', 'Physical Education', '+ Add Custom Subject...'],
    engineering_common: [
        'Engineering Mathematics', 'Engineering Physics', 'Engineering Chemistry', 'Programming in C', 'C++', 'Java', 'Python',
        'Data Structures', 'Algorithms', 'Design & Analysis of Algorithms', 'Database Management Systems (DBMS)',
        'Operating Systems', 'Computer Networks', 'Computer Organization', 'Software Engineering', 'Web Development',
        'Artificial Intelligence', 'Machine Learning', 'Data Science', 'Cyber Security', 'Cloud Computing',
        'Theory of Computation', 'Compiler Design', 'Digital Electronics', 'Microprocessors', 'Discrete Mathematics',
        'Signals & Systems', 'Control Systems', 'Power Systems', 'Thermodynamics', 'Fluid Mechanics',
        'Engineering Mechanics', 'Strength of Materials', 'Structural Analysis', 'Surveying', 'Manufacturing Processes',
        'Heat Transfer', 'Mass Transfer', '+ Add Custom Subject...'
    ]
};

// Set MYNOTES_API_URL in runtime-config.js for a separately deployed backend.
function resolveApiBaseUrl() {
    const configuredUrl = (window.MYNOTES_API_URL || '').trim();
    if (configuredUrl) return `${configuredUrl.replace(/\/+$/, '')}/api`;
    if (window.location.protocol === 'file:') return 'http://localhost:3000/api';
    return `${window.location.origin}/api`;
}

const API_BASE_URL = resolveApiBaseUrl();
const API_REQUEST_TIMEOUT_MS = 20000;

async function fetchWithTimeout(url, options = {}, timeoutMs = API_REQUEST_TIMEOUT_MS) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        clearTimeout(timeout);
    }
}

console.log('MyNotes Universal Platform Initializing...');
console.log('API Base URL:', API_BASE_URL);

// Initialize Application
function init() {
    setupEventListeners();
    setupDynamicFormListeners();
    loadThemePreference();
    checkAuthSession();
    updateSavedNotesCounter();
    loadSharedNotesFeed();
    verifyUserSession();
    handleInitialRoute();
    hideLoader();
}

function hideLoader() {
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 350);
        }
    }, 450);
}

// Authentication & Role Session Manager
function checkAuthSession() {
    const savedUser = localStorage.getItem('currentUser');
    if (authToken && savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            showAppView();
        } catch (e) {
            authToken = null;
            localStorage.removeItem('authToken');
            localStorage.removeItem('currentUser');
            handleGuestAccess();
        }
    } else {
        authToken = null;
        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');
        currentUser = { id: 'guest-' + Date.now(), username: 'Guest Student', email: 'student@mynotes.edu', isGuest: true, role: 'user' };
        showAppView();
    }
    updateRoleUI();
}

async function verifyUserSession() {
    if (!authToken) return;
    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/auth/me`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        if (response.ok) {
            const data = await response.json();
            currentUser = data.user;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateRoleUI();
            renderProfilePhoto();
            // Re-render feed so edit/delete buttons reflect correct role from server
            if (notesFeed.length > 0) {
                renderNotesFeed();
            }
        } else if (response.status === 401 || response.status === 403) {
            // Token expired or invalid — clear admin state, revert to guest
            authToken = null;
            localStorage.removeItem('authToken');
            currentUser = { id: 'guest-' + Date.now(), username: 'Guest Student', email: 'student@mynotes.edu', isGuest: true, role: 'user' };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateRoleUI();
            if (notesFeed.length > 0) {
                renderNotesFeed();
            }
        }
    } catch (e) {
        console.warn('Verify session warning:', e.message);
    }
}

function updateRoleUI() {
    if (currentUser && currentUser.role === 'admin') {
        if (tabAdminPortal) {
            tabAdminPortal.style.display = 'inline-flex';
            tabAdminPortal.innerHTML = '<i class="fas fa-user-shield"></i> Admin Dashboard';
        }
        if (createArticleBtn) createArticleBtn.style.display = 'inline-flex';
    } else {
        if (tabAdminPortal) {
            tabAdminPortal.style.display = 'none';
        }
        if (createArticleBtn) createArticleBtn.style.display = 'none';
    }
}

function handleInitialRoute() {
    const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    // Keep the misspelled `/aAdmin/login` link from older bookmarks working too.
    if (/^\/a?admin\/login$/.test(path)) {
        showAppView();
        switchNavTab('admin-login');
    } else if (path.includes('/admin')) {
        switchNavTab('admin');
    } else if (path.includes('/articles')) {
        switchNavTab('articles');
    } else if (path.includes('/current-affairs')) {
        switchNavTab('current-affairs');
    }
}

window.addEventListener('popstate', handleInitialRoute);

function setupEventListeners() {
    // Auth listeners
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
    registerLink.addEventListener('click', (e) => { e.preventDefault(); showRegisterForm(); });
    loginLink.addEventListener('click', (e) => { e.preventDefault(); showLoginForm(); });
    
    // Secret shortcut for Admin Portal Access: Ctrl + Shift + A
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
            e.preventDefault();
            showAppView();
            switchNavTab('admin-login');
            showNotification('Admin Portal Login View Activated', false);
        }
    });

    const headerUploadBtn = document.getElementById('headerUploadBtn');
    if (headerUploadBtn) headerUploadBtn.addEventListener('click', () => switchNavTab('upload'));

    if (guestBtn) guestBtn.addEventListener('click', handleGuestAccess);
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    if (appLogoBtn) appLogoBtn.addEventListener('click', (e) => { e.preventDefault(); switchNavTab('feed'); });

    // Profile upload
    if (profileUploadBtn) profileUploadBtn.addEventListener('click', () => profileImageInput.click());
    if (profileImageInput) profileImageInput.addEventListener('change', handleProfilePhotoSelected);
    if (headerProfilePhotoBtn) headerProfilePhotoBtn.addEventListener('click', () => headerProfileImageInput?.click());
    if (headerProfileImageInput) headerProfileImageInput.addEventListener('change', handleProfilePhotoSelected);

    // Theme & Contact
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if (paletteSelect) paletteSelect.addEventListener('change', () => applyPalette(paletteSelect.value));
    if (contactBtn) contactBtn.addEventListener('click', () => contactModal.classList.add('active'));
    if (closeContact) closeContact.addEventListener('click', () => contactModal.classList.remove('active'));
    if (contactForm) contactForm.addEventListener('submit', handleContactSubmit);

    // Main Navigation Tabs
    if (tabAllNotes) tabAllNotes.addEventListener('click', () => switchNavTab('feed'));
    if (tabSchoolNotes) tabSchoolNotes.addEventListener('click', () => switchNavTab('school'));
    if (tabEngineeringNotes) tabEngineeringNotes.addEventListener('click', () => switchNavTab('engineering'));
    if (tabExploreSubjects) tabExploreSubjects.addEventListener('click', () => switchNavTab('subjects'));
    if (tabArticles) tabArticles.addEventListener('click', () => switchNavTab('articles'));
    if (tabCurrentAffairs) tabCurrentAffairs.addEventListener('click', () => switchNavTab('current-affairs'));
    if (tabSavedNotes) tabSavedNotes.addEventListener('click', () => switchNavTab('saved'));
    if (tabAdminPortal) tabAdminPortal.addEventListener('click', () => switchNavTab('admin'));
    if (tabUploadNotes) tabUploadNotes.addEventListener('click', () => switchNavTab('upload'));

    // Upload Dropzone listeners
    if (uploadArea) {
        uploadArea.addEventListener('click', () => fileInput.click());
        uploadArea.addEventListener('dragover', (e) => { e.preventDefault(); uploadArea.classList.add('dragover'); });
        uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('dragover'));
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            handleFilesSelected(e.dataTransfer.files);
        });
    }

    if (fileInput) fileInput.addEventListener('change', (e) => handleFilesSelected(e.target.files));
    if (startUploadBtn) startUploadBtn.addEventListener('click', processFileUploads);
    if (cancelSelectionBtn) cancelSelectionBtn.addEventListener('click', clearPendingSelection);
    resourceModeButtons.forEach(button => button.addEventListener('click', () => setResourceMode(button.dataset.resourceMode)));
    if (externalResourceForm) externalResourceForm.addEventListener('submit', handleExternalResourceSubmit);

    // Search, Filter & Sort listeners
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            activeSearchQuery = e.target.value.toLowerCase().trim();
            updateFilterChips();
            renderNotesFeed();
        });
    }

    typeFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            typeFilterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFormatFilter = btn.dataset.filter;
            updateFilterChips();
            renderNotesFeed();
        });
    });

    if (filterEducationLevel) filterEducationLevel.addEventListener('change', (e) => { activeEducationFilter = e.target.value; updateFilterChips(); renderNotesFeed(); });
    if (filterBranch) filterBranch.addEventListener('change', (e) => { activeBranchFilter = e.target.value; updateFilterChips(); renderNotesFeed(); });
    if (filterSemester) filterSemester.addEventListener('change', (e) => { activeSemesterFilter = e.target.value; updateFilterChips(); renderNotesFeed(); });
    if (filterCategory) filterCategory.addEventListener('change', (e) => { activeCategoryFilter = e.target.value; updateFilterChips(); renderNotesFeed(); });
    if (sortBySelect) sortBySelect.addEventListener('change', (e) => { activeSort = e.target.value; renderNotesFeed(); });
    if (clearAllFiltersBtn) clearAllFiltersBtn.addEventListener('click', resetAllFilters);

    // Modals
    if (closePreview) closePreview.addEventListener('click', () => previewModal.classList.remove('active'));
    if (previewModal) previewModal.addEventListener('click', (e) => { if (e.target === previewModal) previewModal.classList.remove('active'); });
    if (modalDownloadBtn) modalDownloadBtn.addEventListener('click', () => { if (activePreviewNote) downloadNoteFile(activePreviewNote); });
    if (cancelDeleteBtn) cancelDeleteBtn.addEventListener('click', () => deleteConfirmModal.classList.remove('active'));
    if (confirmDeleteBtn) confirmDeleteBtn.addEventListener('click', executeNoteDeletion);

    // Report Modal
    if (closeReportModal) closeReportModal.addEventListener('click', () => reportModal.classList.remove('active'));
    if (cancelReportBtn) cancelReportBtn.addEventListener('click', () => reportModal.classList.remove('active'));
    if (reportForm) reportForm.addEventListener('submit', handleReportSubmit);

    // Articles & Current Affairs
    if (refreshNewsBtn) refreshNewsBtn.addEventListener('click', () => loadCurrentAffairs(newsCategoryFilter ? newsCategoryFilter.value : 'all'));
    if (newsCategoryFilter) newsCategoryFilter.addEventListener('change', (e) => loadCurrentAffairs(e.target.value));

    // Admin Portal Form & Sub-tabs
    if (adminLoginForm) adminLoginForm.addEventListener('submit', handleAdminLogin);
    if (adminLoginLink) adminLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.history.pushState({}, '', '/Admin/login');
        showAppView();
        switchNavTab('admin-login');
    });
    if (adminLoginBackBtn) adminLoginBackBtn.addEventListener('click', () => {
        switchNavTab('feed');
        window.history.pushState({}, '', '/');
    });
    if (refreshAdminStatsBtn) refreshAdminStatsBtn.addEventListener('click', loadAdminDashboard);
    if (adminNotesSearch) adminNotesSearch.addEventListener('input', () => renderAdminNotesTable(adminNotesCache));
    if (adminArticleForm) adminArticleForm.addEventListener('submit', handleCreateArticle);
    if (adminSyncNewsBtn) adminSyncNewsBtn.addEventListener('click', handleSyncNews);

    // Edit Note Modal Listeners
    const editNoteForm = document.getElementById('editNoteForm');
    const closeEditNoteModal = document.getElementById('closeEditNoteModal');
    const cancelEditNoteBtn = document.getElementById('cancelEditNoteBtn');
    const editNoteModal = document.getElementById('editNoteModal');

    if (editNoteForm) editNoteForm.addEventListener('submit', handleEditNoteSubmit);
    if (closeEditNoteModal) closeEditNoteModal.addEventListener('click', () => editNoteModal.classList.remove('active'));
    if (cancelEditNoteBtn) cancelEditNoteBtn.addEventListener('click', () => editNoteModal.classList.remove('active'));

    if (adminSubTabUsers) adminSubTabUsers.addEventListener('click', () => switchAdminPanel('users'));
    if (adminSubTabNotes) adminSubTabNotes.addEventListener('click', () => switchAdminPanel('notes'));
    if (adminSubTabReports) adminSubTabReports.addEventListener('click', () => switchAdminPanel('reports'));
    if (adminSubTabArticles) adminSubTabArticles.addEventListener('click', () => switchAdminPanel('articles'));
    if (adminSubTabNews) adminSubTabNews.addEventListener('click', () => switchAdminPanel('news'));

    if (guideAssistantLauncher) guideAssistantLauncher.addEventListener('click', openGuideAssistant);
    if (guideAssistantClose) guideAssistantClose.addEventListener('click', closeGuideAssistant);
    if (guideAssistantForm) guideAssistantForm.addEventListener('submit', sendGuideQuestion);
    document.querySelectorAll('[data-guide-prompt]').forEach(button => {
        button.addEventListener('click', () => sendGuideQuestion(null, button.dataset.guidePrompt));
    });
}

function setResourceMode(mode) {
    activeResourceType = ['file', 'video', 'link'].includes(mode) ? mode : 'file';
    resourceModeButtons.forEach(button => button.classList.toggle('active', button.dataset.resourceMode === activeResourceType));
    if (fileUploadMode) fileUploadMode.hidden = activeResourceType !== 'file';
    if (externalResourceForm) externalResourceForm.hidden = activeResourceType === 'file';
    if (externalResourceHeading) externalResourceHeading.textContent = activeResourceType === 'video' ? 'Add a learning video' : 'Add a learning website';
    if (externalResourceHelp) externalResourceHelp.textContent = activeResourceType === 'video'
        ? 'Paste a public video link from YouTube, TikTok, Instagram, Facebook, X, Vimeo, Twitch, or another provider.'
        : 'Paste a trusted article, course, or learning website URL.';
    if (resourceUrlInput) {
        resourceUrlInput.placeholder = activeResourceType === 'video' ? 'https://youtube.com/watch?v=…' : 'https://example.com/learning-resource';
        resourceUrlInput.value = '';
    }
}

function getCourseLabel(level = educationLevel?.value, cls = classLevel?.value, stream = streamSelect?.value) {
    if (level === 'Diploma') return 'Diploma / Polytechnic';
    if (level === 'School') return [cls, stream && stream !== 'N/A' ? stream : ''].filter(Boolean).join(' ');
    if (String(level || '').startsWith('Class ')) return level;
    if (level === 'Postgraduate') return 'Postgraduate';
    if (level === 'Other') return 'Other Program';
    return 'B.Tech / B.E.';
}

function getUploadBranch() {
    if (branchGroup?.style.display === 'none') return 'General';
    if (branchSelect?.value === 'Other Branch') return customBranchInput?.value.trim() || 'Custom Branch';
    return branchSelect?.value || 'General';
}

function getUploadSubject() {
    if (noteSubject?.value === '+ Add Custom Subject...') return customSubjectInput?.value.trim() || 'Custom Subject';
    return noteSubject?.value || 'General';
}

function getUploadMetadata() {
    const level = educationLevel?.value || 'Engineering';
    const classValue = level.startsWith('Class ') ? level : (classLevelGroup?.style.display !== 'none' ? classLevel?.value : 'N/A');
    const streamValue = streamGroup?.style.display !== 'none' ? streamSelect?.value : 'N/A';
    const course = getCourseLabel(level, classValue, streamValue);
    return {
        educationLevel: level,
        classLevel: classValue || 'N/A',
        stream: streamValue || 'N/A',
        course,
        branch: getUploadBranch(),
        year: noteYear?.value || 'N/A',
        semester: noteSemester?.value || 'All Semesters',
        subject: getUploadSubject(),
        category: noteCategory?.value || 'Class Notes',
        academicYear: academicYear?.value.trim() || '',
        tags: noteTags?.value.trim() || '',
        description: noteDescription?.value.trim() || ''
    };
}

async function handleExternalResourceSubmit(event) {
    event.preventDefault();
    if (!authToken || !currentUser || currentUser.isGuest) {
        if (loginRequirementMessage) {
            loginRequirementMessage.textContent = 'Sign in to add videos and website links to the course library.';
            loginRequirementMessage.hidden = false;
        }
        showLoginView();
        return;
    }

    const metadata = getUploadMetadata();
    const url = resourceUrlInput?.value.trim();
    const videoInfo = getSocialVideoInfo(url);
    const resourceType = activeResourceType === 'video' || videoInfo.isVideo ? 'video' : 'link';
    let title = noteTitle?.value.trim();
    if (!title && url) {
        title = `${videoInfo.platform || 'Web'} ${resourceType === 'video' ? 'video' : 'resource'}`;
    }
    if (!title || !url) {
        showNotification('Enter a resource title and valid URL first.', true);
        return;
    }

    const submitButton = externalResourceForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding resource…';
    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/resources`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
            body: JSON.stringify({ ...metadata, title, url, type: resourceType })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.message || `Could not add resource (HTTP ${response.status}).`);
        showNotification(data.message || 'Resource added to the study library.');
        noteTitle.value = '';
        externalResourceForm.reset();
        switchNavTab('feed');
        await loadSharedNotesFeed();
    } catch (error) {
        showNotification(error.message || 'Could not add resource. Check the URL and try again.', true);
    } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = '<i class="fas fa-plus-circle"></i> Add to library';
    }
}

function switchAdminPanel(panelName) {
    [adminSubTabUsers, adminSubTabNotes, adminSubTabReports, adminSubTabArticles, adminSubTabNews].forEach(btn => {
        if (btn) btn.classList.remove('active');
    });
    [adminPanelUsers, adminPanelNotes, adminPanelReports, adminPanelArticles, adminPanelNews].forEach(p => {
        if (p) p.style.display = 'none';
    });

    if (panelName === 'users') {
        if (adminSubTabUsers) adminSubTabUsers.classList.add('active');
        if (adminPanelUsers) adminPanelUsers.style.display = 'block';
        loadAdminUsers();
    } else if (panelName === 'notes') {
        if (adminSubTabNotes) adminSubTabNotes.classList.add('active');
        if (adminPanelNotes) adminPanelNotes.style.display = 'block';
        loadAdminNotes();
    } else if (panelName === 'reports') {
        if (adminSubTabReports) adminSubTabReports.classList.add('active');
        if (adminPanelReports) adminPanelReports.style.display = 'block';
        loadAdminReports();
    } else if (panelName === 'articles') {
        if (adminSubTabArticles) adminSubTabArticles.classList.add('active');
        if (adminPanelArticles) adminPanelArticles.style.display = 'block';
        loadArticles();
    } else if (panelName === 'news') {
        if (adminSubTabNews) adminSubTabNews.classList.add('active');
        if (adminPanelNews) adminPanelNews.style.display = 'block';
        loadCurrentAffairs();
    }
}

// Dynamic Upload Form Behavior
function setupDynamicFormListeners() {
    if (educationLevel) {
        educationLevel.addEventListener('change', updateUploadFormFields);
    }
    if (classLevel) {
        classLevel.addEventListener('change', updateUploadFormFields);
    }
    if (streamSelect) {
        streamSelect.addEventListener('change', updateUploadFormFields);
    }
    if (branchSelect) {
        branchSelect.addEventListener('change', () => {
            if (branchSelect.value === 'Other Branch') {
                customBranchGroup.style.display = 'block';
            } else {
                customBranchGroup.style.display = 'none';
            }
            updateSubjectOptions();
        });
    }
    if (noteSubject) {
        noteSubject.addEventListener('change', () => {
            if (noteSubject.value === '+ Add Custom Subject...') {
                customSubjectGroup.style.display = 'block';
            } else {
                customSubjectGroup.style.display = 'none';
            }
        });
    }

    updateUploadFormFields();
}

function updateUploadFormFields() {
    const level = educationLevel.value;

    if (level === 'School' || level.startsWith('Class ')) {
        classLevelGroup.style.display = 'block';
        branchGroup.style.display = 'none';
        customBranchGroup.style.display = 'none';
        yearSemesterGroup.style.display = 'none';

        const cls = level.startsWith('Class ') ? level : classLevel.value;
        if (['Class 11', 'Class 12'].includes(cls)) {
            streamGroup.style.display = 'block';
        } else {
            streamGroup.style.display = 'none';
        }
    } else if (level === 'Diploma') {
        classLevelGroup.style.display = 'none';
        streamGroup.style.display = 'none';
        branchGroup.style.display = 'block';
        yearSemesterGroup.style.display = 'block';
    } else {
        classLevelGroup.style.display = 'none';
        streamGroup.style.display = 'none';
        branchGroup.style.display = 'block';
        yearSemesterGroup.style.display = 'block';
    }

    updateSubjectOptions();
}

function updateSubjectOptions() {
    const level = educationLevel.value;
    const cls = level.startsWith('Class ') ? level : classLevel.value;
    const stm = streamSelect.value;
    let list = PREDEFINED_SUBJECTS.engineering_common;

    if (level === 'School' || level.startsWith('Class ')) {
        if (['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'].includes(cls)) {
            list = PREDEFINED_SUBJECTS.school_primary;
        } else if (['Class 6', 'Class 7', 'Class 8'].includes(cls)) {
            list = PREDEFINED_SUBJECTS.school_middle;
        } else if (['Class 9', 'Class 10'].includes(cls)) {
            list = PREDEFINED_SUBJECTS.school_secondary;
        } else if (['Class 11', 'Class 12'].includes(cls)) {
            if (stm === 'Commerce') list = PREDEFINED_SUBJECTS.school_commerce;
            else if (stm === 'Arts/Humanities') list = PREDEFINED_SUBJECTS.school_arts;
            else list = PREDEFINED_SUBJECTS.school_science;
        }
    }

    noteSubject.innerHTML = '';
    list.forEach(subj => {
        const opt = document.createElement('option');
        opt.value = subj;
        opt.textContent = subj;
        noteSubject.appendChild(opt);
    });

    if (noteSubject.value === '+ Add Custom Subject...') {
        customSubjectGroup.style.display = 'block';
    } else {
        customSubjectGroup.style.display = 'none';
    }
}

// Navigation Tab Switcher Engine
function switchNavTab(targetView) {
    activeView = targetView;

    // Update active tab buttons
    document.querySelectorAll('.nav-tab-btn').forEach(btn => btn.classList.remove('active'));
    if (targetView === 'feed' && tabAllNotes) tabAllNotes.classList.add('active');
    if (targetView === 'school' && tabSchoolNotes) tabSchoolNotes.classList.add('active');
    if (targetView === 'engineering' && tabEngineeringNotes) tabEngineeringNotes.classList.add('active');
    if (targetView === 'subjects' && tabExploreSubjects) tabExploreSubjects.classList.add('active');
    if (targetView === 'articles' && tabArticles) tabArticles.classList.add('active');
    if (targetView === 'current-affairs' && tabCurrentAffairs) tabCurrentAffairs.classList.add('active');
    if (targetView === 'saved' && tabSavedNotes) tabSavedNotes.classList.add('active');
    if (targetView === 'admin' && tabAdminPortal) tabAdminPortal.classList.add('active');
    if (targetView === 'upload' && tabUploadNotes) tabUploadNotes.classList.add('active');

    // Hide all view containers
    if (feedViewContainer) feedViewContainer.style.display = 'none';
    if (schoolDirectoryView) schoolDirectoryView.style.display = 'none';
    if (engineeringDirectoryView) engineeringDirectoryView.style.display = 'none';
    if (subjectsDirectoryView) subjectsDirectoryView.style.display = 'none';
    if (articlesViewContainer) articlesViewContainer.style.display = 'none';
    if (currentAffairsViewContainer) currentAffairsViewContainer.style.display = 'none';
    if (adminLoginViewContainer) adminLoginViewContainer.style.display = 'none';
    if (adminDashboardViewContainer) adminDashboardViewContainer.style.display = 'none';
    if (uploadSection) uploadSection.style.display = 'none';

    if (targetView === 'feed') {
        if (feedViewContainer) feedViewContainer.style.display = 'block';
        if (activeViewBadge) activeViewBadge.innerHTML = '<i class="fas fa-globe"></i> Universal Feed';
        renderNotesFeed();
    } else if (targetView === 'school') {
        if (schoolDirectoryView) schoolDirectoryView.style.display = 'block';
        renderSchoolDirectory();
    } else if (targetView === 'engineering') {
        if (engineeringDirectoryView) engineeringDirectoryView.style.display = 'block';
        renderEngineeringDirectory();
    } else if (targetView === 'subjects') {
        if (subjectsDirectoryView) subjectsDirectoryView.style.display = 'block';
        renderSubjectsCatalog();
    } else if (targetView === 'articles') {
        if (articlesViewContainer) articlesViewContainer.style.display = 'block';
        loadArticles();
    } else if (targetView === 'current-affairs') {
        if (currentAffairsViewContainer) currentAffairsViewContainer.style.display = 'block';
        loadCurrentAffairs();
    } else if (targetView === 'admin-login') {
        if (adminLoginViewContainer) adminLoginViewContainer.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetView === 'admin') {
        if (!currentUser || currentUser.role !== 'admin') {
            switchNavTab('admin-login');
            return;
        }
        if (adminDashboardViewContainer) adminDashboardViewContainer.style.display = 'block';
        loadAdminDashboard();
    } else if (targetView === 'saved') {
        if (feedViewContainer) feedViewContainer.style.display = 'block';
        if (activeViewBadge) activeViewBadge.innerHTML = '<i class="fas fa-bookmark"></i> My Saved Notes';
        renderSavedNotesFeed();
    } else if (targetView === 'upload') {
        if (uploadSection) uploadSection.style.display = 'block';
        window.scrollTo({ top: uploadSection.offsetTop - 80, behavior: 'smooth' });
    }
}

// Authentication Handlers
function showLoginForm() {
    loginFormContainer.style.display = 'block';
    registerFormContainer.style.display = 'none';
}

function showRegisterForm() {
    loginFormContainer.style.display = 'none';
    registerFormContainer.style.display = 'block';
}

function handleGuestAccess() {
    pendingPreviewNote = null;
    if (loginRequirementMessage) {
        loginRequirementMessage.hidden = true;
        loginRequirementMessage.textContent = '';
    }
    currentUser = { id: 'guest-' + Date.now(), username: 'Guest Student', email: 'student@mynotes.edu', isGuest: true };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showAppView();
    showNotification('Welcome! Browsing shared notes as Guest Student.');
}

async function handleLogin(e) {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        showNotification('Please enter username and password', true);
        return;
    }

    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            if (loginRequirementMessage) {
                loginRequirementMessage.hidden = true;
                loginRequirementMessage.textContent = '';
            }
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showAppView();
            showNotification(`Welcome back, ${currentUser.username}!`);
            if (pendingPreviewNote) {
                const noteToPreview = pendingPreviewNote;
                pendingPreviewNote = null;
                openNotePreview(noteToPreview);
            }
        } else {
            showNotification(data.message || 'Login failed', true);
        }
    } catch (err) {
        showNotification('Could not reach the server. Check your connection and API URL, then try again.', true);
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const username = regUsernameInput.value.trim();
    const email = regEmailInput.value.trim();
    const password = regPasswordInput.value;
    const confirmPassword = regConfirmPasswordInput.value;

    if (!username || !email || !password) {
        showNotification('Please fill in all required fields', true);
        return;
    }
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', true);
        return;
    }

    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password, ...(selectedProfileImageData ? { profileImage: selectedProfileImageData } : {}) })
        });
        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            if (loginRequirementMessage) {
                loginRequirementMessage.hidden = true;
                loginRequirementMessage.textContent = '';
            }
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showAppView();
            showNotification(`Account created! Welcome, ${username}!`);
            if (pendingPreviewNote) {
                const noteToPreview = pendingPreviewNote;
                pendingPreviewNote = null;
                openNotePreview(noteToPreview);
            }
        } else {
            showNotification(data.message || 'Registration failed', true);
        }
    } catch (err) {
        showNotification('Could not reach the server. Check your connection and API URL, then try again.', true);
    }
}

function handleLogout() {
    currentUser = null;
    authToken = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
    selectedProfileImageData = '';
    if (profileImage) {
        profileImage.removeAttribute('src');
        profileImage.style.display = 'none';
    }
    if (profilePlaceholder) profilePlaceholder.style.display = 'grid';
    if (profileImageInput) profileImageInput.value = '';
    if (headerProfileImageInput) headerProfileImageInput.value = '';
    showLoginView();
    showNotification('Logged out successfully');
}

function handleProfilePhotoSelected(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type) || file.size > 1024 * 1024) {
        showNotification('Choose a PNG, JPEG, WEBP, or GIF photo under 1 MB.', true);
        e.target.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = async (evt) => {
        selectedProfileImageData = String(evt.target.result || '');
        if (profilePlaceholder && profileImage) {
            profilePlaceholder.style.display = 'none';
            profileImage.src = selectedProfileImageData;
            profileImage.style.display = 'block';
        }
        if (currentUser && !currentUser.isGuest && authToken) await saveProfileImage(selectedProfileImageData);
    };
    reader.readAsDataURL(file);
}

async function saveProfileImage(imageData) {
    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/auth/profile-image`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
            body: JSON.stringify({ profileImage: imageData })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.message || 'Could not save profile photo.');
        currentUser = { ...currentUser, ...data.user };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        renderProfilePhoto();
        showNotification('Profile photo updated.');
    } catch (error) {
        showNotification(error.message || 'Could not save profile photo.', true);
    }
}

function renderProfilePhoto() {
    if (headerProfilePhotoBtn) headerProfilePhotoBtn.hidden = !authToken || !currentUser || currentUser.isGuest;
    const image = currentUser?.profileImage || currentUser?.profile_image || '';
    if (image && headerProfileImage) {
        headerProfileImage.src = image;
        headerProfileImage.style.display = 'block';
        if (headerProfilePlaceholder) headerProfilePlaceholder.style.display = 'none';
    } else {
        if (headerProfileImage) {
            headerProfileImage.removeAttribute('src');
            headerProfileImage.style.display = 'none';
        }
        if (headerProfilePlaceholder) headerProfilePlaceholder.style.display = 'grid';
    }
}

function showLoginView() {
    showLoginForm();
    loginContainer.style.display = 'flex';
    appContainer.style.display = 'none';
    loginContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showAppView() {
    loginContainer.style.display = 'none';
    appContainer.style.display = 'block';

    if (currentUser) {
        userName.textContent = currentUser.username;
        userEmail.textContent = currentUser.email;
    }
    renderProfilePhoto();
    renderNotesFeed();
}

// File Selection & Universal Upload Processing
function handleFilesSelected(fileList) {
    if (!fileList || fileList.length === 0) return;
    if (fileList.length > 10) {
        showNotification('You can upload at most 10 files at a time. Select fewer files and retry.', true);
        return;
    }

    const validFiles = Array.from(fileList).filter(file => {
        if (file.size > 50 * 1024 * 1024) {
            showNotification(`File ${file.name} exceeds 50MB limit`, true);
            return false;
        }
        return true;
    });

    if (validFiles.length === 0) return;

    pendingFiles = validFiles;
    selectedFilesCount.textContent = `${pendingFiles.length} file(s) selected for upload`;
    selectedFilesBar.style.display = 'flex';

    if (!noteTitle.value) {
        noteTitle.value = cleanFilename(pendingFiles[0].name.replace(/\.[^/.]+$/, ""));
    }
}

function clearPendingSelection() {
    pendingFiles = [];
    fileInput.value = '';
    selectedFilesBar.style.display = 'none';
}

async function processFileUploads() {
    if (pendingFiles.length === 0) return;
    if (!authToken || !currentUser || currentUser.isGuest) {
        if (loginRequirementMessage) {
            loginRequirementMessage.textContent = 'Sign in to upload and manage your own documents.';
            loginRequirementMessage.hidden = false;
        }
        showLoginView();
        return;
    }

    const edLevel = educationLevel.value;
    const clsLevel = edLevel.startsWith('Class ') ? edLevel : (classLevelGroup.style.display !== 'none' ? classLevel.value : 'N/A');
    const stm = streamGroup.style.display !== 'none' ? streamSelect.value : 'N/A';
    
    let brnch = branchGroup.style.display !== 'none' ? branchSelect.value : 'General';
    let isCustBranch = false;
    if (brnch === 'Other Branch') {
        brnch = customBranchInput.value.trim() || 'Custom Branch';
        isCustBranch = true;
    }

    let sbj = noteSubject.value;
    let isCustSubject = false;
    if (sbj === '+ Add Custom Subject...') {
        sbj = customSubjectInput.value.trim() || 'Custom Subject';
        isCustSubject = true;
    }

    const title = cleanFilename(noteTitle.value.trim() || pendingFiles[0].name);
    const category = noteCategory.value;
    const year = noteYear ? noteYear.value : 'N/A';
    const semester = noteSemester ? noteSemester.value : 'All Semesters';
    const description = noteDescription.value.trim();
    const tags = noteTags ? noteTags.value.trim() : '';
    const acadYear = academicYear ? academicYear.value.trim() : '2025-2026';

    progressContainer.style.display = 'block';
    progressBar.style.width = '10%';
    progressText.textContent = 'Uploading notes to Cloud Storage (Cloudinary & MongoDB)...';

    const formData = new FormData();
    formData.append('title', title);
    formData.append('educationLevel', edLevel);
    formData.append('classLevel', clsLevel);
    formData.append('stream', stm);
    formData.append('course', getCourseLabel(edLevel, clsLevel, stm));
    formData.append('branch', brnch);
    formData.append('year', year);
    formData.append('semester', semester);
    formData.append('subject', sbj);
    formData.append('category', category);
    formData.append('description', description);
    formData.append('tags', tags);
    formData.append('academicYear', acadYear);
    formData.append('isCustomSubject', isCustSubject);
    formData.append('isCustomBranch', isCustBranch);

    pendingFiles.forEach(file => formData.append('files', file));

    try {
        const xhr = new XMLHttpRequest();
        xhr.timeout = 120000;
        xhr.upload.addEventListener('progress', (e) => {
            if (e.lengthComputable) {
                const percent = Math.round((e.loaded / e.total) * 100);
                progressBar.style.width = percent + '%';
                progressText.textContent = `Uploading notes... ${percent}%`;
            }
        });

        xhr.addEventListener('load', () => {
            progressContainer.style.display = 'none';
            if (xhr.status === 201 || xhr.status === 200) {
                const uploadedCount = pendingFiles.length || 1;
                clearPendingSelection();
                resetUploadForm();
                showNotification(`✅ ${uploadedCount} note file(s) uploaded successfully!`);
                switchNavTab('feed');
                loadSharedNotesFeed();
            } else {
                console.warn('Backend upload non-200 status:', xhr.status, xhr.responseText);
                let message = `Upload failed (HTTP ${xhr.status}). Check backend storage settings and retry.`;
                try { message = JSON.parse(xhr.responseText).message || message; } catch (_) {}
                showNotification(message, true);
            }
        });

        xhr.addEventListener('error', (err) => {
            console.error('XHR upload error:', err);
            progressContainer.style.display = 'none';
            showNotification('Upload failed. Check your connection, sign-in, and backend storage configuration, then retry.', true);
        });

        xhr.addEventListener('timeout', () => {
            progressContainer.style.display = 'none';
            showNotification('Upload timed out. Check your connection and try again.', true);
        });

        xhr.open('POST', `${API_BASE_URL}/files/upload`);
        if (authToken) xhr.setRequestHeader('Authorization', `Bearer ${authToken}`);
        xhr.send(formData);
    } catch (err) {
        console.error('Backend upload exception:', err);
        progressContainer.style.display = 'none';
        showNotification('Upload failed. Check your connection, sign-in, and backend storage configuration, then retry.', true);
    }
}

function resetUploadForm() {
    noteTitle.value = '';
    noteDescription.value = '';
    if (customSubjectInput) customSubjectInput.value = '';
    if (customBranchInput) customBranchInput.value = '';
}

// Fetch Shared Notes Feed Across Platform
async function loadSharedNotesFeed() {
    updateConnectionStatus('connecting', 'Connecting to MyNotes Server...');

    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/files`);
        if (response.ok) {
            const data = await response.json();
            if (!Array.isArray(data.files)) throw new Error(data.message || 'Invalid notes response');
            notesFeed = data.files.map(file => ({
                id: file.id || file._id,
                title: cleanFilename(file.title || file.name),
                name: cleanFilename(file.name),
                type: file.type || getFileTypeCategory(file.mimetype, file.name),
                size: file.size,
                educationLevel: file.educationLevel || 'Engineering',
                classLevel: file.classLevel || 'N/A',
                stream: file.stream || 'N/A',
                branch: file.branch || file.course || 'Computer Science Engineering',
                course: file.course || 'B.Tech',
                year: file.year || 'N/A',
                academicYear: file.academicYear || '',
                semester: file.semester || 'Sem 1',
                subject: file.subject || 'General',
                category: file.category || 'Class Notes',
                description: file.description || '',
                tags: file.tags || [],
                uploader: file.uploader || 'Student',
                uploaderId: file.uploaderId || file.userId,
                resourceKind: file.resourceKind === 'external' || (!file.cloudinaryId && !file.filename && (file.type === 'link' || (file.type === 'video' && /^https?:\/\//i.test(file.url || '')))) ? 'external' : 'file',
                resourceUrl: file.resourceUrl || ((!file.cloudinaryId && !file.filename && ['video', 'link'].includes(file.type)) ? file.url : ''),
                downloadCount: file.downloadCount || file.download_count || 0,
                content: file.url || `${API_BASE_URL}/files/${file.id || file._id}/download`,
                url: file.url || `${API_BASE_URL}/files/${file.id || file._id}/download`,
                uploadDate: file.uploadDate ? new Date(file.uploadDate).toLocaleDateString() : 'Recent'
            }));
            updateConnectionStatus('connected', 'Cloud Database Active (MongoDB Atlas & Cloudinary)');
            renderNotesFeed();
            checkSharedNoteQueryParam();
            return;
        }
    } catch (err) {
        console.warn('Express API connect error:', err.message);
    }

    updateConnectionStatus('disconnected', 'Backend unavailable or timed out. Check API deployment and URL.');
    renderNotesFeed();
    checkSharedNoteQueryParam();
}

// Render Main Feed with Multi-Criteria Filters & Sorting
function renderNotesFeed() {
    if (!filesGrid) return;
    filesGrid.innerHTML = '';

    const filtered = notesFeed.filter(note => {
        const q = activeSearchQuery;
        const matchesSearch = !q || (
            (note.title && note.title.toLowerCase().includes(q)) ||
            (note.name && note.name.toLowerCase().includes(q)) ||
            (note.subject && note.subject.toLowerCase().includes(q)) ||
            (note.course && note.course.toLowerCase().includes(q)) ||
            (note.uploader && note.uploader.toLowerCase().includes(q)) ||
            (note.branch && note.branch.toLowerCase().includes(q)) ||
            (note.stream && note.stream.toLowerCase().includes(q)) ||
            (note.classLevel && note.classLevel.toLowerCase().includes(q)) ||
            (note.educationLevel && note.educationLevel.toLowerCase().includes(q)) ||
            (note.category && note.category.toLowerCase().includes(q)) ||
            (note.description && note.description.toLowerCase().includes(q))
        );

        const matchesFormat = (activeFormatFilter === 'all') || (note.type === activeFormatFilter);
        const matchesEducation = (activeEducationFilter === 'all') || (note.educationLevel === activeEducationFilter) || (note.classLevel === activeEducationFilter);
        const matchesBranch = (activeBranchFilter === 'all') || (note.branch === activeBranchFilter);
        const matchesSemester = (activeSemesterFilter === 'all') || (note.semester === activeSemesterFilter);
        const matchesCategory = (activeCategoryFilter === 'all') || (note.category === activeCategoryFilter);

        return matchesSearch && matchesFormat && matchesEducation && matchesBranch && matchesSemester && matchesCategory;
    });

    filtered.sort((a, b) => {
        if (activeSort === 'downloads') return (b.downloadCount || 0) - (a.downloadCount || 0);
        if (activeSort === 'title') return (a.title || a.name).localeCompare(b.title || b.name);
        if (activeSort === 'oldest') return new Date(a.uploadDate || 0) - new Date(b.uploadDate || 0);
        return 0; // Default newest
    });

    if (notesCount) notesCount.textContent = filtered.length;

    if (filtered.length === 0) {
        filesGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-book-open"></i>
                <h3>No notes found matching your filter criteria</h3>
                <p>Try clearing active filters or searching for different keywords.</p>
            </div>
        `;
        return;
    }

    filtered.forEach((note, idx) => {
        const card = createNoteCardElement(note);
        card.style.animationDelay = `${Math.min(idx * 0.04, 0.3)}s`;
        filesGrid.appendChild(card);
    });
}

// Render Saved Notes (Bookmarks)
function renderSavedNotesFeed() {
    if (!filesGrid) return;
    filesGrid.innerHTML = '';

    const savedNotes = notesFeed.filter(n => bookmarkedIds.includes(n.id));
    if (notesCount) notesCount.textContent = savedNotes.length;

    if (savedNotes.length === 0) {
        filesGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bookmark"></i>
                <h3>No Saved Notes Yet</h3>
                <p>Click the bookmark icon on any note card to save it to your personal study collection!</p>
            </div>
        `;
        return;
    }

    savedNotes.forEach((note, idx) => {
        const card = createNoteCardElement(note);
        card.style.animationDelay = `${Math.min(idx * 0.04, 0.3)}s`;
        filesGrid.appendChild(card);
    });
}

// Build Rich Note Card Component
function canEditNote(note) {
    if (!note || !currentUser || currentUser.isGuest) return false;
    if (currentUser.role === 'admin') return true;
    const ownerId = note.uploaderId || note.userId;
    return Boolean(ownerId && currentUser.id && String(ownerId) === String(currentUser.id));
}

function attachUploaderAvatar(container, uploaderId) {
    const avatar = container?.querySelector('.uploader-avatar');
    const userId = String(uploaderId || '');
    if (!avatar || !userId || userId === 'anonymous' || !authToken) return;
    avatar.dataset.uploaderId = userId;
    if (uploaderAvatarCache.has(userId)) {
        const cachedUrl = uploaderAvatarCache.get(userId);
        if (cachedUrl) showUploaderAvatar(avatar, cachedUrl);
        return;
    }
    if ('IntersectionObserver' in window) {
        if (!uploaderAvatarObserver) {
            uploaderAvatarObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    uploaderAvatarObserver.unobserve(entry.target);
                    fetchUploaderAvatar(entry.target);
                });
            }, { rootMargin: '120px' });
        }
        uploaderAvatarObserver.observe(avatar);
        return;
    }
    fetchUploaderAvatar(avatar);
}

function fetchUploaderAvatar(avatar) {
    const userId = avatar?.dataset.uploaderId;
    if (!userId || !authToken || uploaderAvatarCache.has(userId)) return;
    if (pendingUploaderAvatarRequests.has(userId)) return;
    pendingUploaderAvatarRequests.add(userId);
    const token = authToken;
    fetchWithTimeout(`${API_BASE_URL}/users/${encodeURIComponent(userId)}/avatar`, {
        headers: { Authorization: `Bearer ${token}` }
    }).then(async response => {
        if (!response.ok) throw new Error('Profile photo unavailable');
        const image = await response.blob();
        if (!/^image\/(png|jpeg|webp|gif)$/.test(image.type) || image.size > 1024 * 1024) throw new Error('Invalid profile photo');
        const objectUrl = URL.createObjectURL(image);
        uploaderAvatarCache.set(userId, objectUrl);
        document.querySelectorAll('.uploader-avatar').forEach(img => {
            if (img.dataset.uploaderId === userId) showUploaderAvatar(img, objectUrl);
        });
    }).catch(() => {
        uploaderAvatarCache.set(userId, null);
    }).finally(() => pendingUploaderAvatarRequests.delete(userId));
}

function showUploaderAvatar(image, objectUrl) {
    image.src = objectUrl;
    image.hidden = false;
    const fallback = image.parentElement?.querySelector('i');
    if (fallback) fallback.hidden = true;
}

function createNoteCardElement(note) {
    const card = document.createElement('div');
    card.className = 'file-card';

    const fileIconClass = getFileIcon(note.type);
    const formattedSize = formatBytes(note.size);
    const isBookmarked = bookmarkedIds.includes(note.id);
    const isExternal = note.resourceKind === 'external';
    const isWebsite = isExternal && note.type === 'link';
    const socialInfo = isExternal ? getSocialVideoInfo(note.resourceUrl || note.url) : null;
    let externalSourceLabel = socialInfo?.platform || 'Website';
    if (isWebsite) {
        try { externalSourceLabel = new URL(safeExternalUrl(note.resourceUrl || note.url)).hostname.replace(/^www\./, ''); } catch (_) {}
    }
    const courseContext = [...new Set([
        note.course,
        note.classLevel !== 'N/A' ? note.classLevel : note.branch,
        note.stream !== 'N/A' ? note.stream : '',
        note.year !== 'N/A' ? note.year : '',
        note.semester !== 'All Semesters' ? note.semester : '',
        note.subject
    ].filter(value => value && !['General', 'N/A'].includes(value)))].join(' · ');

    const levelBadge = note.educationLevel === 'School' ? (note.classLevel || 'School') : (note.branch || note.educationLevel || 'General');

    card.innerHTML = `
        <div class="file-card-top">
            <div class="file-card-header">
                <div class="file-type-icon ${escapeHTML(note.type)}">
                    <i class="${fileIconClass}"></i>
                </div>
                <div class="file-title-block">
                    <div class="note-title" title="${escapeHTML(note.title)}">${escapeHTML(note.title)}</div>
                    <div class="original-filename"><i class="fas ${isExternal ? (isWebsite ? 'fa-globe' : 'fa-photo-film') : 'fa-paperclip'}"></i> ${escapeHTML(isExternal ? `${externalSourceLabel} · ${isWebsite ? 'Website' : 'Video'}` : note.name)}</div>
                </div>
            </div>

            <div class="note-badges">
                <span class="badge badge-subject">${escapeHTML(note.subject || 'General')}</span>
                <span class="badge badge-course">${escapeHTML(levelBadge)}</span>
                ${note.semester && note.semester !== 'All Semesters' ? `<span class="badge badge-semester">${escapeHTML(note.semester)}</span>` : ''}
                ${!isExternal ? `<span class="badge badge-size">${formattedSize}</span>` : `<span class="badge badge-resource">${note.type === 'video' ? 'Video lesson' : 'Website resource'}</span>`}
            </div>

            ${courseContext ? `<div class="course-context"><i class="fas fa-graduation-cap"></i><span>${escapeHTML(courseContext)}</span></div>` : ''}

            ${note.description ? `<p class="note-description">${escapeHTML(note.description)}</p>` : ''}

            <div class="file-card-meta">
                <span class="uploader-info"><span class="uploader-avatar-wrap"><i class="fas fa-user-circle"></i><img class="uploader-avatar" alt="" loading="lazy"></span><span class="uploader-name">${escapeHTML(note.uploader || 'Student')}</span></span>
                <span class="download-stat"><i class="fas fa-download"></i> ${note.downloadCount || 0} downloads</span>
            </div>
        </div>

        <div class="file-card-actions">
            ${isWebsite ? `<a class="btn btn-outline external-open-btn" href="${escapeHTML(safeExternalUrl(note.resourceUrl || note.url))}" target="_blank" rel="noopener noreferrer"><i class="fas fa-arrow-up-right-from-square"></i> Open Website</a>` : `
            <button type="button" class="btn btn-outline preview-btn">
                <i class="fas ${note.type === 'video' ? 'fa-play' : 'fa-eye'}"></i> ${note.type === 'video' ? 'Watch' : 'Preview'}
            </button>`}
            ${!isExternal ? `<button type="button" class="btn btn-primary download-btn"><i class="fas fa-download"></i> Download</button>` : ''}
            ${canEditNote(note) ? `
            <button type="button" class="btn btn-outline edit-note-btn" title="Edit your note details" aria-label="Edit note">
                <i class="fas fa-edit"></i> <span>Edit</span>
            </button>` : ''}
            ${canEditNote(note) ? `
            <button type="button" class="btn btn-danger-outline delete-btn" title="Delete your note">
                <i class="fas fa-trash"></i>
            </button>` : ''}
            <button type="button" class="btn btn-outline bookmark-btn ${isBookmarked ? 'active' : ''}" title="Save Note">
                <i class="fas fa-bookmark"></i>
            </button>
            <button type="button" class="btn btn-outline share-btn" title="Share with friends">
                <i class="fas fa-share-alt"></i>
            </button>
            <button type="button" class="btn btn-outline report-btn" title="Report Note" style="color: var(--warning);">
                <i class="fas fa-flag"></i>
            </button>
        </div>
    `;

    if (isExternal && note.type === 'video') {
        const sourceUrl = safeExternalUrl(note.resourceUrl || note.url);
        const videoInfo = getSocialVideoInfo(sourceUrl);
        const preview = document.createElement('div');
        preview.className = `social-video-preview ${videoInfo.platform ? `provider-${videoInfo.platform.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : ''}`;
        if (videoInfo.embedUrl || isDirectVideoUrl(sourceUrl)) {
            if (videoInfo.thumbnailUrl) {
                const thumbnail = document.createElement('img');
                thumbnail.src = videoInfo.thumbnailUrl;
                thumbnail.alt = `${videoInfo.platform} video thumbnail`;
                thumbnail.loading = 'lazy';
                thumbnail.onerror = () => thumbnail.remove();
                preview.appendChild(thumbnail);
            }
            const playButton = document.createElement('button');
            playButton.type = 'button';
            playButton.className = 'social-video-play';
            playButton.setAttribute('aria-label', `Play ${videoInfo.platform || 'video'}`);
            playButton.innerHTML = `<i class="fas fa-play"></i><span>${escapeHTML(videoInfo.platform || 'Play video')}</span>`;
            playButton.addEventListener('click', () => mountSocialPlayer(preview, note, sourceUrl, videoInfo));
            preview.appendChild(playButton);
        } else {
            const fallback = document.createElement('a');
            fallback.href = sourceUrl || '#';
            fallback.target = '_blank';
            fallback.rel = 'noopener noreferrer';
            fallback.className = 'social-video-fallback';
            fallback.innerHTML = `<i class="fas fa-circle-play"></i><span>${escapeHTML(videoInfo.platform || 'Video')}<small>Tap to open video</small></span>`;
            preview.appendChild(fallback);
        }
        card.querySelector('.file-card-top')?.insertBefore(preview, card.querySelector('.note-badges'));
    }

    const previewBtn = card.querySelector('.preview-btn');
    const avatarUserId = note.uploaderId || note.userId;
    if (avatarUserId) attachUploaderAvatar(card, avatarUserId);
    if (previewBtn) previewBtn.addEventListener('click', () => openNotePreview(note));
    const downloadBtn = card.querySelector('.download-btn');
    if (downloadBtn) downloadBtn.addEventListener('click', () => downloadNoteFile(note));
    
    const editBtn = card.querySelector('.edit-note-btn');
    if (editBtn) editBtn.addEventListener('click', () => openEditNoteModal(note));

    const deleteBtn = card.querySelector('.delete-btn');
    if (deleteBtn) deleteBtn.addEventListener('click', () => promptNoteDeletion(note.id));

    card.querySelector('.bookmark-btn').addEventListener('click', () => toggleBookmarkNote(note));
    card.querySelector('.share-btn').addEventListener('click', () => shareNoteLink(note));
    card.querySelector('.report-btn').addEventListener('click', () => openReportModal(note));

    return card;
}

// Render School Notes Directory (Class 1 to Class 12)
function renderSchoolDirectory() {
    if (!schoolClassCardsGrid) return;
    schoolClassCardsGrid.innerHTML = '';

    const classes = [
        'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
        'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
        'Class 11 (Science)', 'Class 11 (Commerce)', 'Class 11 (Arts)',
        'Class 12 (Science)', 'Class 12 (Commerce)', 'Class 12 (Arts)'
    ];

    classes.forEach(clsName => {
        const baseClass = clsName.split(' ')[0] + ' ' + clsName.split(' ')[1];
        const count = notesFeed.filter(n => (n.classLevel === baseClass || n.educationLevel === baseClass)).length;

        const card = document.createElement('div');
        card.className = 'directory-card';
        card.innerHTML = `
            <div class="directory-card-header">
                <div class="directory-card-icon"><i class="fas fa-graduation-cap"></i></div>
                <div>
                    <div class="directory-card-title">${clsName}</div>
                    <div class="directory-card-count">${count} Notes Available</div>
                </div>
            </div>
            <button class="btn btn-outline btn-sm btn-block" style="margin-top: 10px;">
                Explore ${clsName} Notes
            </button>
        `;

        card.addEventListener('click', () => {
            filterEducationLevel.value = baseClass;
            activeEducationFilter = baseClass;
            updateFilterChips();
            switchNavTab('feed');
        });

        schoolClassCardsGrid.appendChild(card);
    });
}

// Render Engineering Branch Directory
function renderEngineeringDirectory() {
    if (!engineeringBranchCardsGrid) return;
    engineeringBranchCardsGrid.innerHTML = '';

    const branches = [
        'Computer Science Engineering', 'Information Technology', 'Artificial Intelligence & Machine Learning',
        'Data Science', 'Cyber Security', 'Electronics & Communication Engineering', 'Electrical Engineering',
        'Mechanical Engineering', 'Civil Engineering', 'Chemical Engineering', 'Automobile Engineering',
        'Aerospace Engineering', 'Robotics Engineering', 'Biotechnology Engineering'
    ];

    branches.forEach(bName => {
        const count = notesFeed.filter(n => n.branch === bName).length;

        const card = document.createElement('div');
        card.className = 'directory-card';
        card.innerHTML = `
            <div class="directory-card-header">
                <div class="directory-card-icon"><i class="fas fa-microchip"></i></div>
                <div>
                    <div class="directory-card-title">${bName}</div>
                    <div class="directory-card-count">${count} Notes Available</div>
                </div>
            </div>
            <button class="btn btn-outline btn-sm btn-block" style="margin-top: 10px;">
                Browse ${bName}
            </button>
        `;

        card.addEventListener('click', () => {
            filterBranch.value = bName;
            activeBranchFilter = bName;
            updateFilterChips();
            switchNavTab('feed');
        });

        engineeringBranchCardsGrid.appendChild(card);
    });
}

// Render Subjects Catalog Index
function renderSubjectsCatalog() {
    if (!subjectsCatalogGrid) return;
    subjectsCatalogGrid.innerHTML = '';

    const subjectsMap = {};
    notesFeed.forEach(n => {
        const s = n.subject || 'General';
        subjectsMap[s] = (subjectsMap[s] || 0) + 1;
    });

    const subjectsList = Object.keys(subjectsMap).sort();
    if (subjectsList.length === 0) {
        subjectsCatalogGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No subjects cataloged yet. Be the first to upload notes!</p>';
        return;
    }

    subjectsList.forEach(sName => {
        const card = document.createElement('div');
        card.className = 'directory-card';
        card.innerHTML = `
            <div class="directory-card-header">
                <div class="directory-card-icon"><i class="fas fa-book"></i></div>
                <div>
                    <div class="directory-card-title">${escapeHTML(sName)}</div>
                    <div class="directory-card-count">${subjectsMap[sName]} Notes</div>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            activeSearchQuery = sName.toLowerCase();
            if (searchInput) searchInput.value = sName;
            updateFilterChips();
            switchNavTab('feed');
        });

        subjectsCatalogGrid.appendChild(card);
    });
}

// Bookmarks System Manager
function toggleBookmarkNote(note) {
    const idx = bookmarkedIds.indexOf(note.id);
    if (idx !== -1) {
        bookmarkedIds.splice(idx, 1);
        showNotification('Removed from Saved Notes');
    } else {
        bookmarkedIds.push(note.id);
        showNotification('Saved to your study collection!');
    }
    localStorage.setItem('bookmarkedNotes', JSON.stringify(bookmarkedIds));
    updateSavedNotesCounter();

    if (activeView === 'saved') {
        renderSavedNotesFeed();
    } else {
        renderNotesFeed();
    }
}

function updateSavedNotesCounter() {
    if (savedCount) savedCount.textContent = bookmarkedIds.length;
}

// Filter Chips Manager
function updateFilterChips() {
    if (!activeFilterChipsBar || !chipsContainer) return;
    chipsContainer.innerHTML = '';

    const chips = [];
    if (activeFormatFilter !== 'all') chips.push({ label: `Format: ${activeFormatFilter.toUpperCase()}`, type: 'format' });
    if (activeEducationFilter !== 'all') chips.push({ label: `Level: ${activeEducationFilter}`, type: 'education' });
    if (activeBranchFilter !== 'all') chips.push({ label: `Branch: ${activeBranchFilter}`, type: 'branch' });
    if (activeSemesterFilter !== 'all') chips.push({ label: `Semester: ${activeSemesterFilter}`, type: 'semester' });
    if (activeCategoryFilter !== 'all') chips.push({ label: `Category: ${activeCategoryFilter}`, type: 'category' });
    if (activeSearchQuery) chips.push({ label: `Search: "${activeSearchQuery}"`, type: 'search' });

    if (chips.length === 0) {
        activeFilterChipsBar.style.display = 'none';
        return;
    }

    activeFilterChipsBar.style.display = 'flex';
    chips.forEach(c => {
        const chip = document.createElement('span');
        chip.className = 'filter-chip';
        chip.innerHTML = `${escapeHTML(c.label)} <i class="fas fa-times chip-remove"></i>`;
        chip.querySelector('.chip-remove').addEventListener('click', () => removeSingleFilter(c.type));
        chipsContainer.appendChild(chip);
    });
}

function removeSingleFilter(type) {
    if (type === 'format') {
        activeFormatFilter = 'all';
        typeFilterButtons.forEach(b => b.classList.remove('active'));
        typeFilterButtons[0].classList.add('active');
    }
    if (type === 'education') { activeEducationFilter = 'all'; if (filterEducationLevel) filterEducationLevel.value = 'all'; }
    if (type === 'branch') { activeBranchFilter = 'all'; if (filterBranch) filterBranch.value = 'all'; }
    if (type === 'semester') { activeSemesterFilter = 'all'; if (filterSemester) filterSemester.value = 'all'; }
    if (type === 'category') { activeCategoryFilter = 'all'; if (filterCategory) filterCategory.value = 'all'; }
    if (type === 'search') { activeSearchQuery = ''; if (searchInput) searchInput.value = ''; }

    updateFilterChips();
    renderNotesFeed();
}

function resetAllFilters() {
    activeFormatFilter = 'all';
    activeEducationFilter = 'all';
    activeBranchFilter = 'all';
    activeSemesterFilter = 'all';
    activeCategoryFilter = 'all';
    activeSearchQuery = '';
    activeSort = 'newest';

    typeFilterButtons.forEach(b => b.classList.remove('active'));
    if (typeFilterButtons[0]) typeFilterButtons[0].classList.add('active');
    if (filterEducationLevel) filterEducationLevel.value = 'all';
    if (filterBranch) filterBranch.value = 'all';
    if (filterSemester) filterSemester.value = 'all';
    if (filterCategory) filterCategory.value = 'all';
    if (sortBySelect) sortBySelect.value = 'newest';
    if (searchInput) searchInput.value = '';

    updateFilterChips();
    renderNotesFeed();
}

// Universal File Previews
async function openNotePreview(note) {
    if (!authToken || !currentUser || currentUser.isGuest) {
        pendingPreviewNote = note;
        if (loginRequirementMessage) {
            loginRequirementMessage.textContent = 'Sign in or create a free account to preview study documents. Your note will open automatically after login.';
            loginRequirementMessage.hidden = false;
        }
        showLoginView();
        return;
    }
    activePreviewNote = note;
    previewTitle.innerHTML = `<i class="${getFileIcon(note.type)}"></i> Preview: ${escapeHTML(note.title)}`;
    
    const viewUrl = `${API_BASE_URL}/files/${note.id}/view`;
    const isExternal = note.resourceKind === 'external';
    let directUrl = isExternal ? safeExternalUrl(note.resourceUrl || note.url) : (note.url || note.content || viewUrl);
    if (isExternal && !directUrl) {
        showNotification('This resource has an invalid source URL. Ask an admin to update it.', true);
        return;
    }

    if (directUrl.includes('/image/upload/') && note.type === 'pdf') {
        directUrl = directUrl.replace('/image/upload/', '/raw/upload/');
    }

    const actionHeader = `
        <div class="preview-action-bar" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 16px; margin-bottom: 12px; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div style="font-size: 13px; color: var(--text-secondary);">
                <strong>${isExternal ? 'Resource' : 'Format'}:</strong> ${escapeHTML(note.type ? note.type.toUpperCase() : 'DOC')}${isExternal ? '' : ` | <strong>Size:</strong> ${formatBytes(note.size)}`}
            </div>
            <div style="display: flex; gap: 8px;">
                <a href="${escapeHTML(isExternal ? directUrl : viewUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                    <i class="fas fa-external-link-alt"></i> ${isExternal ? 'Open Source' : 'Open Fullscreen'}
                </a>
                ${isExternal ? '' : `<button type="button" class="btn btn-primary btn-sm" id="modalHeaderDownloadBtn">
                    <i class="fas fa-download"></i> Download Note
                </button>`}
            </div>
        </div>
        <div id="previewContainer"></div>
    `;

    previewBody.innerHTML = actionHeader;
    const modalHeaderDownloadBtn = previewBody.querySelector('#modalHeaderDownloadBtn');
    if (modalHeaderDownloadBtn) {
        modalHeaderDownloadBtn.addEventListener('click', () => downloadNoteFile(note));
    }

    const previewContainer = previewBody.querySelector('#previewContainer');
    previewContainer.innerHTML = '<div style="text-align:center; padding: 50px;"><i class="fas fa-spinner fa-spin" style="font-size: 36px; color: var(--primary);"></i><p style="margin-top: 14px; font-weight: 600;">Loading note document preview...</p></div>';
    previewModal.classList.add('active');
    if (modalDownloadBtn) modalDownloadBtn.style.display = isExternal ? 'none' : '';

    if (isExternal) {
        renderExternalResourcePreview(note, previewContainer, directUrl);
        return;
    }

    if (note.type === 'video') {
        previewContainer.replaceChildren();
        const embedUrl = getVideoEmbedUrl(directUrl);
        const playableUrl = safeExternalUrl(directUrl) || viewUrl;
        const videoContainer = document.createElement('div');
        videoContainer.className = 'external-preview-card';
        const heading = document.createElement('h3');
        heading.textContent = note.title || note.name || 'Video lesson';
        videoContainer.appendChild(heading);
        if (embedUrl) {
            const frame = document.createElement('iframe');
            frame.src = embedUrl;
            frame.title = `${note.title || 'Video'} player`;
            frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            frame.allowFullscreen = true;
            frame.referrerPolicy = 'strict-origin-when-cross-origin';
            frame.className = 'external-video-frame';
            videoContainer.appendChild(frame);
        } else if (isDirectVideoUrl(playableUrl)) {
            const player = document.createElement('video');
            player.src = playableUrl;
            player.controls = true;
            player.playsInline = true;
            player.preload = 'metadata';
            player.className = 'external-video-frame';
            videoContainer.appendChild(player);
        } else {
            const helper = document.createElement('p');
            helper.textContent = 'This video cannot play inline. Use Open Fullscreen or download the file.';
            videoContainer.appendChild(helper);
        }
        previewContainer.appendChild(videoContainer);
        return;
    }

    // 1. Image Preview
    if (note.type === 'img') {
        previewContainer.innerHTML = '';
        const img = document.createElement('img');
        img.src = viewUrl;
        img.onerror = () => { img.src = directUrl; };
        img.alt = note.title;
        img.style.maxWidth = '100%';
        img.style.maxHeight = '520px';
        img.style.objectFit = 'contain';
        img.style.borderRadius = '8px';
        img.style.display = 'block';
        img.style.margin = '0 auto';
        previewContainer.appendChild(img);
        return;
    }

    // 2. PDF Document Preview
    if (note.type === 'pdf') {
        previewContainer.innerHTML = '';

        const pdfCard = document.createElement('div');
        pdfCard.style.display = 'flex';
        pdfCard.style.flexDirection = 'column';
        pdfCard.style.gap = '10px';

        // The public URL for Google Docs Viewer MUST be the backend proxy URL (publicly accessible)
        // Never use Cloudinary direct URL as it may be dead/unreachable
        // The frontend and API are deployed on separate origins. Give Google Viewer the
        // actual public API URL, not a /api path under the static frontend domain.
        const fullPublicViewUrl = viewUrl;

        // PDF Footer Builder
        function createPdfFooter() {
            const pdfFooter = document.createElement('div');
            pdfFooter.className = 'glass-card';
            pdfFooter.style.padding = '10px 16px';
            pdfFooter.style.display = 'flex';
            pdfFooter.style.justifyContent = 'space-between';
            pdfFooter.style.alignItems = 'center';
            pdfFooter.style.flexWrap = 'wrap';
            pdfFooter.style.gap = '10px';
            pdfFooter.innerHTML = `
                <div style="font-size: 13px; color: var(--text-secondary);">
                    <i class="fas fa-file-pdf" style="color: var(--danger);"></i> <strong>${escapeHTML(note.title)}</strong> (.PDF Document)
                </div>
                <div style="display: flex; gap: 8px;">
                    <a href="${viewUrl}" target="_blank" class="btn btn-outline btn-sm">
                        <i class="fas fa-external-link-alt"></i> Open in New Tab
                    </a>
                    <button type="button" class="btn btn-primary btn-sm pdf-footer-dl-btn">
                        <i class="fas fa-download"></i> Download PDF
                    </button>
                </div>
            `;
            pdfFooter.querySelector('.pdf-footer-dl-btn').addEventListener('click', () => downloadNoteFile(note));
            return pdfFooter;
        }

        // Show error state when file is unavailable
        function showFileUnavailable(reason = 'This document is not accessible from cloud storage. Re-upload it or check the backend storage settings.') {
            pdfCard.innerHTML = '';
            const errorBox = document.createElement('div');
            errorBox.style.textAlign = 'center';
            errorBox.style.padding = '60px 20px';
            errorBox.style.background = 'rgba(0,0,0,0.03)';
            errorBox.style.borderRadius = '8px';
            errorBox.innerHTML = `
                <i class="fas fa-exclamation-triangle" style="font-size: 48px; color: var(--warning); margin-bottom: 16px;"></i>
                <h3 style="margin-bottom: 8px;">PDF File Unavailable</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">${escapeHTML(reason)}</p>
                <button type="button" class="btn btn-primary" id="tryDownloadAnywayBtn">
                    <i class="fas fa-download"></i> Try Download Anyway
                </button>
            `;
            errorBox.querySelector('#tryDownloadAnywayBtn').addEventListener('click', () => downloadNoteFile(note));
            pdfCard.appendChild(errorBox);
            pdfCard.appendChild(createPdfFooter());
        }

        // Try to render via blob first (most reliable for correct Content-Type)
        let blobSuccess = false;
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 45000);
            const res = await fetch(viewUrl, { signal: controller.signal });
            clearTimeout(timeoutId);

            if (res.ok) {
                const blob = await res.blob();
                const pdfHeader = await blob.slice(0, 1024).text();
                const isPdf = /%PDF-\d\.\d/.test(pdfHeader);
                if (blob.size > 4 && isPdf) {
                    const pdfBlob = new Blob([blob], { type: 'application/pdf' });
                    const blobUrl = URL.createObjectURL(pdfBlob);

                    const iframe = document.createElement('iframe');
                    iframe.style.width = '100%';
                    iframe.style.height = '520px';
                    iframe.style.border = 'none';
                    iframe.style.borderRadius = '8px';
                    iframe.style.background = '#f5f5f5';
                    iframe.src = blobUrl;

                    pdfCard.appendChild(iframe);
                    blobSuccess = true;
                } else {
                    // Invalid or empty data often means the storage provider returned an error page
                    showFileUnavailable();
                    previewContainer.appendChild(pdfCard);
                    return;
                }
            } else {
                // Surface the API's storage error in the preview instead of sending the user
                // to a broken Cloudinary URL.
                const errorText = await res.text();
                let reason = errorText;
                try { reason = JSON.parse(errorText).message || errorText; } catch (_) {}
                showFileUnavailable(reason || `Preview request failed (HTTP ${res.status}).`);
                previewContainer.appendChild(pdfCard);
                return;
            }
        } catch (e) {
            console.warn('PDF blob fetch warning:', e.message);
        }

        // If blob fetch failed completely (network error/timeout), try Google Docs Viewer with backend URL
        if (!blobSuccess) {
            // Use the backend's own public URL (not Cloudinary's dead URL)
            const googleViewerUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(fullPublicViewUrl)}&embedded=true`;

            const gIframe = document.createElement('iframe');
            gIframe.src = googleViewerUrl;
            gIframe.style.width = '100%';
            gIframe.style.height = '520px';
            gIframe.style.border = 'none';
            gIframe.style.borderRadius = '8px';
            gIframe.style.background = '#f5f5f5';
            pdfCard.appendChild(gIframe);

            // If Google Docs Viewer also fails after 8 seconds, show unavailable message
            setTimeout(() => {
                try {
                    const gDoc = gIframe.contentDocument || gIframe.contentWindow?.document;
                    const gText = gDoc?.body?.innerText || '';
                    if (gText.includes('No preview') || gText.includes('Unable')) {
                        showFileUnavailable();
                    }
                } catch (e) { /* cross-origin, can't check */ }
            }, 8000);
        }

        pdfCard.appendChild(createPdfFooter());
        previewContainer.appendChild(pdfCard);
        return;
    }

    // 3. Text Notes Preview
    if (note.type === 'txt') {
        try {
            const res = await fetch(viewUrl);
            if (res.ok) {
                const text = await res.text();
                previewContainer.innerHTML = '';
                const box = document.createElement('pre');
                box.className = 'preview-text-box';
                box.style.maxHeight = '500px';
                box.style.overflowY = 'auto';
                box.style.padding = '16px';
                box.style.background = 'rgba(0,0,0,0.03)';
                box.style.borderRadius = '8px';
                box.style.whiteSpace = 'pre-wrap';
                box.style.wordBreak = 'break-word';
                box.textContent = text;
                previewContainer.appendChild(box);
                return;
            }
        } catch (e) {}
    }

    // 4. Word / PowerPoint / Excel / Office Documents
    if (['doc', 'ppt', 'xls'].includes(note.type)) {
        previewContainer.innerHTML = '';
        
        const wrapper = document.createElement('div');
        wrapper.style.display = 'flex';
        wrapper.style.flexDirection = 'column';
        wrapper.style.gap = '14px';

        const embedUrl = (directUrl.startsWith('http://') || directUrl.startsWith('https://')) ? directUrl : (window.location.origin + viewUrl);
        const docsViewerUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(embedUrl)}&embedded=true`;

        const iframe = document.createElement('iframe');
        iframe.src = docsViewerUrl;
        iframe.style.width = '100%';
        iframe.style.height = '440px';
        iframe.style.border = 'none';
        iframe.style.borderRadius = '8px';
        wrapper.appendChild(iframe);

        // Fallback helper info card in case viewer has "No preview available"
        const noticeBox = document.createElement('div');
        noticeBox.className = 'glass-card';
        noticeBox.style.padding = '12px 18px';
        noticeBox.style.display = 'flex';
        noticeBox.style.justifyContent = 'space-between';
        noticeBox.style.alignItems = 'center';
        noticeBox.style.flexWrap = 'wrap';
        noticeBox.style.gap = '10px';
        noticeBox.innerHTML = `
            <div style="font-size: 13px;">
                <i class="fas fa-info-circle" style="color: var(--primary);"></i> 
                If document preview displays <em>"No preview available"</em> above, open or download directly:
            </div>
            <div style="display: flex; gap: 8px;">
                <a href="${viewUrl}" target="_blank" class="btn btn-outline btn-sm">
                    <i class="fas fa-external-link-alt"></i> Open Document Window
                </a>
                <button type="button" class="btn btn-primary btn-sm" id="modalDocDownloadBtn">
                    <i class="fas fa-download"></i> Download ${escapeHTML(note.type.toUpperCase())}
                </button>
            </div>
        `;
        noticeBox.querySelector('#modalDocDownloadBtn').addEventListener('click', () => downloadNoteFile(note));
        wrapper.appendChild(noticeBox);

        previewContainer.appendChild(wrapper);
        return;
    }

    renderFallbackPreview(note);
}

function renderMissingStoragePreviewCard(note) {
    previewBody.innerHTML = `
        <div class="fallback-preview-card">
            <i class="fas fa-exclamation-triangle" style="color: var(--danger);"></i>
            <h4>Note File Unavailable on Server</h4>
            <p>
                The file <strong>"${escapeHTML(note.name)}"</strong> is currently unavailable on server storage.
            </p>
            <p>
                Please upload a new copy of this document using the <strong>Upload Notes</strong> section above.
            </p>
        </div>
    `;
}

function renderFallbackPreview(note) {
    previewBody.innerHTML = `
        <div class="fallback-preview-card">
            <i class="${getFileIcon(note.type)}"></i>
            <h4>${escapeHTML(note.title)}</h4>
            <p>
                Direct browser preview is not available for document format <strong>${escapeHTML(note.type.toUpperCase())}</strong>.
            </p>
            <p>Click <strong>Download Note</strong> below to open and view the file on your device.</p>
        </div>
    `;
}

// Download Handler
async function downloadNoteFile(note) {
    if (note.resourceKind === 'external') {
        const sourceUrl = safeExternalUrl(note.resourceUrl || note.url);
        if (sourceUrl) window.open(sourceUrl, '_blank', 'noopener,noreferrer');
        else showNotification('This resource has an invalid source URL.', true);
        return;
    }
    note.downloadCount = (note.downloadCount || 0) + 1;
    renderNotesFeed();

    const noteId = note.id;
    const downloadName = note.name || note.title || 'student_note';

    showNotification(`Downloading ${downloadName}...`);

    const downloadUrl = `${API_BASE_URL}/files/${noteId}/download`;

    try {
        const response = await fetch(downloadUrl);
        if (response.ok) {
            const blob = await response.blob();
            if (blob.size > 100) {
                const blobUrl = URL.createObjectURL(blob);

                const a = document.createElement('a');
                a.href = blobUrl;
                a.download = downloadName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                showNotification(`✅ Downloaded ${downloadName}`);
                return;
            }
        }
        let message = `File unavailable (HTTP ${response.status}). Check storage access or re-upload this file.`;
        try { message = (await response.json()).message || message; } catch (_) {}
        showNotification(message, true);
    } catch (err) {
        console.warn('Backend download error:', err.message);
        showNotification('⚠️ Download failed — file may need to be re-uploaded.', true);
    }
}

// Report Note Handler
function openReportModal(note) {
    pendingReportNote = note;
    reportReason.value = 'Wrong Content';
    reportDetails.value = '';
    reportModal.classList.add('active');
}

async function handleReportSubmit(e) {
    e.preventDefault();
    if (!pendingReportNote) return;

    const reason = reportReason.value;
    const details = reportDetails.value.trim();

    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/reports`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
            },
            body: JSON.stringify({
                fileId: pendingReportNote.id,
                fileTitle: pendingReportNote.title,
                reason,
                details
            })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.message || `HTTP ${response.status}`);
        reportModal.classList.remove('active');
        showNotification('Thank you. Your report has been submitted to moderators.');
    } catch (err) {
        showNotification(err.name === 'AbortError' ? 'Report request timed out. Please retry.' : (err.message || 'Report could not be submitted.'), true);
        return;
    }
    pendingReportNote = null;
}

// Share Feature
function shareNoteLink(note) {
    const shareUrl = `${window.location.origin}${window.location.pathname}?note=${encodeURIComponent(note.id)}`;
    const shareData = {
        title: note.title,
        text: `Check out "${note.title}" on ${note.subject} (${note.branch || note.classLevel || 'General'}) - MyNotes:`,
        url: shareUrl
    };

    if (navigator.share) {
        navigator.share(shareData).catch(() => copyToClipboard(shareUrl));
    } else {
        copyToClipboard(shareUrl);
    }
}

function checkSharedNoteQueryParam() {
    const urlParams = new URLSearchParams(window.location.search);
    const sharedNoteId = urlParams.get('note');
    if (sharedNoteId && notesFeed.length > 0) {
        const found = notesFeed.find(n => n.id === sharedNoteId || n._id === sharedNoteId);
        if (found) {
            openNotePreview(found);
            showNotification(`Opened shared note: ${found.title}`);
        }
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Direct note link copied to clipboard!');
    }).catch(() => {
        showNotification('Share link ready!');
    });
}

function appendGuideMessage(role, content, id = '') {
    if (!guideAssistantMessages) return null;
    const bubble = document.createElement('div');
    bubble.className = `guide-message ${role}`;
    if (id) bubble.id = id;
    bubble.textContent = content;
    guideAssistantMessages.appendChild(bubble);
    guideAssistantMessages.scrollTop = guideAssistantMessages.scrollHeight;
    return bubble;
}

function openGuideAssistant() {
    if (!guideAssistant) return;
    guideAssistant.hidden = false;
    guideAssistant.setAttribute('aria-hidden', 'false');
    if (!guideAssistantMessages.children.length) {
        appendGuideMessage('assistant', 'Namaste! Main MyNotes project guide hoon. Upload, course-wise search, document preview, videos, website links, ya admin moderation ke baare mein poochhein.');
    }
    guideAssistantInput?.focus();
}

function closeGuideAssistant() {
    if (!guideAssistant) return;
    guideAssistant.hidden = true;
    guideAssistant.setAttribute('aria-hidden', 'true');
    guideAssistantLauncher?.focus();
}

async function sendGuideQuestion(event, prompt = '') {
    if (event) event.preventDefault();
    const question = String(prompt || guideAssistantInput?.value || '').trim();
    if (!question) return;
    if (guideAssistantInput) guideAssistantInput.value = '';
    appendGuideMessage('user', question);
    guideConversation.push({ role: 'user', content: question.slice(0, 1000) });
    guideConversation = guideConversation.slice(-8);
    const loadingId = `guide-loading-${Date.now()}`;
    appendGuideMessage('assistant', 'Checking the best MyNotes steps…', loadingId);
    const submitButton = guideAssistantForm?.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/assistant/guide`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: guideConversation })
        }, 25000);
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.message || `Guide request failed (HTTP ${response.status}).`);
        const reply = data.reply || 'I could not prepare a reply. Please try a shorter question.';
        document.getElementById(loadingId)?.remove();
        appendGuideMessage('assistant', reply);
        guideConversation.push({ role: 'assistant', content: reply.slice(0, 1000) });
        guideConversation = guideConversation.slice(-8);
    } catch (error) {
        document.getElementById(loadingId)?.remove();
        appendGuideMessage('assistant', 'Guide server se connect nahi ho pa raha. Aap Upload Notes, search filters, Preview, aur Admin dashboard ke controls use karke dekhein; thodi der baad question dobara bhejein.');
    } finally {
        if (submitButton) submitButton.disabled = false;
        guideAssistantInput?.focus();
    }
}

// Delete Note Modal Prompt
function promptNoteDeletion(id) {
    const note = notesFeed.find(item => String(item.id) === String(id));
    if (!canEditNote(note)) {
        showNotification('You can only delete notes you uploaded.', true);
        return;
    }
    pendingDeleteId = id;
    if (deleteConfirmText) deleteConfirmText.textContent = currentUser.role === 'admin'
        ? 'Delete this resource? It will be removed from the library and cloud storage.'
        : 'Delete the document you uploaded? This action cannot be undone.';
    deleteConfirmModal.classList.add('active');
}

async function executeNoteDeletion() {
    if (!pendingDeleteId) return;
    const noteToDelete = notesFeed.find(item => String(item.id) === String(pendingDeleteId));
    if (!canEditNote(noteToDelete)) {
        showNotification('You can only delete notes you uploaded.', true);
        deleteConfirmModal.classList.remove('active');
        pendingDeleteId = null;
        return;
    }
    deleteConfirmModal.classList.remove('active');

    try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/files/${pendingDeleteId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        if (res.ok) {
            showNotification('Note deleted successfully');
            notesFeed = notesFeed.filter(n => String(n.id) !== String(pendingDeleteId));
            renderNotesFeed();
            if (currentUser?.role === 'admin') loadAdminNotes();
        } else {
            const data = await res.json().catch(() => ({}));
            showNotification(data.message || 'Failed to delete note', true);
            return;
        }
    } catch (err) {
        console.warn('Delete note error:', err.message);
        showNotification('Error deleting note', true);
        return;
    }
    pendingDeleteId = null;
}

// Helper Utilities
function getFileIcon(type) {
    switch (type) {
        case 'pdf': return 'fas fa-file-pdf';
        case 'doc': return 'fas fa-file-word';
        case 'txt': return 'fas fa-file-alt';
        case 'img': return 'fas fa-file-image';
        case 'ppt': return 'fas fa-file-powerpoint';
        case 'xls': return 'fas fa-file-excel';
        case 'video': return 'fas fa-file-video';
        case 'link': return 'fas fa-globe';
        default: return 'fas fa-file';
    }
}

function safeExternalUrl(value) {
    try {
        const url = new URL(String(value || '').trim());
        return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch (_) {
        return '';
    }
}

function getSocialVideoInfo(value) {
    const safeUrl = safeExternalUrl(value);
    if (!safeUrl) return { platform: '', isVideo: false, embedUrl: '', thumbnailUrl: '' };
    const url = new URL(safeUrl);
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    const pathParts = url.pathname.split('/').filter(Boolean);
    const result = { platform: '', isVideo: false, embedUrl: '', thumbnailUrl: '' };
    const parent = encodeURIComponent(window.location.hostname || 'localhost');
    const isHost = domain => host === domain || host.endsWith(`.${domain}`);

    if (host === 'youtu.be' || isHost('youtube.com') || isHost('youtube-nocookie.com')) {
        const id = host === 'youtu.be' ? pathParts[0] : (url.searchParams.get('v') || url.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] || '');
        if (/^[A-Za-z0-9_-]{6,20}$/.test(id)) return { platform: 'YouTube', isVideo: true, embedUrl: `https://www.youtube-nocookie.com/embed/${id}`, thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` };
        return { ...result, platform: 'YouTube' };
    }

    if (isHost('vimeo.com')) {
        const id = pathParts.find(part => /^\d+$/.test(part));
        return { ...result, platform: 'Vimeo', isVideo: Boolean(id), embedUrl: id ? `https://player.vimeo.com/video/${id}` : '' };
    }

    if (isHost('tiktok.com') || host === 'vm.tiktok.com' || host === 'vt.tiktok.com') {
        const id = url.pathname.match(/\/video\/(\d+)/)?.[1] || url.pathname.match(/\/player\/v1\/(\d+)/)?.[1] || '';
        return { ...result, platform: 'TikTok', isVideo: Boolean(id || host === 'vm.tiktok.com' || host === 'vt.tiktok.com'), embedUrl: id ? `https://www.tiktok.com/player/v1/${id}?controls=1` : '' };
    }

    if (isHost('instagram.com')) {
        const match = url.pathname.match(/\/(reel|reels|p|tv)\/([^/]+)/);
        const embedUrl = match ? `https://www.instagram.com/${match[1] === 'reels' ? 'reel' : match[1]}/${encodeURIComponent(match[2])}/embed/` : '';
        return { ...result, platform: 'Instagram', isVideo: Boolean(match), embedUrl };
    }

    if (isHost('facebook.com') || host === 'fb.watch') {
        const looksLikeVideo = /\/videos?\/|\/reel\/|\/watch|video\.php|\/share\/v\//i.test(url.pathname) || host === 'fb.watch';
        const embedUrl = looksLikeVideo ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(safeUrl)}&show_text=false&width=560` : '';
        return { ...result, platform: 'Facebook', isVideo: looksLikeVideo, embedUrl };
    }

    if (isHost('x.com') || isHost('twitter.com')) {
        const looksLikePost = /\/status\/\d+/i.test(url.pathname);
        return { ...result, platform: 'X', isVideo: looksLikePost, embedUrl: looksLikePost ? `https://platform.twitter.com/embed/Tweet.html?dnt=true&url=${encodeURIComponent(safeUrl)}` : '' };
    }

    if (isHost('threads.net')) {
        const postPath = url.pathname.match(/\/@[^/]+\/post\/[^/]+/);
        return { ...result, platform: 'Threads', isVideo: Boolean(postPath), embedUrl: postPath ? `https://www.threads.net${postPath[0]}/embed` : '' };
    }

    if (isHost('twitch.tv')) {
        const clipSlug = host === 'clips.twitch.tv' ? pathParts[0] : (url.pathname.match(/\/(?:clip)\/([^/]+)/)?.[1] || url.searchParams.get('clip'));
        const vodId = url.pathname.match(/\/videos\/(\d+)/)?.[1];
        const channel = !clipSlug && !vodId && pathParts[0] && !['directory', 'downloads', 'p', 'settings'].includes(pathParts[0].toLowerCase()) ? pathParts[0] : '';
        let embedUrl = '';
        if (clipSlug) embedUrl = `https://clips.twitch.tv/embed?clip=${encodeURIComponent(clipSlug)}&parent=${parent}`;
        else if (vodId) embedUrl = `https://player.twitch.tv/?video=v${vodId}&parent=${parent}&autoplay=false`;
        else if (channel) embedUrl = `https://player.twitch.tv/?channel=${encodeURIComponent(channel)}&parent=${parent}&autoplay=false`;
        return { ...result, platform: 'Twitch', isVideo: Boolean(embedUrl), embedUrl };
    }

    if (isHost('reddit.com')) {
        const looksLikePost = /\/comments\/[a-z0-9]+/i.test(url.pathname);
        return { ...result, platform: 'Reddit', isVideo: looksLikePost, embedUrl: looksLikePost ? `https://www.redditmedia.com${url.pathname}?embed=true` : '' };
    }

    if (isHost('pinterest.com')) {
        const pinId = url.pathname.match(/\/pin\/(\d+)/)?.[1];
        return { ...result, platform: 'Pinterest', isVideo: Boolean(pinId), embedUrl: pinId ? `https://assets.pinterest.com/ext/embed.html?id=${pinId}` : '' };
    }

    const directVideo = isDirectVideoUrl(safeUrl);
    return { ...result, platform: directVideo ? 'Video' : '', isVideo: directVideo };
}

function getVideoEmbedUrl(value) {
    return getSocialVideoInfo(value).embedUrl || '';
}

function mountSocialPlayer(container, note, sourceUrl, info = getSocialVideoInfo(sourceUrl)) {
    if (info.embedUrl && !(info.platform === 'Twitch' && window.innerWidth < 400)) {
        const frame = document.createElement('iframe');
        frame.src = info.embedUrl;
        frame.title = `${note.title || info.platform || 'Social'} video player`;
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        container.replaceChildren(frame);
        return;
    }
    if (isDirectVideoUrl(sourceUrl)) {
        const player = document.createElement('video');
        player.src = sourceUrl;
        player.controls = true;
        player.playsInline = true;
        player.preload = 'metadata';
        player.autoplay = true;
        container.replaceChildren(player);
        player.play().catch(() => {});
        return;
    }
    window.open(sourceUrl, '_blank', 'noopener,noreferrer');
}

function isDirectVideoUrl(value) {
    try { return /\.(mp4|webm|ogg|mov|m4v)$/i.test(new URL(value).pathname); } catch (_) { return false; }
}

function renderExternalResourcePreview(note, container, sourceUrl) {
    const card = document.createElement('div');
    card.className = 'external-preview-card';
    const icon = document.createElement('i');
    icon.className = `fas ${note.type === 'video' ? 'fa-circle-play' : 'fa-globe'}`;
    const title = document.createElement('h3');
    title.textContent = note.title || note.name || 'Learning resource';
    const context = document.createElement('p');
    context.textContent = [note.course, note.branch, note.semester, note.subject].filter(value => value && !['General', 'N/A'].includes(value)).join(' · ');
    card.append(icon, title);
    if (context.textContent) card.appendChild(context);

    const videoInfo = note.type === 'video' ? getSocialVideoInfo(sourceUrl) : null;
    const embedUrl = videoInfo?.embedUrl || '';
    if (embedUrl && !(videoInfo.platform === 'Twitch' && window.innerWidth < 400)) {
        const frame = document.createElement('iframe');
        frame.src = embedUrl;
        frame.title = `${note.title || 'Video'} player`;
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.loading = 'lazy';
        frame.className = 'external-video-frame';
        card.appendChild(frame);
    } else if (note.type === 'video' && isDirectVideoUrl(sourceUrl)) {
        const player = document.createElement('video');
        player.src = sourceUrl;
        player.controls = true;
        player.playsInline = true;
        player.preload = 'metadata';
        player.className = 'external-video-frame';
        card.appendChild(player);
    } else {
        const description = document.createElement('p');
        description.textContent = note.description || (note.type === 'video'
            ? 'This video provider does not support in-app playback. Open the source to watch it.'
            : 'Open this website resource in a new tab.');
        card.appendChild(description);
    }

    const openLink = document.createElement('a');
    openLink.href = sourceUrl;
    openLink.target = '_blank';
    openLink.rel = 'noopener noreferrer';
    openLink.className = 'btn btn-primary';
    openLink.textContent = note.type === 'video' ? 'Open video source' : 'Open website';
    card.appendChild(openLink);
    container.replaceChildren(card);
}

function getFileTypeCategory(mimetype = '', filename = '') {
    const ext = (filename.substring(filename.lastIndexOf('.'))).toLowerCase();
    if (mimetype.startsWith('image/') || ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext)) return 'img';
    if (mimetype === 'application/pdf' || ext === '.pdf') return 'pdf';
    if (mimetype === 'text/plain' || ext === '.txt') return 'txt';
    if (['.doc', '.docx'].includes(ext) || mimetype.includes('word')) return 'doc';
    if (['.ppt', '.pptx'].includes(ext) || mimetype.includes('presentation')) return 'ppt';
    if (['.xls', '.xlsx'].includes(ext) || mimetype.includes('spreadsheet')) return 'xls';
    if (mimetype.startsWith('video/')) return 'video';
    return 'other';
}

function formatBytes(bytes) {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function cleanFilename(str) {
    if (!str) return '';
    return String(str)
        .replace(/â€‹/g, '')
        .replace(/â€™/g, "'")
        .replace(/[\u200B-\u200D\uFEFF]/g, '')
        .trim();
}

function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (themeIcon) {
        themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
}

function applyPalette(palette) {
    const supportedPalettes = ['slate', 'academic', 'forest'];
    const selectedPalette = supportedPalettes.includes(palette) ? palette : 'slate';
    document.body.dataset.palette = selectedPalette;
    localStorage.setItem('palette', selectedPalette);
    if (paletteSelect) paletteSelect.value = selectedPalette;
}

function loadThemePreference() {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeIcon) themeIcon.className = 'fas fa-sun';
    }
    applyPalette(localStorage.getItem('palette') || 'slate');
}

async function handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}) },
            body: JSON.stringify({ name, subject, message })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.message || `HTTP ${response.status}`);
        contactModal.classList.remove('active');
        contactForm.reset();
        showNotification(data.message || 'Thank you! Your support message has been submitted.');
    } catch (err) {
        showNotification(err.name === 'AbortError' ? 'Message request timed out. Please retry.' : (err.message || 'Message could not be sent.'), true);
    }
}

function showNotification(msg, isError = false) {
    if (!notification || !notificationText) return;
    notificationText.textContent = msg;
    notification.classList.remove('error');

    if (isError) {
        notification.classList.add('error');
        if (notificationIcon) notificationIcon.className = 'fas fa-exclamation-circle';
    } else {
        if (notificationIcon) notificationIcon.className = 'fas fa-check-circle';
    }

    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3500);
}

// Articles & Blog Reader Engine
async function loadArticles() {
    if (!articlesGrid) return;
    articlesGrid.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Loading educational articles & study guides...</p>';
    if (articleSingleContainer) articleSingleContainer.style.display = 'none';
    articlesGrid.style.display = 'grid';

    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/articles`);
        if (!response.ok) throw new Error(`Articles request failed (HTTP ${response.status})`);
        const data = await response.json();
        const articles = data.articles || [];

        if (articles.length === 0) {
            articlesGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1;">
                    <i class="fas fa-newspaper"></i>
                    <h3>No articles published yet</h3>
                    <p>Check back soon for exam guides, syllabus breakdowns, and study tips!</p>
                </div>
            `;
            return;
        }

        articlesGrid.innerHTML = '';
        articles.forEach(art => {
            const card = document.createElement('div');
            card.className = 'glass-card';
            card.style.padding = '20px';
            card.style.cursor = 'pointer';
            card.innerHTML = `
                <div style="font-size: 12px; color: var(--primary); font-weight: 600; margin-bottom: 8px;">${escapeHTML(art.category || 'Study Guide')}</div>
                <h3 style="margin-bottom: 10px;">${escapeHTML(art.title)}</h3>
                <p style="font-size: 14px; color: var(--text-secondary); margin-bottom: 15px;">${escapeHTML(art.shortDescription || art.summary || '')}</p>
                <div style="font-size: 12px; color: var(--text-secondary); display: flex; justify-content: space-between;">
                    <span><i class="fas fa-user"></i> ${escapeHTML(art.author || 'MyNotes Editorial')}</span>
                    <span><i class="fas fa-clock"></i> ${new Date(art.createdAt).toLocaleDateString()}</span>
                </div>
            `;
            card.addEventListener('click', () => renderSingleArticle(art));
            articlesGrid.appendChild(card);
        });
    } catch (err) {
        articlesGrid.innerHTML = `<p class="error">${escapeHTML(err.message || 'Failed to load articles. Please retry.')}</p>`;
    }
}

function renderSingleArticle(art) {
    if (!articleSingleContainer || !articlesGrid) return;
    articlesGrid.style.display = 'none';
    articleSingleContainer.style.display = 'block';
    articleSingleContainer.innerHTML = `
        <button class="btn btn-outline btn-sm" id="backToArticlesBtn" style="margin-bottom: 15px;">
            <i class="fas fa-arrow-left"></i> Back to Articles
        </button>
        <div class="glass-card" style="padding: 24px;">
            <span class="badge badge-course" style="margin-bottom: 10px; display: inline-block;">${escapeHTML(art.category)}</span>
            <h2>${escapeHTML(art.title)}</h2>
            <div style="font-size: 13px; color: var(--text-secondary); margin: 10px 0 20px 0;">
                Published by <strong>${escapeHTML(art.author || 'Admin')}</strong> on ${new Date(art.createdAt).toLocaleDateString()}
            </div>
            <div class="article-content" style="line-height: 1.7; font-size: 15px; border-top: 1px solid var(--border); padding-top: 15px;">
                ${escapeHTML(art.content).replace(/\n/g, '<br>')}
            </div>
        </div>
    `;
    document.getElementById('backToArticlesBtn').addEventListener('click', () => {
        articleSingleContainer.style.display = 'none';
        articlesGrid.style.display = 'grid';
    });
}

// Current Affairs & Daily Exam News Engine
async function loadCurrentAffairs(category = 'all') {
    if (!newsGrid) return;
    newsGrid.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Fetching current affairs & daily exam news...</p>';

    try {
        const url = category === 'all' ? `${API_BASE_URL}/current-affairs` : `${API_BASE_URL}/current-affairs?category=${category}`;
        const response = await fetchWithTimeout(url);
        if (!response.ok) throw new Error(`Current affairs request failed (HTTP ${response.status})`);
        const data = await response.json();
        const newsList = data.news || [];

        if (newsList.length === 0) {
            newsGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1;">
                    <i class="fas fa-globe-americas"></i>
                    <h3>No current affairs news available</h3>
                    <p>Click refresh or check back later.</p>
                </div>
            `;
            return;
        }

        newsGrid.innerHTML = '';
        newsList.forEach(news => {
            const card = document.createElement('div');
            card.className = 'glass-card';
            card.style.padding = '18px';
            card.style.display = 'flex';
            card.style.flexDirection = 'column';

            const tags = news.examTags || ['UPSC', 'GATE'];
            const tagsHTML = tags.map(t => `<span class="badge badge-subject" style="background: rgba(16, 185, 129, 0.1); color: #10b981; margin-right: 4px;">${escapeHTML(t)}</span>`).join('');

            card.innerHTML = `
                <div style="margin-bottom: 8px;">${tagsHTML}</div>
                <h4 style="margin-bottom: 8px;"><a href="${escapeHTML(news.url)}" target="_blank" style="color: inherit; text-decoration: none;">${escapeHTML(news.title)}</a></h4>
                <p style="font-size: 13px; color: var(--text-secondary); flex: 1; margin-bottom: 12px;">${escapeHTML(news.summary || '')}</p>
                <div style="font-size: 11px; color: var(--text-secondary); display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px;">
                    <span>Source: ${escapeHTML(news.source || 'News')}</span>
                    <span>${new Date(news.publishedAt).toLocaleDateString()}</span>
                </div>
            `;
            newsGrid.appendChild(card);
        });
    } catch (err) {
        newsGrid.innerHTML = `<p class="error">${escapeHTML(err.message || 'Failed to load current affairs news. Please retry.')}</p>`;
    }
}

// Protected Admin Portal Handlers
async function handleAdminLogin(e) {
    e.preventDefault();
    const username = adminUsernameInput.value.trim();
    const password = adminPasswordInput.value;

    if (!username || !password) {
        showNotification('Please enter admin credentials', true);
        return;
    }

    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();

        if (response.ok) {
            if (data.token && data.user && data.user.role === 'admin') {
                authToken = data.token;
                currentUser = data.user;
                localStorage.setItem('authToken', authToken);
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                updateRoleUI();
                switchNavTab('admin');
                showNotification('Admin Authenticated Successfully');
            } else {
                showNotification('This account does not have administrator access.', true);
            }
        } else {
            const message = response.status === 401
                ? 'Invalid admin credentials. Check ADMIN_USERNAME, ADMIN_EMAIL, and ADMIN_PASSWORD in the backend Render environment.'
                : (data.message || 'Admin login failed');
            showNotification(message, true);
        }
    } catch (err) {
        showNotification(err.name === 'AbortError' ? 'Admin login timed out. Please retry.' : 'Could not reach the server during admin login.', true);
    }
}

async function loadAdminDashboard() {
    if (!authToken) return;

    try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/admin/dashboard`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        if (res.ok) {
            const payload = await res.json();
            const stats = payload.stats || payload;
            if (statTotalUsers) statTotalUsers.textContent = stats.totalUsers || 0;
            if (statTotalNotes) statTotalNotes.textContent = stats.totalNotes || 0;
            if (statTotalDownloads) statTotalDownloads.textContent = stats.totalDownloads || 0;
            if (statPendingReports) statPendingReports.textContent = stats.pendingReports ?? stats.totalReports ?? 0;
        }
    } catch (e) {
        if (statTotalUsers) statTotalUsers.textContent = '—';
        if (statTotalNotes) statTotalNotes.textContent = '—';
        if (statTotalDownloads) statTotalDownloads.textContent = '—';
        if (statPendingReports) statPendingReports.textContent = '—';
    }

    loadAdminUsers();
}

async function loadAdminUsers() {
    if (!adminUsersTableBody || !authToken) return;
    adminUsersTableBody.innerHTML = '<tr><td colspan="5" style="padding: 10px;">Loading registered users...</td></tr>';

    try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/admin/users`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
        const users = data.users || [];
        const assignableRoles = ['user', 'student', 'teacher', 'moderator', 'admin'];

        adminUsersTableBody.innerHTML = '';
        users.forEach(u => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--border)';
            const userId = escapeHTML(u.id || u._id || '');
            tr.innerHTML = `
                <td style="padding: 10px; font-weight: 600;">${escapeHTML(u.username)}</td>
                <td style="padding: 10px;">${escapeHTML(u.email)}</td>
                <td style="padding: 10px;"><select class="form-control admin-role-select" aria-label="Role for ${escapeHTML(u.username)}" data-user-id="${userId}">${assignableRoles.map(role => `<option value="${role}">${role[0].toUpperCase()}${role.slice(1)}</option>`).join('')}</select></td>
                <td style="padding: 10px;">${escapeHTML(u.status || 'active')}</td>
                <td style="padding: 10px;">
                    <button class="btn btn-outline btn-sm save-role-btn" data-id="${userId}">Save role</button>
                    <button class="btn btn-danger-outline btn-sm delete-user-btn" data-id="${userId}">Delete</button>
                </td>
            `;
            const roleSelect = tr.querySelector('.admin-role-select');
            roleSelect.value = assignableRoles.includes(u.role) ? u.role : 'user';
            tr.querySelector('.save-role-btn').addEventListener('click', () => toggleUserRole(userId, roleSelect.value));
            tr.querySelector('.delete-user-btn').addEventListener('click', () => deleteAdminUser(userId));
            adminUsersTableBody.appendChild(tr);
        });
    } catch (e) {
        adminUsersTableBody.innerHTML = '<tr><td colspan="5" style="padding: 10px; color: var(--danger);">Failed to load users.</td></tr>';
    }
}

async function toggleUserRole(userId, newRole) {
    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/admin/users/${userId}/role`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
            body: JSON.stringify({ role: newRole })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.message || `HTTP ${response.status}`);
        showNotification(`Role updated to ${newRole}.`);
        loadAdminUsers();
    } catch (e) {
        showNotification(e.message || 'Failed to update user role.', true);
    }
}

async function deleteAdminUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
        const response = await fetchWithTimeout(`${API_BASE_URL}/admin/users/${userId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.message || `HTTP ${response.status}`);
        showNotification('User deleted');
        loadAdminUsers();
    } catch (e) {
        showNotification('Failed to delete user', true);
    }
}

async function loadAdminNotes() {
    if (!adminNotesTableBody || !authToken) return;
    adminNotesTableBody.innerHTML = '<tr><td colspan="6" style="padding: 10px;">Loading notes feed...</td></tr>';

    try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/admin/notes`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
        const notes = data.files || data.notes || [];
        adminNotesCache = notes;
        renderAdminNotesTable(adminNotesCache);
    } catch (e) {
        adminNotesTableBody.innerHTML = '<tr><td colspan="6" style="padding: 10px; color: var(--danger);">Failed to load documents. Check admin access and backend connection.</td></tr>';
    }
}

function renderAdminNotesTable(notes) {
    if (!adminNotesTableBody) return;
    const query = (adminNotesSearch?.value || '').trim().toLowerCase();
    const filtered = (notes || []).filter(note => !query || [note.name, note.title, note.uploader, note.uploaderEmail, note.course, note.branch, note.classLevel, note.semester, note.subject, note.category, note.type]
        .some(value => String(value || '').toLowerCase().includes(query)));
    adminNotesTableBody.innerHTML = '';
    if (!filtered.length) {
        adminNotesTableBody.innerHTML = `<tr><td colspan="6" style="padding: 18px; text-align: center; color: var(--text-muted);">${query ? 'No matching documents.' : 'No resources uploaded yet.'}</td></tr>`;
        return;
    }

    filtered.forEach(n => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--border)';
            const program = [n.course, n.classLevel !== 'N/A' ? n.classLevel : n.branch, n.semester, n.subject]
                .filter(value => value && !['General', 'N/A', 'All Semesters'].includes(String(value))).join(' · ');
            tr.innerHTML = `
                <td style="padding: 10px; min-width: 220px;"><strong>${escapeHTML(n.title || n.name || 'Untitled')}</strong><small class="admin-document-name">${escapeHTML(n.name || '')}</small></td>
                <td style="padding: 10px;"><span class="uploader-info"><span class="uploader-avatar-wrap"><i class="fas fa-user-circle"></i><img class="uploader-avatar" alt="" loading="lazy"></span><span class="uploader-name">${escapeHTML(n.uploader || 'Student')}</span></span></td>
                <td style="padding: 10px; min-width: 220px;">${escapeHTML(program || n.category || 'General')}</td>
                <td style="padding: 10px;">${escapeHTML(n.resourceKind === 'external' ? (n.type === 'video' ? 'Video link' : 'Website') : String(n.type || 'file').toUpperCase())}</td>
                <td style="padding: 10px;">${n.downloadCount || 0}</td>
                <td style="padding: 10px; display: flex; gap: 6px;">
                    <button class="btn btn-outline btn-sm admin-edit-note-btn"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn btn-danger-outline btn-sm admin-delete-note-btn"><i class="fas fa-trash"></i> Delete</button>
                </td>
            `;
            const uploaderId = n.uploaderId || n.userId;
            if (uploaderId) attachUploaderAvatar(tr, uploaderId);
            tr.querySelector('.admin-edit-note-btn').addEventListener('click', () => openEditNoteModal(n));
            tr.querySelector('.admin-delete-note-btn').addEventListener('click', async () => {
                if (!confirm(`Permanently delete "${n.title || n.name}"?`)) return;
                try {
                    const response = await fetchWithTimeout(`${API_BASE_URL}/files/${n.id || n._id}`, {
                        method: 'DELETE',
                        headers: { 'Authorization': `Bearer ${authToken}` }
                    });
                    const data = await response.json().catch(() => ({}));
                    if (!response.ok) throw new Error(data.message || `HTTP ${response.status}`);
                    showNotification('Resource deleted and storage cleanup finished.');
                    loadAdminNotes();
                    loadSharedNotesFeed();
                } catch (error) {
                    showNotification(error.message || 'Failed to delete note.', true);
                }
            });
            adminNotesTableBody.appendChild(tr);
    });
}

function openEditNoteModal(note) {
    if (!canEditNote(note)) {
        showNotification('Sign in as the note owner or an admin to edit this note.', true);
        return;
    }
    const editModal = document.getElementById('editNoteModal');
    if (!editModal) return;
    
    activeEditNote = note;
    document.getElementById('editNoteId').value = note.id;
    document.getElementById('editNoteName').value = note.name || note.title || '';
    const editNoteUrlGroup = document.getElementById('editNoteUrlGroup');
    const editNoteUrl = document.getElementById('editNoteUrl');
    const isExternalResource = note.resourceKind === 'external';
    if (editNoteUrlGroup) editNoteUrlGroup.hidden = !isExternalResource;
    if (editNoteUrl) editNoteUrl.value = isExternalResource ? (note.resourceUrl || note.url || '') : '';
    document.getElementById('editNoteTitle').value = note.title || '';
    document.getElementById('editNoteEducation').value = note.educationLevel || 'Engineering';
    document.getElementById('editNoteCourse').value = note.course || '';
    document.getElementById('editNoteBranch').value = note.branch || '';
    document.getElementById('editNoteClassLevel').value = note.classLevel || '';
    document.getElementById('editNoteStream').value = note.stream || '';
    document.getElementById('editNoteYear').value = note.academicYear || note.year || '';
    document.getElementById('editNoteSubject').value = note.subject || '';
    document.getElementById('editNoteSemester').value = note.semester || '';
    document.getElementById('editNoteCategory').value = note.category || 'Class Notes';
    document.getElementById('editNoteDescription').value = note.description || '';

    editModal.classList.add('active');
}

async function handleEditNoteSubmit(e) {
    e.preventDefault();
    const noteId = document.getElementById('editNoteId').value;
    const name = document.getElementById('editNoteName').value.trim();
    const title = document.getElementById('editNoteTitle').value.trim();
    const educationLevel = document.getElementById('editNoteEducation').value;
    const course = document.getElementById('editNoteCourse').value.trim();
    const branch = document.getElementById('editNoteBranch').value.trim();
    const classLevel = document.getElementById('editNoteClassLevel').value.trim();
    const stream = document.getElementById('editNoteStream').value.trim();
    const academicYear = document.getElementById('editNoteYear').value.trim();
    const subject = document.getElementById('editNoteSubject').value.trim();
    const semester = document.getElementById('editNoteSemester').value.trim();
    const category = document.getElementById('editNoteCategory').value;
    const description = document.getElementById('editNoteDescription').value.trim();
    const resourceUrl = document.getElementById('editNoteUrl').value.trim();

    if (!name || !title || !subject) {
        showNotification('Document name, title, and subject are required', true);
        return;
    }
    if (activeEditNote?.resourceKind === 'external' && !safeExternalUrl(resourceUrl)) {
        showNotification('Enter a valid video or website URL.', true);
        return;
    }

    if (!canEditNote(activeEditNote)) {
        showNotification('Sign in as the note owner or an admin to edit this note.', true);
        return;
    }

    try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/files/${noteId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
            body: JSON.stringify({
                name, title, educationLevel, course, branch, classLevel, stream, academicYear, year: academicYear, subject, semester, category, description,
                ...(activeEditNote?.resourceKind === 'external' ? { resourceUrl } : {})
            })
        });
        const data = await res.json();
        if (res.ok) {
            showNotification('Note document updated successfully!');
            document.getElementById('editNoteModal').classList.remove('active');
            activeEditNote = null;
            loadSharedNotesFeed();
            if (currentUser && currentUser.role === 'admin') {
                loadAdminNotes();
            }
        } else {
            showNotification(data.message || 'Failed to update note', true);
        }
    } catch (err) {
        showNotification('Error updating note details', true);
    }
}

async function loadAdminReports() {
    if (!adminReportsTableBody || !authToken) return;
    adminReportsTableBody.innerHTML = '<tr><td colspan="5" style="padding: 10px;">Loading content reports...</td></tr>';

    try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/admin/reports`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
        const reports = data.reports || [];

        adminReportsTableBody.innerHTML = '';
        if (reports.length === 0) {
            adminReportsTableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 15px;">No pending content reports.</td></tr>';
            return;
        }

        reports.forEach(r => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--border)';
            tr.innerHTML = `
                <td style="padding: 10px; font-weight: 600;">${escapeHTML(r.fileTitle || r.fileId)}</td>
                <td style="padding: 10px;">${escapeHTML(r.reason)}</td>
                <td style="padding: 10px;">${escapeHTML(r.details || '')}</td>
                <td style="padding: 10px;"><span class="badge badge-subject">${escapeHTML(r.status)}</span></td>
                <td style="padding: 10px; display: flex; gap: 6px;">
                    <button class="btn btn-primary btn-sm resolve-report-btn">Resolve</button>
                    <button class="btn btn-danger-outline btn-sm delete-reported-note-btn">Delete Note</button>
                </td>
            `;
            tr.querySelector('.resolve-report-btn').addEventListener('click', async () => {
                try {
                    const response = await fetchWithTimeout(`${API_BASE_URL}/admin/reports/${r.id}`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
                        body: JSON.stringify({ status: 'resolved' })
                    });
                    const data = await response.json().catch(() => ({}));
                    if (!response.ok) throw new Error(data.message || `HTTP ${response.status}`);
                    showNotification('Report marked as resolved');
                    loadAdminReports();
                } catch (error) {
                    showNotification(error.message || 'Could not resolve report.', true);
                }
            });
            tr.querySelector('.delete-reported-note-btn').addEventListener('click', async () => {
                if (!confirm('Delete reported file from platform?')) return;
                try {
                    const deleteResponse = await fetchWithTimeout(`${API_BASE_URL}/admin/notes/${r.fileId}`, {
                        method: 'DELETE',
                        headers: { 'Authorization': `Bearer ${authToken}` }
                    });
                    if (!deleteResponse.ok) throw new Error('Could not delete reported note');
                    const resolveResponse = await fetchWithTimeout(`${API_BASE_URL}/admin/reports/${r.id}`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
                        body: JSON.stringify({ status: 'resolved' })
                    });
                    if (!resolveResponse.ok) throw new Error('Note deleted but report could not be resolved');
                    showNotification('Reported note deleted and report resolved');
                    loadAdminReports();
                } catch (error) {
                    showNotification(error.message || 'Could not delete reported note.', true);
                }
            });
            adminReportsTableBody.appendChild(tr);
        });
    } catch (e) {
        adminReportsTableBody.innerHTML = '<tr><td colspan="5" style="padding: 10px;">Failed to load reports.</td></tr>';
    }
}

async function handleCreateArticle(e) {
    e.preventDefault();
    const title = document.getElementById('articleTitleInput').value.trim();
    const category = document.getElementById('articleCategoryInput').value.trim();
    const summary = document.getElementById('articleSummaryInput').value.trim();
    const content = document.getElementById('articleContentInput').value.trim();
    const tags = document.getElementById('articleTagsInput').value.trim().split(',').map(t => t.trim()).filter(Boolean);

    try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/admin/articles`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authToken}` },
            body: JSON.stringify({ title, category, summary, content, tags })
        });
        if (res.ok) {
            showNotification('Article published successfully!');
            adminArticleForm.reset();
            loadArticles();
        } else {
            const data = await res.json().catch(() => ({}));
            showNotification(data.message || 'Failed to publish article', true);
        }
    } catch (e) {
        showNotification('Error publishing article', true);
    }
}

async function handleSyncNews() {
    if (!authToken) return;
    try {
        showNotification('Fetching and caching current affairs news...');
        const res = await fetchWithTimeout(`${API_BASE_URL}/admin/news/fetch`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        if (res.ok) {
            showNotification('News updated successfully!');
            loadCurrentAffairs();
        } else {
            const data = await res.json().catch(() => ({}));
            showNotification(data.message || 'Failed to sync news', true);
        }
    } catch (e) {
        showNotification('Error syncing news', true);
    }
}

function updateConnectionStatus(status, msg) {
    if (!connectionStatus || !connectionText) return;
    connectionStatus.className = 'connection-status ' + status;
    connectionText.textContent = msg;
    if (status === 'connected') {
        setTimeout(() => {
            if (connectionStatus.classList.contains('connected')) {
                connectionStatus.style.opacity = '0';
                connectionStatus.style.pointerEvents = 'none';
            }
        }, 3000);
    } else {
        connectionStatus.style.opacity = '1';
        connectionStatus.style.pointerEvents = 'auto';
    }
}

// Bootstrap Application
document.addEventListener('DOMContentLoaded', init);

