// ========================================================
//  Career Katta — Shared Firebase Config & Session Helpers
// ========================================================

const FIREBASE_CONFIG = {
    apiKey: "AIzaSyAslWwOfOAt0-kI2M0-P5E3F578G4774H8",
    authDomain: "career-katta-diary.firebaseapp.com",
    databaseURL: "https://career-katta-diary-default-rtdb.firebaseio.com/",
    projectId: "career-katta-diary",
    storageBucket: "career-katta-diary.appspot.com"
};

// ── Session helpers (sessionStorage so data clears on tab close) ──
const Session = {
    set(key, value) { sessionStorage.setItem('ck_' + key, JSON.stringify(value)); },
    get(key)        { try { return JSON.parse(sessionStorage.getItem('ck_' + key)); } catch { return null; } },
    remove(key)     { sessionStorage.removeItem('ck_' + key); },
    clear()         { Object.keys(sessionStorage).filter(k => k.startsWith('ck_')).forEach(k => sessionStorage.removeItem(k)); }
};

// ── Guard: redirect to login if no active session ──
function requireAuth(redirectTo = 'index.html') {
    const phone = Session.get('phone');
    if (!phone) { window.location.href = redirectTo; return false; }
    return phone;
}

// ── Guard: redirect away from login if already logged in ──
function redirectIfLoggedIn(dest = 'dashboard.html') {
    if (Session.get('phone')) window.location.href = dest;
}

// ── Month constants shared across pages ──
const MONTHS      = ["जुलै (July 2026)","ऑगस्ट (August 2026)","सप्टेंबर (September 2026)","ऑक्टोबर (October 2026)","नोव्हेंबर (November 2026)","डिसेंबर (December 2026)","जानेवारी (January 2027)","फेब्रुवारी (February 2027)","मार्च (March 2027)","एप्रिल (April 2027)","मे (May 2027)","जून (June 2027)"];
const FB_KEYS     = ["July2026","August2026","September2026","October2026","November2026","December2026","January2027","February2027","March2027","April2027","May2027","June2027"];
const PFXS        = ["july","aug","sep","oct","nov","dec","jan","feb","mar","apr","may","jun"];