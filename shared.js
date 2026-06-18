// ============================================================
//  Career Katta — Shared Navbar Builder
//  Include this AFTER firebase-config.js on every inner page
// ============================================================

function buildNavbar(activePage) {
    const phone = Session.get('phone') || '';
    const profile = Session.get('profile') || {};
    const name = profile.studentName ? profile.studentName.split(' ')[0].toUpperCase() : `📱 ${phone}`;

    const pages = [
        { href: 'dashboard.html',      label: '📊 डॅशबोर्ड',       key: 'dashboard'  },
        { href: 'daily.html',          label: '📝 दैनिक नोंद',      key: 'daily'      },
        { href: 'diary.html',          label: '📖 करिअर डायरी',     key: 'diary'      },
    ];

    const links = pages.map(p =>
        `<a href="${p.href}" class="${activePage === p.key ? 'active' : ''}">${p.label}</a>`
    ).join('');

    const html = `
    <nav class="ck-navbar">
        <a href="dashboard.html" class="brand">करिअर कट्टा</a>
        <div class="nav-links">${links}</div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <span class="user-chip">👤 ${name}</span>
            <button class="btn-logout" onclick="confirmLogout()">
                <i class="bi bi-box-arrow-right"></i> बाहेर
            </button>
        </div>
    </nav>`;

    document.getElementById('navbar-placeholder').innerHTML = html;
}

function confirmLogout() {
    if (confirm('खात्री आहे का? तुम्ही लॉग आऊट कराल.')) {
        Session.clear();
        window.location.href = 'index.html';
    }
}

// ── Custom modal helper (shared across pages) ──────────────────
function showAlert(title, msg) {
    const el = document.getElementById('ck-alert-modal');
    if (!el) { alert(msg); return; }
    document.getElementById('ck-alert-title').innerText = title;
    document.getElementById('ck-alert-body').innerHTML  = msg;
    new bootstrap.Modal(el).show();
}

function showConfirm(title, msg, onYes) {
    const el = document.getElementById('ck-confirm-modal');
    if (!el) { if (confirm(msg)) onYes(); return; }
    document.getElementById('ck-confirm-title').innerText = title;
    document.getElementById('ck-confirm-body').innerHTML  = msg;
    const btn = document.getElementById('ck-confirm-yes');
    btn.onclick = () => { bootstrap.Modal.getInstance(el).hide(); onYes(); };
    new bootstrap.Modal(el).show();
}

// ── Shared modal HTML (inject into every page body) ───────────
const MODAL_HTML = `
<!-- Alert Modal -->
<div class="modal fade" id="ck-alert-modal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg" style="border-radius:18px;">
            <div class="modal-header bg-dark text-white border-0" style="border-radius:18px 18px 0 0;">
                <h5 class="modal-title fw-bold" id="ck-alert-title" style="font-family:'Khand';font-size:1.5rem;">सूचना</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body py-4 px-4 fw-bold" id="ck-alert-body"></div>
            <div class="modal-footer border-0">
                <button class="btn btn-dark fw-bold px-4" data-bs-dismiss="modal">ठीक आहे</button>
            </div>
        </div>
    </div>
</div>
<!-- Confirm Modal -->
<div class="modal fade" id="ck-confirm-modal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg" style="border-radius:18px;">
            <div class="modal-header bg-dark text-white border-0" style="border-radius:18px 18px 0 0;">
                <h5 class="modal-title fw-bold" id="ck-confirm-title" style="font-family:'Khand';font-size:1.5rem;">पुष्टी करा</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body py-4 px-4 fw-bold" id="ck-confirm-body"></div>
            <div class="modal-footer border-0 gap-2">
                <button class="btn btn-secondary fw-bold px-4" data-bs-dismiss="modal">नाही</button>
                <button class="btn btn-danger fw-bold px-4" id="ck-confirm-yes">होय</button>
            </div>
        </div>
    </div>
</div>
<!-- Loading Overlay -->
<div id="loadingOverlay">
    <div class="spinner-border text-warning mb-3" style="width:3.5rem;height:3.5rem;" role="status"></div>
    <div class="loader-pct" id="loaderPct">0%</div>
    <h5 class="fw-bold text-center px-3 mb-2" style="font-family:'Khand'">माहिती सुरक्षित साठवली जात आहे...</h5>
    <div class="progress" style="width:250px;height:10px;border-radius:6px;background:rgba(255,255,255,0.15)">
        <div id="loaderBar" class="progress-bar progress-bar-striped progress-bar-animated bg-warning" style="width:0%"></div>
    </div>
    <p class="text-white-50 small mt-3 px-4 text-center">फोटो कॉम्प्रेस करून क्लाउडवर सिंक होत आहे...</p>
</div>`;

document.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', MODAL_HTML);
});

// ── Progress loader ────────────────────────────────────────────
function triggerLoader(callback) {
    const overlay = document.getElementById('loadingOverlay');
    const pct     = document.getElementById('loaderPct');
    const bar     = document.getElementById('loaderBar');
    overlay.classList.add('active');
    let count = 0;
    bar.style.width = '0%';
    pct.innerText   = '0%';

    const iv = setInterval(() => {
        count += Math.floor(Math.random() * 8) + 3;
        if (count >= 100) {
            count = 100;
            clearInterval(iv);
            bar.style.width = '100%';
            pct.innerText   = '100%';
            setTimeout(() => {
                overlay.classList.remove('active');
                if (callback) callback();
            }, 350);
        } else {
            bar.style.width = count + '%';
            pct.innerText   = count + '%';
        }
    }, 50);
}

// ── Image compressor ───────────────────────────────────────────
const fileStore = {};

function handleFileSelect(input, previewId) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = e => {
        const img = new Image();
        img.src = e.target.result;
        img.onload = function() {
            const MAX = 400;
            let w = img.width, h = img.height;
            if (w > h) { if (w > MAX) { h *= MAX/w; w = MAX; } }
            else       { if (h > MAX) { w *= MAX/h; h = MAX; } }
            const cv = document.createElement('canvas');
            cv.width = w; cv.height = h;
            cv.getContext('2d').drawImage(img, 0, 0, w, h);
            const b64 = cv.toDataURL('image/jpeg', 0.5);
            fileStore[input.id] = { name: file.name, size: file.size, type: 'image/jpeg', base64: b64 };
            const prev = document.getElementById(previewId);
            if (prev) { prev.src = b64; prev.classList.remove('d-none'); }
        };
    };
}

window.handleFileSelect = handleFileSelect;
window.fileStore        = fileStore;
window.triggerLoader    = triggerLoader;
window.showAlert        = showAlert;
window.showConfirm      = showConfirm;
window.buildNavbar      = buildNavbar;
window.confirmLogout    = confirmLogout;