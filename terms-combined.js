(function() {
  /* ═══════════════════════════════════════════════════════════════════
     terms-combined.js — P3 Terms & Policies

     Repo:  TParis7/P3-Terms-Policies
     CDN:   https://tparis7.github.io/P3-Terms-Policies/terms-combined.js
     Pages: /app-terms-conditions. Since Sep 28 2026 /app-privacy-policy
            301s to #information-we-collect and /app-community-guidelines to
            #community-guidelines (the app and the store listings link both)

     Why this exists: the two legal pages were the last ones still on the old
     Webflow template, with the old nav, the old cart and a 2025 copyright.
     They are now built the way every other rebuilt page is, so the text can
     be edited in git and published by pushing.

     THE LEGAL TEXT IS THE LIVE TEXT. Every paragraph below was lifted from
     https://www.pulseofp3.org/app-terms-conditions on Sep 6 2026, not
     rewritten. What changed, and only this:
       - three typos fixed (osr -> our, Intelectual, Idemnification);
       - the last-updated date;
       - three additions covering the Sep 2026 student-memory work, in
         AI-Assisted Features, Information We Collect and Minor / Children.
       - Nov 12 2026, a deliberate wording change (Thomas, after the YMCA
         risk review): Mentor Moderation / Review now says what P3 does, a
         staff profile review before approval, no formal background check
         process today, and partner organizations that vet their own mentors.
         The old text promised criminal and registry checks.
     Anything else is a formatting change, never a wording one.

     Architecture mirrors fs-combined.js: the nav, the mobile overlay and the
     footer are BODY-LEVEL SIBLINGS of #tp-root, never nested inside it, so
     they inherit Webflow's site-level body font the way every other page's
     chrome does. Their markup and CSS are copied from fs-combined.js
     verbatim. (See the Donate page note in CLAUDE.md for what nesting them
     costs.)
     ═══════════════════════════════════════════════════════════════════ */

  if (document.getElementById('tp-root')) return;

  /* Webflow IX2 fades the body in with the Web Animations API, which beats
     any CSS. Cancel it, the way every rebuilt page does. */
  function cancelBodyAnimations() {
    if (document.body.getAnimations) {
      document.body.getAnimations().forEach(function(a) { a.cancel(); });
    }
    document.body.style.setProperty('opacity', '1', 'important');
  }
  cancelBodyAnimations();
  document.addEventListener('DOMContentLoaded', cancelBodyAnimations);
  window.addEventListener('load', cancelBodyAnimations);
  setTimeout(cancelBodyAnimations, 100);
  setTimeout(cancelBodyAnimations, 500);
  setTimeout(cancelBodyAnimations, 1500);

  document.body.classList.add('tp-active');

  /* ── 1. CSS ─────────────────────────────────────────────────────────── */
  var style = document.createElement('style');
  style.innerHTML = `
/* Chrome (nav, mobile overlay, footer) copied verbatim from fs-combined.js.
   Top-level rules and their media blocks are kept separate on purpose: pulled
   flat, the 991px rules would hide the nav links at every width. */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
.p3-nav { position: fixed; top: 0; left: 0; right: 0; height: auto; padding: 16px 40px; display: flex; align-items: center; justify-content: space-between; background: transparent; transition: background 0.3s, box-shadow 0.3s, backdrop-filter 0.3s; z-index: 1000; }
.p3-nav.scrolled { background: rgba(26, 26, 26, 0.95) !important; backdrop-filter: blur(20px) !important; box-shadow: 0 2px 20px rgba(0,0,0,0.15); }
.p3-nav-logo { text-decoration: none; z-index: 10; }
.p3-nav-logo-img { height: 36px; max-height: 36px; }
.p3-nav-links { display: flex; align-items: center; gap: 32px; margin-left: auto; }
.p3-nav-links a { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; transition: color 0.2s; }
.p3-nav-links a.w--current, .p3-nav-links a.p3-nav-link.w--current { color: rgba(255,255,255,0.85) !important; font-weight: 500 !important; }
.p3-nav.scrolled .p3-nav-links a.w--current { color: rgba(255,255,255,0.85) !important; font-weight: 500 !important; }
.p3-nav-cta { background: #D93A3A; color: #fff !important; padding: 10px 24px; border-radius: 50px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 600; text-decoration: none; transition: background 0.2s, transform 0.2s; margin-left: 0; }
.p3-nav-cta:hover { background: #b52f2f; transform: translateY(-1px); }
.pp-mob-menu { display: none; flex-direction: column; gap: 5px; cursor: pointer; z-index: 1001; }
.pp-mob-menu span { width: 24px; height: 2.5px; background: #fff; border-radius: 2px; transition: all 0.3s; }
.pp-mob-menu.open span:nth-child(1) { transform: rotate(45deg) translate(8px, 8px); }
.pp-mob-menu.open span:nth-child(2) { opacity: 0; }
.pp-mob-menu.open span:nth-child(3) { transform: rotate(-45deg) translate(7px, -7px); }
.pp-mob-overlay { position: fixed; inset: 0; background-color: rgba(26, 10, 16, 0.97); z-index: 999; display: none; flex-direction: column; justify-content: center; align-items: center; gap: 28px; opacity: 0; transform: translateY(-100%); transition: opacity 0.3s, transform 0.3s; overflow-y: auto; }
.pp-mob-overlay.open { display: flex !important; opacity: 1; transform: translateY(0); }
.pp-mob-overlay-link, .pp-mob-overlay-cta { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1.25rem; font-weight: 500; color: #fff; opacity: 0.85; text-decoration: none; transition: color 0.2s; }
.pp-mob-overlay-link.w--current { opacity: 0.85 !important; font-weight: 500 !important; }
.pp-mob-overlay-cta { opacity: 1; background: #D93A3A; color: #fff; padding: 12px 32px; border-radius: 100px; display: inline-block; text-align: center; margin-top: 8px; font-size: 1rem; font-weight: 600; }
.p3-footer { background: #0a0a0a; padding: 64px 40px 32px; color: #fff; }
.p3-footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; max-width: 1180px; margin: 0 auto; }
.p3-footer-brand p { color: rgba(255,255,255,0.5); font-size: 0.85rem; line-height: 1.6; margin-top: 12px; }
.p3-footer-logo { height: 36px; margin-bottom: 8px; }
.p3-footer-tagline { color: rgba(255,255,255,0.5); font-size: 13px; line-height: 1.6; margin-top: 12px; }
.p3-footer-location { color: rgba(255,255,255,0.5); font-size: 13px; margin-top: 4px; }
.p3-footer-col-title { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: rgba(255,255,255,0.8); margin-bottom: 16px; }
.p3-footer-col { display: flex; flex-direction: column; gap: 10px; }
.p3-footer-link { color: rgba(255,255,255,0.6); font-size: 13px; text-decoration: none; transition: color 0.2s; }
.p3-footer-link:hover { color: #fff; }
.p3-footer-bottom { margin-top: 40px; border-top: 1px solid rgba(255,255,255,0.08); }

@media (max-width: 991px) {
  .pp-mob-menu { display: flex; }
  .p3-nav-links, .p3-nav-cta { display: none !important; }
  .p3-nav { padding: 16px !important; height: 64px !important; }
  .p3-nav .p3-nav-logo-img { max-height: 36px !important; height: 36px !important; }
}

@media (max-width: 768px) {
  .p3-footer-grid { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 24px 16px !important; }
  .p3-footer-brand { grid-column: 1 / -1; }
  .p3-footer-bottom { flex-wrap: wrap; justify-content: center; text-align: center; }
}

/* body.tp-active is this page's equivalent of body.fm-active. */
body.tp-active { background: #fff; margin: 0; padding: 0; opacity: 1 !important; }
/* Hide the old template's own page content; ours replaces it. */
body.tp-active > *:not(#tp-root):not(#p3nav):not(#pp-mob-overlay):not(.p3-footer):not(script):not(style):not(link) { display: none !important; }

/* ── Page ────────────────────────────────────────────────────────────── */
/* fs-combined.js leans on Webflow's base CSS for the space between the last
   nav link and the CTA. This page states it, so the two never collide. */
.p3-nav { gap: 32px; }

#tp-root { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; color: #1a1a1a; -webkit-font-smoothing: antialiased; line-height: 1.6; background: #fff; }
#tp-root img { max-width: 100%; display: block; }
#tp-root a { color: inherit; }
#tp-root h1, #tp-root h2 { font-family: 'Bricolage Grotesque', sans-serif; line-height: 1.2; }

/* Hero: the same maroon band the rest of the site opens on. */
.tp-hero { background: linear-gradient(135deg, #2e0614 0%, #4A1020 55%, #5a1226 100%); color: #fff; padding: 150px 40px 64px; position: relative; overflow: hidden; }
.tp-hero::after { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 85% 20%, rgba(217,58,58,0.42), transparent 55%); pointer-events: none; }
.tp-hero-inner { max-width: 1180px; margin: 0 auto; position: relative; z-index: 1; }
.tp-eyebrow { font-size: 12px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-bottom: 14px; }
.tp-hero h1 { font-size: clamp(2.1rem, 5vw, 3.2rem); font-weight: 700; letter-spacing: -0.02em; margin-bottom: 16px; color: #fff; }
.tp-hero h1 .accent { color: #D93A3A; }
.tp-hero p { font-size: 1.05rem; color: rgba(255,255,255,0.8); max-width: 62ch; }
.tp-updated { display: inline-block; margin-top: 22px; padding: 7px 15px; border-radius: 20px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.16); font-size: 13px; color: rgba(255,255,255,0.85); }

/* Two columns on desktop: contents rail, then the document. */
.tp-body { max-width: 1180px; margin: 0 auto; padding: 56px 40px 96px; display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 56px; align-items: start; }
.tp-toc { position: sticky; top: 96px; }
.tp-toc-title { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #8A8580; margin-bottom: 12px; }
.tp-toc a { display: block; font-size: 13.5px; color: #4A4540; padding: 6px 0 6px 12px; border-left: 2px solid #ECE9E6; text-decoration: none; transition: color .15s, border-color .15s; }
.tp-toc a:hover { color: #D93A3A; border-left-color: #D93A3A; }
.tp-toc a.tp-current { color: #4A1020; border-left-color: #D93A3A; font-weight: 600; }

.tp-doc { max-width: 74ch; }
.tp-section { scroll-margin-top: 96px; padding-bottom: 34px; }
.tp-section + .tp-section { border-top: 1px solid #ECE9E6; padding-top: 34px; }
.tp-section h2 { font-size: 1.35rem; font-weight: 600; color: #4A1020; margin-bottom: 14px; letter-spacing: -0.01em; }
.tp-section p { font-size: 15.5px; color: #3a3437; margin-bottom: 14px; }
.tp-section p:last-child { margin-bottom: 0; }
.tp-section p strong { color: #1a1a1a; font-weight: 600; }
.tp-section ul { margin: 0 0 14px; padding-left: 22px; list-style: disc; }
.tp-section li { font-size: 15.5px; color: #3a3437; margin-bottom: 6px; }
.tp-section li:last-child { margin-bottom: 0; }
.tp-bullet { padding-left: 18px; position: relative; margin-bottom: 8px !important; }
.tp-bullet::before { content: ''; position: absolute; left: 0; top: 10px; width: 6px; height: 6px; border-radius: 50%; background: #D93A3A; }
#tp-root .tp-section a { color: #D93A3A; text-decoration: underline; }

@media (max-width: 991px) {
  .tp-hero { padding: 120px 24px 48px; }
  .tp-body { grid-template-columns: 1fr; gap: 28px; padding: 36px 24px 72px; }
  .tp-toc { position: static; border: 1px solid #ECE9E6; border-radius: 14px; padding: 16px; background: #FAF7F4; }
  .tp-toc-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; }
}
@media (max-width: 600px) { .tp-toc-inner { grid-template-columns: 1fr; } }


/* Chrome family (Sep 2026 parity pass). Family only: the nav, overlay and footer are body-level siblings that inherit Webflow's body line-height (30.006px), the value every nav measurement depends on, so line-height is never set here. Element selectors as well as the containers, because Webflow's compiled stylesheet sets Inter directly on .p3-nav-cta, .p3-footer-col-title, .p3-footer-tagline and .pp-mob-overlay-link, and a direct rule beats inheritance. */
.p3-nav, .pp-mob-overlay, .p3-footer, .p3-nav .p3-nav-links a, .p3-nav .p3-nav-link, .p3-nav .p3-nav-cta, .pp-mob-overlay a, .pp-mob-overlay .pp-mob-overlay-link, .pp-mob-overlay .pp-mob-overlay-cta, .p3-footer h4, .p3-footer p, .p3-footer a, .p3-footer .p3-footer-col-title, .p3-footer .p3-footer-tagline, .p3-footer .p3-footer-location, .p3-footer .p3-footer-link { font-family: 'Plus Jakarta Sans', sans-serif; }

/* ═══ Public-site nav v2 (Sep 2026). Shared by the nine public pages; source of truth is Website Folder/site-chrome/apply-nav.py, re-run it rather than editing this block by hand. Selectors carry three classes on purpose: pages own rules like .pp-mob-overlay a:last-child (0,2,1) and .dl-page a (0,1,1) that would otherwise win. ═══ */
.p3-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; display: flex; align-items: center; justify-content: space-between; gap: 0; height: auto; padding: 16px 40px; background: transparent; transition: background 0.3s, box-shadow 0.3s, backdrop-filter 0.3s; }
.p3-nav.scrolled { background: rgba(26, 26, 26, 0.95) !important; -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px) !important; box-shadow: 0 2px 20px rgba(0,0,0,0.15); }
/* height on the anchor: the compiled Webflow stylesheet sets .p3-nav-logo { height: 30px } below 768px at (0,1,0). The 36px logo then overflows a 30px box and flex-centering lands it 3px low, which was the phone-width difference against the Enterprise bar. This selector is (0,2,0) and wins. */
.p3-nav .p3-nav-logo { display: block; height: 36px; flex: none; margin: 0; padding: 0; text-decoration: none; z-index: 10; }
.p3-nav .p3-nav-logo-img, .p3-nav .p3-nav-logo img { height: 36px; max-height: 36px; width: auto; display: block; }
.p3-nav .p3-nav-links { display: flex; align-items: center; gap: 32px; margin-left: auto; }
.p3-nav .p3-nav-links a, .p3-nav .p3-nav-links .p3-nav-link { margin: 0; padding: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; white-space: nowrap; opacity: 1; transition: color 0.2s; }
.p3-nav .p3-nav-links a:hover, .p3-nav .p3-nav-links a[aria-current='page'] { color: #fff; }
.p3-nav .p3-nav-links .pp-home-desktop-hide { display: none !important; } /* the legacy homepage script (p3hpshared) still injects a Home link; keep it hidden until that script is unregistered */
.p3-nav .p3-nav-actions { display: flex; align-items: center; gap: 10px; margin-left: 32px; flex: none; }
.p3-nav .p3-nav-actions .p3-nav-btn, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn { display: inline-flex; align-items: center; justify-content: center; height: 36px; margin: 0; padding: 0 18px; border-radius: 999px; border: 1px solid transparent; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13.5px; font-weight: 600; line-height: 1; letter-spacing: 0.01em; text-decoration: none; white-space: nowrap; opacity: 1; cursor: pointer; transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease; }
.p3-nav .p3-nav-actions .p3-nav-btn:focus-visible, .pp-mob-overlay .p3-menu .p3-nav-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.p3-nav .p3-nav-actions .p3-nav-btn-enterprise, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-enterprise { background: #FAF8F6; border-color: #FAF8F6; color: #4A1020; }
.p3-nav .p3-nav-actions .p3-nav-btn-enterprise:hover, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-enterprise:hover { background: #fff; border-color: #fff; color: #2E0614; transform: translateY(-1px); box-shadow: 0 8px 20px -6px rgba(0,0,0,0.5); }
.p3-nav .p3-nav-actions .p3-nav-btn-login, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-login { background: #D93A3A; border-color: #D93A3A; color: #fff; }
.p3-nav .p3-nav-actions .p3-nav-btn-login:hover, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-login:hover { background: #C33232; border-color: #C33232; color: #fff; transform: translateY(-1px); box-shadow: 0 8px 20px -6px rgba(217,58,58,0.7); }
.p3-nav .p3-nav-actions .p3-nav-btn:active, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn:active { transform: translateY(0); box-shadow: none; }
.p3-nav .pp-mob-menu { display: none; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 44px; height: 44px; margin: -4px -12px -4px 0; padding: 0; background: none; border: 0; color: #fff; cursor: pointer; z-index: 1001; }
.p3-nav .pp-mob-menu span { display: block; width: 18px; height: 2px; margin: 0; border-radius: 2px; background: currentColor; transition: transform 0.25s ease, opacity 0.2s ease; }
.p3-nav .pp-mob-menu.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.p3-nav .pp-mob-menu.open span:nth-child(2) { opacity: 0; }
.p3-nav .pp-mob-menu.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }
/* !important on the drawer layout: the still-registered legacy homepage script (p3hpshared) injects its own .pp-mob-overlay rules AFTER this file, centered and at z-index 99, which is how the drawer came out centered and under the bar there. */
.pp-mob-overlay { position: fixed !important; inset: 0 !important; z-index: 1002 !important; display: none; flex-direction: row !important; justify-content: flex-end !important; align-items: stretch !important; gap: 0 !important; padding: 0 !important; background: rgba(12, 4, 8, 0.62) !important; opacity: 1 !important; transform: none !important; transition: none !important; }
.pp-mob-overlay.open { display: flex !important; }
.pp-mob-overlay .p3-menu-scrim, .pp-mob-overlay a.p3-menu-scrim:last-child { position: absolute; inset: 0; display: block; margin: 0; padding: 0; background: none; }
.pp-mob-overlay .p3-menu { position: relative; width: min(88vw, 340px); height: 100%; display: flex; flex-direction: column; gap: 22px; padding: 20px 20px 28px; overflow-y: auto; color: #fff; background: linear-gradient(178deg, #3a0c18 0%, #4a1020 42%, #220810 100%); box-shadow: -12px 0 40px rgba(0,0,0,0.35); animation: p3-menu-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
@keyframes p3-menu-in { from { transform: translateX(24px); opacity: 0; } to { transform: none; opacity: 1; } }
.pp-mob-overlay .p3-menu .p3-menu-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.pp-mob-overlay .p3-menu .p3-menu-logo { height: 36px; width: auto; display: block; }
.pp-mob-overlay .p3-menu .p3-menu-top .p3-menu-close { display: inline-flex; align-items: center; min-height: 40px; margin: 0; padding: 0 16px; border: 1px solid rgba(255,255,255,0.24); border-radius: 999px; background: none; color: #fff; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 600; text-decoration: none; opacity: 1; }
.pp-mob-overlay .p3-menu .p3-menu-nav { display: flex; flex-direction: column; }
.pp-mob-overlay .p3-menu .p3-menu-nav a { display: flex; align-items: center; min-height: 52px; margin: 0; padding: 0; border: 0; border-bottom: 1px solid rgba(255,255,255,0.12); border-radius: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 17px; font-weight: 500; color: rgba(255,255,255,0.9); text-decoration: none; opacity: 1; }
.pp-mob-overlay .p3-menu .p3-menu-nav a:hover, .pp-mob-overlay .p3-menu .p3-menu-nav a[aria-current='page'] { color: #fff; }
.pp-mob-overlay .p3-menu .p3-menu-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn { height: 44px; font-size: 14px; }
.pp-mob-overlay .p3-menu .p3-menu-download { margin: auto 0 0; display: grid; grid-template-columns: 56px 1fr; column-gap: 14px; align-items: center; padding: 16px 18px; border: 1px solid rgba(255,255,255,0.16); border-radius: 14px; background: rgba(255,255,255,0.07); color: #fff; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; line-height: 1.4; text-decoration: none; opacity: 1; }
/* the app icon, App Store style, so people know what to look for in the store (Pulse Launch, Oct 2026). A grid rather than a float: the title can wrap, and the text column has to stay beside the icon when it does. */
.pp-mob-overlay .p3-menu .p3-menu-download-icon { grid-row: 1 / span 2; display: block; width: 56px; height: 56px; max-width: none; margin: 0; border-radius: 13px; box-shadow: 0 6px 16px -4px rgba(0,0,0,0.5); }
.pp-mob-overlay .p3-menu .p3-menu-download-eyebrow, .pp-mob-overlay .p3-menu .p3-menu-download-title, .pp-mob-overlay .p3-menu .p3-menu-download-cta { grid-column: 2; min-width: 0; }
.pp-mob-overlay .p3-menu .p3-menu-download-eyebrow { display: block; margin-bottom: 6px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.6); }
.pp-mob-overlay .p3-menu .p3-menu-download-title { display: block; margin-bottom: 4px; font-family: 'Bricolage Grotesque', sans-serif; font-size: 18px; font-weight: 600; letter-spacing: -0.005em; color: #fff; }
.pp-mob-overlay .p3-menu .p3-menu-download-cta { display: inline-block; justify-self: start; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 600; color: #ff8a8a; }
/* About menu (Dec 13 2026). The panel is centred (not the card) so its 18px padding bridge spans the whole card width. Desktop: CSS hover with a grace period (visibility waits 0.22s before hiding, so the
   pointer can cross the gap); focus-within opens it for keyboards. Selectors carry .p3-nav .p3-nav-links (0,2,x) plus
   one more class so the bar link rules above (.p3-nav .p3-nav-links a) do not restyle the menu items. */
.p3-nav .p3-nav-links .p3-nav-dd { position: relative; display: flex; align-items: center; }
.p3-nav .p3-nav-links .p3-dd-trigger { display: inline-flex; align-items: center; gap: 6px; }
.p3-nav .p3-nav-links .p3-dd-chev { width: 10px; height: 10px; flex: none; opacity: 0.75; transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s; }
.p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-trigger, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-trigger { color: #fff; }
.p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-chev, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-chev { transform: rotate(180deg); opacity: 1; }
.p3-nav .p3-nav-links .p3-dd-panel { position: absolute; top: 100%; left: 50%; z-index: 20; padding-top: 18px; transform: translateX(-50%); visibility: hidden; pointer-events: none; transition: visibility 0s linear 0.22s; }
.p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-panel, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-panel { visibility: visible; pointer-events: auto; transition-delay: 0.06s; }
.p3-nav .p3-nav-links .p3-dd-card { width: 344px; padding: 8px; border-radius: 16px; background: rgba(40, 6, 18, 0.9); -webkit-backdrop-filter: blur(22px) saturate(140%); backdrop-filter: blur(22px) saturate(140%); border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 30px 60px -20px rgba(0,0,0,0.7); text-align: left; opacity: 0; transform: translateY(8px) scale(0.97); transform-origin: 50% 0; transition: opacity 0.2s ease 0.02s, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) 0.02s; }
.p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-card, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-card { opacity: 1; transform: none; transition-delay: 0.06s; }
.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 14px; margin: 0; padding: 11px 12px; border-radius: 10px; background: none; color: #fff; text-decoration: none; white-space: normal; opacity: 1; transition: background-color 0.2s; }
.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:hover, .p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:focus-visible { background: rgba(255,255,255,0.08); }
.p3-nav .p3-nav-links .p3-dd-card .p3-dd-ico { width: 36px; height: 36px; display: grid; place-items: center; flex: none; border-radius: 10px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.78); transition: background-color 0.25s, border-color 0.25s, color 0.25s; }
.p3-nav .p3-nav-links .p3-dd-card .p3-dd-ico svg { width: 18px; height: 18px; display: block; }
.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:hover .p3-dd-ico, .p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:focus-visible .p3-dd-ico { background: rgba(217,58,58,0.18); border-color: rgba(217,58,58,0.35); color: #fff; }
.p3-nav .p3-nav-links .p3-dd-card .p3-dd-text { display: block; min-width: 0; }
.p3-nav .p3-nav-links .p3-dd-card .p3-dd-t { display: block; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; line-height: 1.35; color: rgba(255,255,255,0.85); transition: color 0.2s; }
.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:hover .p3-dd-t, .p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:focus-visible .p3-dd-t { color: #fff; }
.p3-nav .p3-nav-links .p3-dd-card .p3-dd-d { display: block; margin-top: 2px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12.5px; font-weight: 400; line-height: 1.4; color: rgba(255,255,255,0.62); }
.p3-nav .p3-nav-links .p3-dd-card .p3-dd-arrow { width: 16px; height: 16px; display: block; color: rgba(255,255,255,0.7); opacity: 0; transform: translateX(-6px); transition: opacity 0.2s, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); }
.p3-nav .p3-nav-links .p3-dd-card a:hover .p3-dd-arrow, .p3-nav .p3-nav-links .p3-dd-card a:focus-visible .p3-dd-arrow, .p3-nav .p3-nav-links .p3-dd-card .p3-dd-foot .p3-dd-arrow { opacity: 1; transform: none; }
.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 4px 4px 0; padding: 12px 8px 6px; border-top: 1px solid rgba(255,255,255,0.12); border-radius: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; white-space: nowrap; opacity: 1; }
.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-foot:hover { color: #fff; }
.p3-nav .p3-nav-links .p3-dd-card a:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
/* Drawer: About as a chevron row. ::details-content animates the height where supported; elsewhere it opens at once. */
.pp-mob-overlay .p3-menu { interpolate-size: allow-keywords; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc { margin: 0; padding: 0; border: 0; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc summary { display: flex; align-items: center; justify-content: space-between; min-height: 52px; margin: 0; padding: 0; list-style: none; cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.12); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 17px; font-weight: 500; color: rgba(255,255,255,0.9); }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc summary::-webkit-details-marker { display: none; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc summary:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc .p3-dd-chev { width: 12px; height: 12px; flex: none; transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-dd-chev { transform: rotate(180deg); }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc::details-content { block-size: 0; overflow: hidden; transition: block-size 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), content-visibility 0.35s allow-discrete; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open]::details-content { block-size: auto; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc-body { display: flex; flex-direction: column; padding: 6px 0 8px; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc-body a { display: flex; align-items: center; gap: 12px; min-height: 48px; margin: 0; padding: 0 0 0 4px; border: 0; border-radius: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px; font-weight: 500; color: rgba(255,255,255,0.88); text-decoration: none; opacity: 1; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a { animation: p3-acc-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a:nth-child(2) { animation-delay: 0.04s; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a:nth-child(3) { animation-delay: 0.08s; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a:nth-child(4) { animation-delay: 0.12s; }
@keyframes p3-acc-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc-body a:hover, .pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc-body a[aria-current='page'] { color: #fff; }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-acc-ico { width: 32px; height: 32px; display: grid; place-items: center; flex: none; border-radius: 9px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.78); }
.pp-mob-overlay .p3-menu .p3-menu-nav .p3-acc-ico svg { width: 16px; height: 16px; display: block; }
@media (prefers-reduced-motion: reduce) {
  .p3-nav .p3-nav-links .p3-dd-card, .p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-card, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-card { transform: none; transition: opacity 0.01s; }
  .pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc::details-content { transition: none; }
  .pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a { animation: none; }
}
@media (max-width: 991px) {
  .p3-nav .pp-mob-menu { display: flex; }
  .p3-nav .p3-nav-links, .p3-nav .p3-nav-actions { display: none !important; }
  .p3-nav { padding: 16px !important; height: 64px !important; }
  .p3-nav .p3-nav-logo-img, .p3-nav .p3-nav-logo img { max-height: 36px !important; height: 36px !important; }
}
`;
  document.head.appendChild(style);

  /* ── 2. Fonts ───────────────────────────────────────────────────────── */
  var fontPreconnect = document.createElement('link');
  fontPreconnect.rel = 'preconnect';
  fontPreconnect.href = 'https://fonts.gstatic.com';
  fontPreconnect.crossOrigin = 'anonymous';
  document.head.appendChild(fontPreconnect);
  var fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Plus+Jakarta+Sans:wght@400..800&display=swap';
  document.head.appendChild(fontLink);

  /* ── 3. Nav + mobile overlay (body-level siblings) ──────────────────── */
  var nav = document.createElement('div');
  nav.id = 'p3nav';
  nav.className = 'p3-nav';
  nav.innerHTML = `<a href="https://www.pulseofp3.org/" class="p3-nav-logo" aria-label="Pulse of Perseverance Project"><img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg" alt="P3 - Pulse of Perseverance" class="p3-nav-logo-img"></a>
  <div class="p3-nav-links">
    <a href="https://www.pulseofp3.org/for-students" class="p3-nav-link">For Students</a>
    <a href="https://www.pulseofp3.org/for-mentors" class="p3-nav-link">For Mentors</a>
    <a href="https://www.pulseofp3.org/platform" class="p3-nav-link">Platform</a>
    <div class="p3-nav-dd"><a href="https://www.pulseofp3.org/about/about" class="p3-nav-link p3-dd-trigger">About<svg class="p3-dd-chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></a><div class="p3-dd-panel"><div class="p3-dd-card"><a class="p3-dd-item" href="https://www.pulseofp3.org/donate"><span class="p3-dd-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5c-.3 0-8.5-4.6-8.5-10.6A4.6 4.6 0 0 1 12 7.3a4.6 4.6 0 0 1 8.5 2.6c0 6-8.2 10.6-8.5 10.6z"/></svg></span><span class="p3-dd-text"><span class="p3-dd-t">Donate</span><span class="p3-dd-d">Fund mentorship and scholarships</span></span><svg class="p3-dd-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a><a class="p3-dd-item" href="https://www.pulseofp3.org/scholarships"><span class="p3-dd-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6v4.2c1.4 1.5 3.4 2.2 5.5 2.2s4.1-.7 5.5-2.2v-4.2"/><path d="M21.5 9.5v5"/></svg></span><span class="p3-dd-text"><span class="p3-dd-t">Scholarships</span><span class="p3-dd-d">Monthly awards for P3 students</span></span><svg class="p3-dd-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a><a class="p3-dd-item" href="https://www.pulseofp3.org/news"><span class="p3-dd-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h3.5l2.5-6 4 12 2.5-6H21"/></svg></span><span class="p3-dd-text"><span class="p3-dd-t">Pulse Network</span><span class="p3-dd-d">News, stories and platform updates</span></span><svg class="p3-dd-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a><a class="p3-dd-foot" href="https://www.pulseofp3.org/about/about"><span>About P3, our story and team</span><svg class="p3-dd-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></div></div></div>
  </div>
  <div class="p3-nav-actions">
    <a href="https://enterprise.pulseofp3.org/overview" class="p3-nav-btn p3-nav-btn-enterprise">Enterprise</a>
    <a href="https://platform.pulseofp3.org/" class="p3-nav-btn p3-nav-btn-login">Login</a>
  </div>
  <button type="button" class="pp-mob-menu" id="hamburger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>`;
  document.body.insertBefore(nav, document.body.firstChild);

  var overlay = document.createElement('div');
  overlay.id = 'pp-mob-overlay';
  overlay.className = 'pp-mob-overlay';
  overlay.innerHTML = `<a class="p3-menu-scrim" href="javascript:void(0)" aria-hidden="true" tabindex="-1"></a>
  <div class="p3-menu" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="p3-menu-top">
      <img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg" alt="P3" class="p3-menu-logo">
      <a class="p3-menu-close" href="javascript:void(0)" role="button">Close</a>
    </div>
    <nav class="p3-menu-nav" aria-label="Site">
      <a href="https://www.pulseofp3.org/for-students">For Students</a>
      <a href="https://www.pulseofp3.org/for-mentors">For Mentors</a>
      <a href="https://www.pulseofp3.org/platform">Platform</a>
      <details class="p3-menu-acc"><summary>About<svg class="p3-dd-chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></summary><div class="p3-menu-acc-body"><a href="https://www.pulseofp3.org/about/about"><span class="p3-acc-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10.3 5.2 7.8 4.5 4 4.5v13c3.8 0 6.3.7 8 2 1.7-1.3 4.2-2 8-2v-13c-3.8 0-6.3.7-8 2z"/><path d="M12 6.5v13"/></svg></span>Our story</a><a href="https://www.pulseofp3.org/donate"><span class="p3-acc-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5c-.3 0-8.5-4.6-8.5-10.6A4.6 4.6 0 0 1 12 7.3a4.6 4.6 0 0 1 8.5 2.6c0 6-8.2 10.6-8.5 10.6z"/></svg></span>Donate</a><a href="https://www.pulseofp3.org/scholarships"><span class="p3-acc-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6v4.2c1.4 1.5 3.4 2.2 5.5 2.2s4.1-.7 5.5-2.2v-4.2"/><path d="M21.5 9.5v5"/></svg></span>Scholarships</a><a href="https://www.pulseofp3.org/news"><span class="p3-acc-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h3.5l2.5-6 4 12 2.5-6H21"/></svg></span>Pulse Network</a></div></details>
    </nav>
    <div class="p3-menu-actions">
      <a href="https://enterprise.pulseofp3.org/overview" class="p3-nav-btn p3-nav-btn-enterprise">Enterprise</a>
      <a href="https://platform.pulseofp3.org/" class="p3-nav-btn p3-nav-btn-login">Login</a>
    </div>
    <a class="p3-menu-download" href="https://www.pulseofp3.org/download">
      <img src="data:image/jpeg;base64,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" alt="" class="p3-menu-download-icon">
      
      <span class="p3-menu-download-title">Pulse Launch</span>
      <span class="p3-menu-download-cta">Download the app</span>
    </a>
  </div>`;
  document.body.insertBefore(overlay, nav.nextSibling);

  /* ── 4. The document ────────────────────────────────────────────────── */
  var root = document.createElement('div');
  root.id = 'tp-root';
  root.innerHTML = `
    <header class="tp-hero">
      <div class="tp-hero-inner">
        <p class="tp-eyebrow">Pulse of Perseverance Project</p>
        <h1>Terms &amp; <span class="accent">Policies</span></h1>
        <p>How the P3 app, website and services work, what we do with your information, and what we expect of everyone who uses them.</p>
        <span class="tp-updated">Last updated November 12, 2026</span>
      </div>
    </header>
    <div class="tp-body">
      <aside class="tp-toc" aria-label="Contents">
        <p class="tp-toc-title">Contents</p>
        <div class="tp-toc-inner"><a href="#overview">Overview</a><a href="#account-membership">Account &amp; Membership</a><a href="#user-content">User Content</a><a href="#community-guidelines">Community Guidelines</a><a href="#information-we-collect">Information We Collect</a><a href="#how-we-use-your-information">How We Use Your Information</a><a href="#information-sharing-disclosure">Information Sharing &amp; Disclosure</a><a href="#ai-assisted-features">AI-Assisted Features</a><a href="#data-security">Data Security</a><a href="#minor-children-policy">Minor / Children Policy</a><a href="#changes-to-our-terms-policies">Changes to our Terms &amp; Policies</a><a href="#conflict-of-interest">Conflict of Interest</a><a href="#external-communications-policy">External Communications Policy</a><a href="#media-consent-policy">Media Consent Policy</a><a href="#intellectual-property">Intellectual Property</a><a href="#liability-limitations-disclaimer">Liability Limitations &amp; Disclaimer</a><a href="#indemnification">Indemnification</a><a href="#whistleblower-policy">Whistleblower Policy</a><a href="#mentor-moderation-review">Mentor Moderation / Review</a><a href="#termination">Termination</a><a href="#governing-law">Governing Law</a><a href="#contact-us">Contact Us</a></div>
      </aside>
      <div class="tp-doc"><section class="tp-section" id="overview"><h2>Overview</h2><p>Welcome to the Pulse of Perseverance Mentoring App (“App”, “Service”, “we”, “us”, or “our”). These Terms and Policies govern your use of our mobile application, website, and services. They also outline how we protect your personal information and define legal expectations for all users, partners, mentors, and employees. By accessing or using our services, you agree to these Terms and Policies. If you do not agree, please discontinue use.</p></section><section class="tp-section" id="account-membership"><h2>Account &amp; Membership</h2><p>By creating an account on our App, you agree to provide accurate, complete, and updated information. You are responsible for maintaining the confidentiality of your account and password, including but not limited to the restriction of access to your computer and/or account. You agree to accept responsibility for any and all activities or actions that occur under your account and/or password, whether your password is with our App or a third-party service. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.</p></section><section class="tp-section" id="user-content"><h2>User Content</h2><p>The App allows you to post, link, store, share, and otherwise make available certain information, text, graphics, videos, or other material (“Content”). You are responsible for the Content that you post on or through the App, including its legality, reliability, and appropriateness.</p></section><section class="tp-section" id="community-guidelines"><h2>Community Guidelines</h2><p>Welcome to the Pulse of Perseverance Mentoring App! Our community is built on the principles of support, growth, and respect. To ensure a positive experience for all users, we have established the following community guidelines:</p><p><strong>1. Respect and Inclusivity:</strong></p><ul><li>Treat all members of the community with kindness, empathy, and respect.</li><li>Embrace diversity and inclusivity. Discrimination, harassment, hate speech, or any form of intolerance will not be tolerated.</li></ul><p><strong>2. Confidentiality:</strong></p><ul><li>Respect the privacy and confidentiality of all conversations and information shared within the app.</li><li>Do not disclose personal or sensitive information of other users without their explicit consent.</li></ul><p><strong>3. Professionalism:</strong></p><ul><li>Maintain a professional and constructive attitude in all interactions.</li><li>Avoid engaging in any behavior that may be perceived as unprofessional or inappropriate.</li></ul><p><strong>4. Feedback and Communication:</strong></p><ul><li>Provide constructive feedback and communicate openly and honestly with your mentor or mentee.</li><li>Use respectful language and tone in all communications, whether through messaging or video calls.</li></ul><p><strong>5. Safety and Boundaries:</strong></p><ul><li>Prioritize your safety and well-being at all times.</li><li>Set clear boundaries and communicate them to your mentor or mentee. Respect each other’s boundaries and personal space.</li></ul><p><strong>6. Compliance with App Policies:</strong></p><ul><li>Adhere to all terms of service, community guidelines, and policies set forth by Pulse of Perseverance Mentoring App.</li><li>Report any violations of these guidelines or suspicious activity to the app administrators promptly.</li></ul><p><strong>7. Positive Contribution:</strong></p><ul><li>Contribute positively to the community by sharing knowledge, experiences, and resources.</li><li>Support and uplift fellow members by offering encouragement, motivation, and guidance.</li></ul><p>By using Pulse of Perseverance Mentoring App, you agree to abide by these community guidelines. Failure to comply with these guidelines may result in disciplinary action, including account suspension or termination.</p><p>Thank you for being a part of our mentoring community and for your commitment to creating a supportive and empowering environment for all users.</p></section><section class="tp-section" id="information-we-collect"><h2>Information We Collect</h2><p><strong>Information You Provide:</strong> When you register an account, we may collect personal information such as your name, email address, profile picture, and other information you choose to provide. When you use the App’s features, such as messaging or video calls, we collect the content of your communications and any other information you voluntarily share.</p><p>This includes the career timeline you build, a CV you choose to upload for review, and your conversations with the Pulse assistant. These are stored on your P3 account so they are available to you on any device you sign in to.</p><p><strong>Automatically Collected Information:</strong> When you use the App, we may automatically collect certain information, including your device type, operating system, unique device identifiers, IP address, and usage data.</p></section><section class="tp-section" id="how-we-use-your-information"><h2>How We Use Your Information</h2><p><strong>To Provide Services:</strong> We use your information to provide the mentoring services offered through the App, including matching mentors with mentees, facilitating communications, and tracking progress.</p><p><strong>Personalisation:</strong> We may use your information to personalize your experience within the App, such as recommending relevant mentors or resources.</p><p><strong>Communication:</strong> We may use your contact information to send you important notifications, updates, or promotional messages related to the App.</p></section><section class="tp-section" id="information-sharing-disclosure"><h2>Information Sharing &amp; Disclosure</h2><p><strong>With Mentors/Mentees:</strong> Your profile information and communications may be shared with your mentor/mentee to facilitate the mentoring relationship.</p><p><strong>With an institution you join:</strong> If you add a school, college or organization to your profile, that institution's administrators can see that you joined, your first name and last initial, when you joined, and whether you have a mentor. Everything else they see about students is a group figure covering ten or more students. They never see your email, your phone number, your messages or anything you write in P3. You can remove the institution from your profile at any time.</p><p><strong>Service Providers:</strong> We may share your information with third-party service providers who assist us in operating the App and providing services, such as hosting, analytics, and customer support.</p><p><strong>Legal Compliance:</strong> We may disclose your information in response to lawful requests from government authorities or as required by applicable law.</p></section><section class="tp-section" id="ai-assisted-features"><h2>AI-Assisted Features</h2><p>Certain optional features — such as career-pathway discovery, CV review, and the Pulse assistant — use third-party artificial-intelligence services to generate personalized guidance. When you choose to use one of these features, the information you provide for it (for example, your profile details, your questions, or CV text you upload) is transmitted to our sub-processors — Anthropic, PBC (AI processing) and Cloudflare, Inc. (application delivery and secure request relay) — solely to generate your results. Anthropic processes this information under commercial terms that do not use your data to train its models. We do not use these features to make automated decisions that produce legal or similarly significant effects about you.</p><p>Messages you send in Conversations are also checked by Anthropic's AI service before they are delivered, to help keep students safe. Only the message and any link you share are sent for this check. The P3 app asks for your permission before it shares any of your information with Anthropic, and you can turn this off at any time in Account settings.</p><p>Your Pulse conversations are saved to your P3 account rather than to one device, so a conversation you start on your phone is there when you sign in on the web, and the reverse. You can archive any conversation from either app. Archiving removes it from your conversations on every device you use and deletes it permanently after 30 days, and you can restore it yourself at any point in those 30 days. Nobody at P3 can read your conversations, and they are excluded from the reports we run on our own usage.</p><p>The Pulse assistant does not retain a memory of its own between replies. Each time it answers, we send it the profile information you have given P3 and the conversation on screen, and it keeps nothing afterwards. Pulse and in-app messaging with mentors are available only to users aged 18 and over.</p></section><section class="tp-section" id="data-security"><h2>Data Security</h2><p>We implement security measures to protect your information from unauthorized access, alteration, disclosure, or destruction.</p></section><section class="tp-section" id="minor-children-policy"><h2>Minor / Children Policy</h2><p>The App is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe that a child under 13 has provided us with personal information, please contact us immediately.</p><p>Separately, the Pulse assistant and in-app messaging between mentors and mentees are limited to users aged 18 and over, and the App enforces this.</p></section><section class="tp-section" id="changes-to-our-terms-policies"><h2>Changes to our Terms &amp; Policies</h2><p>We reserve the right to update or modify our Terms &amp; Policies at any time. Any changes will be effective upon posting the revised policy within the App. Your continued use of the App after the changes constitutes your acceptance of the revised Terms &amp; Policies.</p></section><section class="tp-section" id="conflict-of-interest"><h2>Conflict of Interest</h2><p>The purpose of this Conflict of Interest Policy is to ensure that decisions made at Pulse of Perseverance (P3) are based on the best interests of the organization and its mission to empower youth through mentorship and opportunity, and not on personal gain.</p><p>P3 expects all individuals affiliated with the organization - including board members, employees, mentors, and volunteers - to uphold the highest standards of ethical conduct. Individuals must avoid situations where their personal, financial, or professional interests conflict with, or could be perceived to conflict with, the interests of P3 or compromise their ability to make impartial decisions.</p><p>Having a conflict of interest does not necessarily amount to a breach in policy, however, failure to disclose a conflict of interest may constitute a breach. This policy is not intended to prevent relationships or activities that could benefit P3, but rather to ensure that any potential conflicts are disclosed, reviewed, and managed responsibly. The guiding principle is transparency. Conflicts must be addressed early and openly to maintain the trust of our students, mentors, supporters, and community.</p><p><strong>Definition of Conflict of Interest:</strong> A conflict of interest arises when a person covered by this policy has a personal, professional, or financial interest that could interfere with their duty to act in the best interests of P3. Conflicts may be actual, perceived, or potential. Examples include (but are not limited to):</p><p class="tp-bullet">Having a financial interest in a company doing business with P3</p><p class="tp-bullet">Receiving gifts or favors that could influence decision-making</p><p class="tp-bullet">Family or romantic relationships that affect hiring, mentoring, or partnerships</p><p class="tp-bullet">Using P3 resources or confidential information for personal benefit</p><p><strong>Duty to Disclose:</strong> Covered individuals must promptly disclose any actual or potential conflict of interest in writing to the CEO/President. This includes disclosing: outside employment or consulting arrangements, related-party transactions, personal relationships with partners, mentees/mentors, or donors that extend beyond program scope, etc.</p><p><strong>Process for Handling Conflicts:</strong> The individual must recuse themselves from any discussions or decisions related to the conflict. The conflict will be reviewed by the CEO/President (or Board if it involves leadership). A written record of the disclosure and decision will be maintained. In serious cases, corrective action may include termination of the relationship or position.</p><p><strong>Confidentiality:</strong> Information disclosed in connection with a conflict of interest will be kept confidential, shared only with those involved in the review and resolution process.</p><p><strong>Annual Acknowledgment:</strong> All board members and staff must agree to this policy annually to affirm that they have received, read, and understood this policy, agree to comply with it, and promptly disclose any potential conflicts.</p><p>Questions about this policy or specific situations should be directed to: drmax@pulseofp3.org</p></section><section class="tp-section" id="external-communications-policy"><h2>External Communications Policy</h2><p>Pulse of Perseverance (P3) is committed to telling powerful stories that reflect the spirit and impact of our mission — while protecting the dignity and privacy of the students, mentors, staff, and partners who make our work possible. Our Media &amp; Communications Policy outlines how content such as images, videos, audio recordings, and testimonials may be used across platforms, and how requests for such content are to be managed internally and externally.</p><p>Use of Stakeholder Media by P3 Staff</p><p>All media involving P3 stakeholders including students, mentors, families, staff, and partners; must be used in a respectful, mission-aligned manner. Staff are permitted to use images, videos, recordings, and testimonials only if the individuals have agreed to P3’s Media Consent Agreement via app registration, employment contract, or another approved channel. However, even with consent in place, no media may be posted or published on social media, websites, reports, or any public platform without seeking prior approval from P3 leadership or the designated communications lead. This includes internally produced photos, interviews, or program footage.</p><p>Requests from External Media or Vendors</p><p>All inquiries from journalists, media outlets, or external vendors seeking access to P3 images, interviews, quotes, or testimonials must be directed to team@pulseofp3.org. No member of staff, mentor, student, or affiliate is authorized to speak on behalf of P3 or share media content externally without written approval; and the P3 leadership team must review all requests to ensure accuracy, alignment with our mission, and the appropriate use of personal stories and likenesses.</p><p>Use of P3 Media by External Partners</p><p>Third-party vendors, contractors, or collaborators who have access to media involving P3 stakeholders (e.g., videographers, photographers, designers) must adhere to this policy as well as our brand guidelines; and may not use, publish, or distribute any such content without prior written approval from P3. Once again, all use of images or testimonials must align with P3’s values and brand standards.</p><p>Use of Brand Assets and Logos</p><p>The Pulse of Perseverance name, logo, and visual identity are the intellectual property of the organization and may not be used by external parties without express written permission. Approved partners may request brand assets for campaigns or events at team@pulseofp3.org</p><p>Dignity and Accuracy</p><p>Whether content is created by internal staff or third parties, all media must portray individuals with dignity and respect. Images or stories should not be edited or framed in a way that distorts context, promotes stereotypes, or exploits participants.</p></section><section class="tp-section" id="media-consent-policy"><h2>Media Consent Policy</h2><p>By registering with the Pulse of Perseverance (P3) mobile app, programs, and platform, I hereby grant permission to P3 and its authorized representatives to use my name, image, likeness, voice, and/or written or recorded testimonials in promotional, educational, and informational materials. This includes, but is not limited to: photographs, videos, recordings, testimonials/quotes, and other forms of media captured or submitted via the platform and/or scholarship application process.</p><p>I understand that these materials may be used in print, online, and digital formats, including the P3 website, social media, presentations, newsletters, fundraising campaigns, and reports shared with funders, partners, or the public. I also understand that my image or words may be edited, copied, exhibited, or distributed and waive any right to inspect or approve the finished product.</p><p>This consent is granted voluntarily and without expectation of compensation. I acknowledge that participation in P3 programs is not conditioned upon providing media consent, and that I may withdraw my consent at any time by contacting team@pulseofp3.org. Upon withdrawal, P3 will make reasonable efforts to discontinue use of my likeness or testimonials in future publications. By registering for and using the P3 mobile app, I acknowledge that I have read and understood this Media Consent Policy and agree to its terms.</p></section><section class="tp-section" id="intellectual-property"><h2>Intellectual Property</h2><p>Users retain ownership of the content they create and upload to the Pulse of Perseverance platform. This includes, but is not limited to, videos, graphics, and written content. By submitting content to the platform, users grant Pulse of Perseverance a non-exclusive, royalty-free, perpetual, irrevocable, worldwide license to use, distribute, reproduce, display, and perform the content in connection with promoting and operating the App and its services. This license allows P3 to share content internally and externally for educational, promotional, and operational purposes while acknowledging and respecting the creator’s ownership.</p></section><section class="tp-section" id="liability-limitations-disclaimer"><h2>Liability Limitations &amp; Disclaimer</h2><p>Pulse of Perseverance is not liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of, or inability to use, the App or any user-generated content therein. We do not endorse or take responsibility for the accuracy or reliability of any content posted by users or third parties. Interactions between users, mentors, or third-party service providers are solely the responsibility of the individuals involved, and Pulse of Perseverance disclaims all liability arising from such interactions.</p></section><section class="tp-section" id="indemnification"><h2>Indemnification</h2><p>As a registered user, you agree to defend, indemnify, and hold harmless Pulse of Perseverance, its officers, directors, employees, and agents from and against any claims, actions, or demands, including legal and accounting fees, arising or resulting from your breach of these Terms, your misuse of the App, or your infringement of any intellectual property or other rights of any third party. This includes claims resulting from user-generated content that is unlawful, harmful, defamatory, or otherwise objectionable.</p></section><section class="tp-section" id="whistleblower-policy"><h2>Whistleblower Policy</h2><p>Pulse of Perseverance (P3) is committed to maintaining a culture of integrity, accountability, and transparency. This Whistleblower Policy is designed to encourage anyone affiliated with P3 - including board members, partners, and employees to report concerns about unethical, illegal, or improper conduct without fear of retaliation.</p><p>Concerns may include financial fraud, discrimination, harassment, policy violations, or behavior that puts students or staff at risk. P3 prohibits any form of retaliation against individuals who report in good faith. All reports will be taken seriously, handled with discretion, and investigated promptly. False reports made knowingly are discouraged and may result in disciplinary action. This policy is shared during initial onboarding and reviewed annually to ensure it remains clear and accessible to everyone involved with the organisation.</p><p><strong>Reports can be made confidentially or anonymously by email:</strong> team@pulseofp3.org</p></section><section class="tp-section" id="mentor-moderation-review"><h2>Mentor Moderation / Review</h2><p>To support the safety and well-being of the students we serve, every mentor who applies to join the Pulse of Perseverance (P3) platform goes through a profile review by P3 staff before being approved. A mentor cannot be matched with a student until P3 has approved them.</p><p>P3 does not currently have a formal background check process for mentors. We work closely with partner organizations, such as mentoring nonprofits, employers and universities, that vet their own mentors before onboarding them into P3, and those organizations may require their own screening for mentors who work with their participants. If P3 introduces its own background checks, these Terms will say so before they begin.</p><p>Approval is not a guarantee of any mentor’s conduct. Students can report or block a mentor in the App at any time. P3 reserves the right to decline, suspend or remove any mentor whose conduct or information is inconsistent with our mission to provide a safe and supportive environment for youth.</p><p>Information a mentor provides for the review is handled confidentially and used solely to determine eligibility to mentor on the platform. By applying to be a mentor, individuals consent to this review and agree to provide any information P3 reasonably requests to complete it. If the review is successful, approval is granted by the P3 administrative platform lead and the mentor is notified by email.</p><p>Further questions, or procedural appeals should be directed to: team@pulseofp3.org</p></section><section class="tp-section" id="termination"><h2>Termination</h2><p>We may terminate or suspend your account and bar access to the App immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.</p></section><section class="tp-section" id="governing-law"><h2>Governing Law</h2><p>These Terms shall be governed and construed in accordance with the laws of the United States of America (USA), without regard to its conflict of law provisions.</p></section><section class="tp-section" id="contact-us"><h2>Contact Us</h2><p>If you have any questions about these Terms &amp; Policies:</p><p class="tp-bullet"><strong>General Enquiries:</strong> <a href="mailto:thomas@pulseofp3.org">thomas@pulseofp3.org</a></p><p class="tp-bullet"><strong>Privacy &amp; Media Inquiries:</strong> <a href="mailto:team@pulseofp3.org">team@pulseofp3.org</a></p><p class="tp-bullet"><strong>Conflict of Interest:</strong> <a href="mailto:drmax@pulseofp3.org">drmax@pulseofp3.org</a></p></section></div>
    </div>
  `;
  document.body.insertBefore(root, document.body.lastChild);

  /* ── 5. Footer (body-level sibling) ─────────────────────────────────── */
  var footer = document.createElement('section');
  footer.className = 'p3-footer';
  footer.innerHTML = `<div class="p3-footer-grid"><div class="p3-footer-brand"><img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg" loading="lazy" alt="P3 - Pulse of Perseverance" class="p3-footer-logo"><p class="p3-footer-tagline">Unlocking life-changing opportunities for young visionaries. Free on iOS &amp; Android.</p><p class="p3-footer-location">Chicago, IL &middot; Founded 2018</p><a href="https://www.pulseofp3.org/about/contact" class="p3-footer-link p3-footer-contact" style="align-self:flex-start">Contact Us</a></div><div class="p3-footer-col"><h4 class="p3-footer-col-title">Platform</h4><a href="https://pulseofp3.org/for-students" class="p3-footer-link">For Students</a><a href="https://enterprise.pulseofp3.org/overview" class="p3-footer-link">For Institutions</a><a href="https://pulseofp3.org/for-mentors" class="p3-footer-link">For Mentors</a><a href="https://pulseofp3.org/scholarships" class="p3-footer-link">Scholarships</a></div><div class="p3-footer-col"><h4 class="p3-footer-col-title">About</h4><a href="https://pulseofp3.org/about/about" class="p3-footer-link">Our Story</a><a href="https://pulseofp3.org/about/about#team" class="p3-footer-link">Team</a><a href="https://drive.google.com/file/d/1Z4Ut00CNDaDnOla9-gCBinfzL8AKMzG2/view?usp=drive_link" class="p3-footer-link" target="_blank" rel="noopener">Annual Report</a><a href="/about/about#press" class="p3-footer-link">Press</a></div><div class="p3-footer-col"><h4 class="p3-footer-col-title">Connect</h4><a href="https://www.instagram.com/pulseofp3/" class="p3-footer-link">Instagram</a><a href="https://www.linkedin.com/company/pulseofperseverance/" class="p3-footer-link">LinkedIn</a><a href="https://www.youtube.com/@PulseofPerseverance" target="_blank" class="p3-footer-link">YouTube</a><a href="https://pulseofp3.org/donate" class="p3-footer-link">Donate</a></div></div><div class="p3-footer-bottom" style="display:flex;justify-content:center;align-items:center;gap:4px;padding-top:24px;flex-wrap:wrap;"><p style="margin:0;color:rgba(255,255,255,0.4);font-size:12px;">&copy; 2026 Pulse of Perseverance Project. All rights reserved.</p><a href="https://www.pulseofp3.org/app-terms-conditions" class="p3-footer-link" style="font-size:12px;text-decoration:underline;color:rgba(255,255,255,0.4);">Terms &amp; Policies</a></div>`;
  document.body.appendChild(footer);

  /* ── 6. Behaviour ───────────────────────────────────────────────────── */
  window.addEventListener('scroll', function() {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  var hamburger = document.getElementById('hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', function() {
      overlay.classList.toggle('open');
      hamburger.classList.toggle('open');
    });
  }
  overlay.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', function() {
      overlay.classList.remove('open');
      if (hamburger) hamburger.classList.remove('open');
    });
  });

  /* Contents rail follows the reader.

     This was an IntersectionObserver watching a thin band under the nav, and
     it marked the section BEFORE the one being read. The band was the top
     156px of the viewport, so a normal-length section centred on screen sat
     entirely below it and the band still held the tail of the section above.
     Measured on staging: 2 of 21 sections marked correctly, and the two that
     worked were the only ones taller than the viewport.

     So read the positions instead. The current section is the last one whose
     top has passed a reading line just below the nav, which is true wherever
     the section starts and however tall it is. */
  var links = {};
  var order = [];
  root.querySelectorAll('.tp-toc a').forEach(function(a) {
    var id = a.getAttribute('href').slice(1);
    links[id] = a;
    order.push(id);
  });
  var sections = order.map(function(id) { return document.getElementById(id); });
  var READING_LINE = 130; /* the nav is 82px tall; clear it, then a little air */
  var ticking = false;

  function markCurrent() {
    ticking = false;
    /* Before the first heading reaches the line, the reader is in the first
       section, not in none of them. */
    var current = order[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].getBoundingClientRect().top <= READING_LINE) {
        current = order[i];
      }
    }
    /* The last sections are shorter than the run of page left below them, so
       they can never reach the line. At the bottom, the last one is what is
       being read. */
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = order[order.length - 1];
    }
    order.forEach(function(id) {
      links[id].classList.toggle('tp-current', id === current);
    });
  }
  function requestMark() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(markCurrent);
  }
  window.addEventListener('scroll', requestMark, { passive: true });
  window.addEventListener('resize', requestMark);
  markCurrent();

  /* A deep link from another page (/app-privacy-policy sends readers to the
     privacy sections) lands on the right heading once the page is built. */
  if (window.location.hash) {
    var target = root.querySelector(window.location.hash);
    if (target) setTimeout(function() { target.scrollIntoView(); }, 60);
  }
})();

/* p3-rail:start */
/* p3-rail v1.3 (Nov 12 2026). Source: Website Folder/site-chrome/rail.js, applied by apply-rail.py.
   Safari paints its own chrome in the page's body background colour: the side rail on a folded
   iPhone Duo, the bars on other iPhones, the overscroll area. The body was white, so a maroon
   hero looked cut off beside a white rail. This keeps the body colour in step with the sections
   at the right edge of the view, so the rail continues the page. Touch devices only. Nothing the
   visitor sees inside the page changes: body children that relied on the white body get it
   as their own background first.
   v1.1: the colour BLENDS between two sections as their boundary crosses the middle half of the
   view (it used to flip at the midpoint), and the first colour fades in as soon as the hero
   lands. Measured on the Duo: Safari's rail follows per-frame changes and CSS transitions in
   step with the page.
   v1.2: understands a preset first-paint colour (see sync).
   v1.3: forces a 1px repaint with each colour change so Safari applies it at once (see sync). */
(function () {
  if (window.__p3Rail) return;
  window.__p3Rail = 1;
  if (!window.matchMedia || !window.matchMedia('(pointer: coarse)').matches) return;
  if (!document.elementsFromPoint) return;
  var MEDIA = [50, 18, 28, 1]; // behind a full-bleed photo or video: the heroes' dark maroon
  var FADE = 'background-color .35s ease';
  var orig = null, last = '', queued = false, scrolled = false, canFade = null, ping = null;
  var cache = typeof WeakMap === 'function' ? new WeakMap() : null;

  function parse(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c || '');
    if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
    if (p.length < 3 || isNaN(p[0])) return null;
    return [p[0], p[1], p[2], p.length > 3 && !isNaN(p[3]) ? p[3] : 1];
  }
  function gradient(layer) {
    var stops = layer.match(/rgba?\([^)]+\)/g);
    if (!stops) return null;
    var r = 0, g = 0, b = 0, a = 0, n = 0;
    for (var i = 0; i < stops.length; i++) {
      var c = parse(stops[i]);
      if (!c) continue;
      r += c[0] * c[3]; g += c[1] * c[3]; b += c[2] * c[3]; a += c[3]; n++;
    }
    if (!n || a === 0) return null;
    return [r / a, g / a, b / a, a / n];
  }
  // background-image is a comma list of layers, top first; split it outside parentheses.
  function split(img) {
    var out = [], depth = 0, start = 0;
    for (var i = 0; i < img.length; i++) {
      var ch = img.charAt(i);
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === ',' && depth === 0) { out.push(img.slice(start, i)); start = i + 1; }
    }
    out.push(img.slice(start));
    return out;
  }
  // One element's paint, top first. MEDIA marks a full-bleed photo or video.
  function layersOf(el, vw) {
    if (cache) { var hit = cache.get(el); if (hit) return hit; }
    var cs = getComputedStyle(el), out = [];
    if (cs.visibility !== 'hidden' && parseFloat(cs.opacity) >= 0.05) {
      var wide = el.getBoundingClientRect().width >= vw * 0.9;
      var tag = el.tagName;
      if (tag === 'IMG' || tag === 'VIDEO' || tag === 'CANVAS' || tag === 'PICTURE') {
        if (wide) out.push(MEDIA);
      } else {
        var img = cs.backgroundImage || 'none';
        if (img !== 'none') {
          var parts = split(img);
          for (var i = 0; i < parts.length; i++) {
            if (parts[i].indexOf('gradient') !== -1) { var gr = gradient(parts[i]); if (gr) out.push(gr); }
            else if (parts[i].indexOf('url(') !== -1 && wide) out.push(MEDIA);
          }
        }
        var bg = parse(cs.backgroundColor);
        if (bg && bg[3] > 0.02) out.push(bg);
      }
    }
    if (cache) cache.set(el, out);
    return out;
  }
  // The colour at the right edge of the view, y px down.
  function colourAt(y, vw) {
    var stack = document.elementsFromPoint(vw - 3, Math.round(y));
    var layers = [], base = [orig[0], orig[1], orig[2]], done = false;
    for (var i = 0; i < stack.length && !done; i++) {
      var el = stack[i];
      if (el === document.body || el === document.documentElement) break;
      var ls = layersOf(el, vw);
      for (var j = 0; j < ls.length; j++) {
        if (ls[j] === MEDIA) {
          // A photo under a mostly opaque wash reads as the wash; otherwise as the heroes' maroon.
          var cov = 0, acc = [0, 0, 0];
          for (var m = layers.length - 1; m >= 0; m--) {
            var t = layers[m], ta = Math.min(1, t[3]);
            acc = [t[0] * ta + acc[0] * (1 - ta), t[1] * ta + acc[1] * (1 - ta), t[2] * ta + acc[2] * (1 - ta)];
            cov = ta + cov * (1 - ta);
          }
          base = cov >= 0.6 ? [acc[0] / cov, acc[1] / cov, acc[2] / cov] : [MEDIA[0], MEDIA[1], MEDIA[2]];
          done = true; break;
        }
        layers.push(ls[j]);
        if (ls[j][3] >= 0.98) { done = true; break; }
      }
    }
    var c = base;
    for (var k = layers.length - 1; k >= 0; k--) {
      var l = layers[k], a = Math.min(1, l[3]);
      c = [l[0] * a + c[0] * (1 - a), l[1] * a + c[1] * (1 - a), l[2] * a + c[2] * (1 - a)];
    }
    return c;
  }
  function near(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 9; }
  // Blend the section above with the section below while their boundary crosses the middle half.
  function sample() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var y1 = vh * 0.25, y2 = vh * 0.75;
    var c1 = colourAt(y1, vw), c2 = colourAt(y2, vw), c = c1;
    if (!near(c1, c2)) {
      var lo = y1, hi = y2;
      for (var i = 0; i < 6; i++) {
        var mid = (lo + hi) / 2;
        if (near(colourAt(mid, vw), c1)) lo = mid; else hi = mid;
      }
      var t = (y2 - (lo + hi) / 2) / (y2 - y1);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      t = t * t * (3 - 2 * t);
      c = [c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t, c1[2] + (c2[2] - c1[2]) * t];
    }
    return 'rgb(' + Math.round(c[0]) + ', ' + Math.round(c[1]) + ', ' + Math.round(c[2]) + ')';
  }
  // Body children that showed the body's own colour keep it once the body starts changing.
  function guard() {
    var kids = document.body.children, fill = 'rgb(' + orig[0] + ', ' + orig[1] + ', ' + orig[2] + ')';
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.__p3RailSeen) continue;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'NOSCRIPT') continue;
      var cs = getComputedStyle(el);
      if (cs.display === 'none') continue;
      el.__p3RailSeen = 1;
      if (cs.position === 'fixed' || cs.position === 'absolute' || cs.position === 'sticky') continue;
      var bg = parse(cs.backgroundColor);
      if ((!bg || bg[3] < 0.02) && (cs.backgroundImage || 'none') === 'none') el.style.backgroundColor = fill;
    }
  }
  function sync() {
    var byScroll = scrolled;
    queued = false; scrolled = false;
    var body = document.body;
    if (!body) return;
    if (!orig) {
      var bcs = getComputedStyle(body), o = parse(bcs.backgroundColor);
      // v1.2: a page may preset the body colour for its first paint, before this file arrives
      // (<style id="p3-rail-initial"> in the page's Webflow head code). The body's computed colour
      // is then the hero's, not the page's base, so the base stays the white every page had.
      var preset = document.getElementById('p3-rail-initial');
      orig = !preset && o && o[3] > 0.5 ? [Math.round(o[0]), Math.round(o[1]), Math.round(o[2])] : [255, 255, 255];
      // Fade only if the page has no transition of its own on the body.
      canFade = !/[1-9]/.test(bcs.transitionDuration || '0s');
    }
    guard();
    var c = sample();
    if (c === last) return;
    last = c;
    // Scrolling drives the colour frame by frame; anything else (load, late content, rotation) fades.
    if (canFade) body.style.transition = byScroll ? 'none' : FADE;
    body.style.backgroundColor = c;
    // v1.3: Safari only picks the new body colour up with the page's next paint. With nothing else
    // repainting, the rail trailed the scroll by 0.1-0.3s in uneven steps (measured on the Duo from
    // a screen recording). Recolouring a 1px, near-transparent fixed element forces that paint, and
    // the rail then follows within a frame or two.
    if (!ping) {
      ping = document.createElement('div');
      ping.setAttribute('aria-hidden', 'true');
      ping.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:.02;pointer-events:none;z-index:2147483000';
      // On <html>, not <body>: the bundles hide every body child that is not their own root.
      document.documentElement.appendChild(ping);
    }
    ping.style.backgroundColor = c;
  }
  function queue(e) {
    if (e && e.type === 'scroll') scrolled = true;
    if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(sync); }
  }
  function reset() { if (cache) cache = new WeakMap(); queue(); }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', reset);
  window.addEventListener('load', reset);
  document.addEventListener('DOMContentLoaded', queue);
  [0, 300, 900, 2000, 4000].forEach(function (t) { setTimeout(reset, t); });
  // The hero is injected a moment after this runs: pick its colour up the frame it lands.
  if (window.MutationObserver) {
    var start = function () {
      if (!document.body) return;
      var mo = new MutationObserver(reset);
      mo.observe(document.body, { childList: true, subtree: true });
      mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); // the bundles reveal the page by a body class
      setTimeout(function () { mo.disconnect(); }, 8000);
    };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }
  queue();
})();
/* p3-navwide v1 (Nov 12 2026). Source: Website Folder/site-chrome/navwide.js, applied with rail.js
   by apply-rail.py. The full navigation (logo, four links, Enterprise and Login) needs 780px, but
   every page switched to the menu button at 991px. An open iPhone Duo is 951px wide in Safari, so
   it got the phone menu on a tablet-wide screen. From 860 to 991px the full bar now shows. The
   selectors out-rank the nav spec's and the pages' own 991px rules, whatever order the styles load in. */
(function () {
  if (window.__p3NavWide) return;
  window.__p3NavWide = 1;
  var css = '@media (min-width: 860px) and (max-width: 991px) {' +
    'html body .p3-nav .p3-nav-links, html body .p3-nav .p3-nav-actions { display: flex !important; }' +
    'html body .p3-nav .pp-mob-menu { display: none !important; }' +
    'html body .p3-nav { padding: 16px 32px !important; height: auto !important; }' +
    '}';
  var st = document.createElement('style');
  st.id = 'p3-nav-wide';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
/* p3-phone v1 (Nov 29 2026). Source: Website Folder/site-chrome/phone.js, applied with rail.js, navwide.js and
   seasonal-strip/strip.js by apply-rail.py (inside the p3-rail block of the nine public-page bundles).
   Phones and small tablets: a page's pair of call-to-action buttons sits side by side instead of stacked
   (Thomas, Nov 29 2026: "most pages ... except for the home page"). Each pair is named by its page's own row
   class, so the homepage (not listed) keeps its stacked buttons. The rules carry !important because the pages
   stack these rows with their own, sometimes id-scoped, rules; nothing outside these rows is touched.
   Labels never wrap: the buttons share the row equally while their labels fit, and a longer label takes the
   room it needs. */
(function () {
  if (window.__p3Phone) return;
  window.__p3Phone = 1;
  var ROWS = [
    '.fm-hero-buttons',          // /for-students, /for-mentors: hero
    '#ab-root .ab-hero-buttons', // /about: hero
    '#ab-root .cta-buttons',     // /about: closing call to action
    '.sch-hero-buttons',         // /scholarships: hero
    '.wa-hero-cta-row',          // /platform: hero
    '#dn-root .dn-hero-actions'  // /donate: hero
  ];
  var row = ROWS.map(function (r) { return 'html body ' + r; }).join(', ');
  var btn = ROWS.map(function (r) { return 'html body ' + r + ' > a, html body ' + r + ' > button'; }).join(', ');
  var css = '@media (max-width: 768px) {' +
    row + ' { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: stretch !important; justify-content: center !important; gap: 10px !important; width: 100% !important; max-width: 440px !important; margin-left: auto !important; margin-right: auto !important; }' +
    btn + ' { flex: 1 1 0 !important; min-width: max-content !important; width: auto !important; margin: 0 !important; padding-left: 14px !important; padding-right: 14px !important; font-size: clamp(12.5px, 3.6vw, 14px) !important; white-space: nowrap !important; justify-content: center !important; text-align: center !important; }' +
    '}';
  var st = document.createElement('style');
  st.id = 'p3-phone';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
/* p3-season v3 (Nov 29 2026). Source: Website Folder/site-chrome/seasonal-strip/strip.js, applied with rail.js
   and navwide.js by ../apply-rail.py (inside the p3-rail block of the nine public-page bundles).
   A seasonal band above the page: at both ends, small ridges and Christmas trees that shrink toward the middle,
   and holiday lights that climb off the top edge before the message, so the middle holds only the words, one line of copy with a link. It bleeds into the page: snow and icicles hang off its
   left and right ends, and flakes fall from it over the top of the page and fade out. Snow and lights are
   still for visitors who turn motion off. The fixed .p3-nav rides just below it and returns to the top once
   the strip has scrolled away. The X hides it for the rest of the browser tab (reloads included); a new tab
   shows it again (Thomas, Nov 29: keep it that way).
   Shows by Chicago date (PLAN at the bottom): Giving Tuesday through Dec 1, holidays Dec 2 to Dec 31, then
   nothing. ?p3season=gt|holiday|mentor|off forces a phase for checking.
   P3Season.mount({ look, phase, force }) draws it on demand (the mock-up scripts use this). */
(function () {
  if (window.P3Season) return;
  var MSG = {
    gt: { k: "This Giving Tuesday,", t: "unlock opportunity for a young visionary.", cta: "Give today", href: "https://www.pulseofp3.org/donate", m: ["Giving Tuesday:", "unlock opportunity"] },
    holiday: { k: "Happy holidays from P3.", t: "Unlock opportunity for a young visionary.", cta: "Give by Dec 31", href: "https://www.pulseofp3.org/donate", m: ["Happy holidays from P3.", "Give by Dec 31"] },
    mentor: { k: "January is National Mentoring Month.", t: "Share what you know with a student.", cta: "Become a mentor", href: "https://www.pulseofp3.org/for-mentors", m: ["National Mentoring Month:", "become a mentor"] }
  };
  var LOOK = {
    night: { bg: "linear-gradient(90deg,#0f1029 0%,#221636 50%,#0f1029 100%)", ink: "rgba(255,255,255,.88)", k: "#F5C56B", cta: "#fff", far: "#4c5486", near: "#7c2238", nearS: "#4a1424", snow: "#f6f5fd", pine: "#1f5a48", pine2: "#143c30", flake: "#fff", x: "rgba(255,255,255,.7)", line: "rgba(255,255,255,.08)" },
    snow: { bg: "linear-gradient(90deg,#fbf3ee 0%,#fdf8f5 50%,#f4eef3 100%)", ink: "#5E4A4F", k: "#B82E2E", cta: "#2B0A14", far: "#e6d3dc", near: "#93374b", nearS: "#5f1b2c", snow: "#ffffff", pine: "#1f5a48", pine2: "#143c30", flake: "#e0c9d3", x: "rgba(43,10,20,.55)", line: "rgba(43,10,20,.08)" }
  };
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // Ridges at BOTH ends, like the icicles: tallest at the edge, shrinking to nothing `reach` px in, so the middle
  // stays clear for the message (Thomas, Nov 29: "natural ridges on both ends, and keep the Christmas trees").
  // Two ranges (far, near), the near one with its shaded side and snow on the taller peaks; a decorated tree
  // and a few pines on each side. Drawn for the strip's width; `reach` comes from the room beside the message.
  function ridges(W, reach, L) {
    if (reach < 60) return "";
    var r = rng(31), out = "", defs = "";
    function hAt(d, k) { return k * Math.pow(Math.max(0, 1 - d / reach), 1.15); }
    function sky(k, s0, s1, off) {
      var pts = [[-12, hAt(0, k) * 0.9, false]], d = off, peak = true;
      while (d < reach) { pts.push([d, hAt(d, k) * (peak ? 0.86 + r() * 0.22 : 0.42 + r() * 0.18), peak]); d += s0 + r() * (s1 - s0); peak = !peak; }
      pts.push([reach + 12, 0, false]);
      return pts;
    }
    function pine(x, h, col) {
      var w = h * 0.56, f = function (n) { return n.toFixed(1); };
      return '<path d="M' + f(x - w / 2) + ',44 L' + f(x) + ',' + f(44 - h * 0.66) + ' L' + f(x + w / 2) + ',44 Z M' + f(x - w * 0.36) + ',' + f(44 - h * 0.4) + ' L' + f(x) + ',' + f(44 - h) + ' L' + f(x + w * 0.36) + ',' + f(44 - h * 0.4) + ' Z" fill="' + col + '"/>' +
        '<path d="M' + f(x) + ',' + f(44 - h) + ' L' + f(x + w * 0.17) + ',' + f(44 - h * 0.76) + ' L' + f(x + w * 0.05) + ',' + f(44 - h * 0.8) + ' L' + f(x - w * 0.04) + ',' + f(44 - h * 0.72) + ' L' + f(x - w * 0.17) + ',' + f(44 - h * 0.78) + ' Z" fill="' + L.snow + '"/>';
    }
    function dressed(x) {
      return '<g transform="translate(' + (x - 45).toFixed(1) + ',4.400) scale(.9)"><path d="M48,44 L48,40 L39,40 L45.500,32 L41,32 L46.500,24.500 L43.500,24.500 L50,14 L56.500,24.500 L53.500,24.500 L59,32 L54.500,32 L61,40 L52,40 L52,44 Z" fill="' + L.pine + '"/>' +
        '<path d="M50,14 L53,19 L51,18.300 L50,20 L48.600,18.600 L47,19.200 Z" fill="' + L.snow + '"/>' +
        '<path d="M44.500,27 Q50,31 56,26.500 M42.500,35 Q50,39.500 58.500,34" fill="none" stroke="#F5C56B" stroke-width=".7" opacity=".8"/>' +
        '<circle cx="46" cy="28.300" r="1.300" fill="#FF4F45"/><circle cx="50.500" cy="29.200" r="1.300" fill="#fff"/><circle cx="54.500" cy="27.600" r="1.300" fill="#FFE08A"/><circle cx="44.500" cy="36.300" r="1.300" fill="#FFE08A"/><circle cx="49" cy="37.600" r="1.300" fill="#4FD08A"/><circle cx="53.500" cy="37.200" r="1.300" fill="#FF4F45"/><circle cx="57" cy="35.400" r="1.300" fill="#fff"/>' +
        '<circle cx="50" cy="12.500" r="6" fill="#FFE08A" opacity=".22"/><path d="M50,8.500 L51.100,11.200 L54,11.400 L51.800,13.300 L52.500,16.100 L50,14.600 L47.500,16.100 L48.200,13.300 L46,11.400 L48.900,11.200 Z" fill="#F5C56B"/></g>';
    }
    // trees per side, as [distance from the edge, height] ("x" = the decorated tree, placed between two bulbs where
    // the lights have climbed above its star). The right side keeps 10-40px from the edge clear: the close button.
    var TREES = { "1": [[8, 20], [24, 14], [52, 12], [110, "x"], [140, 9], [164, 7]], "-1": [[5, 13], [48, 14], [64, 11], [110, "x"], [140, 9], [166, 7]] };
    [1, -1].forEach(function (sg) {
      var X = function (d) { return sg > 0 ? d : W - d; }, f = function (n) { return n.toFixed(1); };
      var shape = function (pts) { return "M" + f(X(-12)) + ",44 " + pts.map(function (p) { return "L" + f(X(p[0])) + "," + f(44 - p[1]); }).join(" ") + " Z"; };
      var far = sky(30, 26, 40, 14), near = sky(24, 20, 32, 4), id = "p3s-n" + (sg > 0 ? "l" : "r"), idf = id + "f";
      defs += '<clipPath id="' + id + '"><path d="' + shape(near) + '"/></clipPath><clipPath id="' + idf + '"><path d="' + shape(far) + '"/></clipPath>';
      var cap = function (P, h, k) { var c = 3 + h * 0.2 * k, w = 2.5 + h * 0.22 * k; return "M" + f(P[0]) + "," + f(P[1] - 0.5) + " L" + f(P[0] + w) + "," + f(P[1] + c * 0.85) + " L" + f(P[0] + w * 0.45) + "," + f(P[1] + c * 0.6) + " L" + f(P[0] + w * 0.1) + "," + f(P[1] + c) + " L" + f(P[0] - w * 0.35) + "," + f(P[1] + c * 0.55) + " L" + f(P[0] - w * 0.8) + "," + f(P[1] + c * 0.85) + " Z "; };
      var fc = "";
      far.forEach(function (p) { if (p[2] && p[1] >= 18) fc += cap([X(p[0]), 44 - p[1]], p[1], 0.9); });
      out += '<path d="' + shape(far) + '" fill="' + L.far + '"/><path d="' + fc + '" fill="' + L.snow + '" opacity=".8" clip-path="url(#' + idf + ')"/>';
      var sh = "", sn = "";
      near.forEach(function (p, i) {
        if (!p[2]) return;
        var q = near[i + (sg > 0 ? 1 : -1)]; if (!q) return;          // the neighbour on the right: the side away from the sun
        var P = [X(p[0]), 44 - p[1]], Q = [X(q[0]), 44 - q[1]];
        sh += "M" + f(P[0]) + "," + f(P[1]) + " L" + f(Q[0]) + "," + f(Q[1]) + " L" + f(Q[0]) + ",44 L" + f(P[0] + (Q[0] - P[0]) * 0.3) + ",44 Z ";
        if (p[1] >= 13) sn += cap(P, p[1], 1);
      });
      out += '<path d="' + shape(near) + '" fill="' + L.near + '"/><g clip-path="url(#' + id + ')"><path d="' + sh + '" fill="' + L.nearS + '"/><path d="' + sn + '" fill="' + L.snow + '"/></g>';
      TREES[String(sg)].forEach(function (t, i) {
        if (t[0] > reach - 14) return;
        out += t[1] === "x" ? dressed(X(t[0])) : pine(X(t[0]), t[1] * (0.75 + 0.25 * (1 - t[0] / reach)), i % 2 ? L.pine2 : L.pine);
      });
    });
    return "<defs>" + defs + "</defs>" + out;
  }

  // The lights start low at both ends and climb off the top edge before they reach the message, so the middle stays
  // clear (Thomas, Nov 29: "keep the focus of the middle CTA on Giving Tuesday and the link"). One wire per side,
  // a bulb hanging from it every `gap` px; each bulb glows on its own (classes p3s-b0..3).
  function lights(W, reach, gap, k) {
    if (reach < 40) return "";
    var C = ["#FF4F45", "#FFE08A", "#4FD08A", "#ffffff"], out = "", wire = "", n = 0, f = function (v) { return v.toFixed(1); };
    // low at the ends, climbing faster as they near the middle; gone ~85% of the way in on desktop (k 1.8), sooner
    // on phones (k 1). Thomas, Nov 29: "go a bit further toward the middle before tapering off on desktop".
    var yAt = function (d) { return 12 - 21 * Math.pow(Math.max(0, d) / reach, k); };
    [1, -1].forEach(function (sg) {
      var X = function (d) { return sg > 0 ? d : W - d; }, ds = [], d = 16;
      while (yAt(d) > -5) { ds.push(d); d += gap; }
      var prev = -8, path = "M" + f(X(prev)) + "," + f(yAt(prev) - 3.6);
      ds.concat([d]).forEach(function (pd) {
        path += " Q" + f(X((prev + pd) / 2)) + "," + f((yAt(prev) + yAt(pd)) / 2 + 2) + " " + f(X(pd)) + "," + f(yAt(pd) - 3.6); prev = pd;
      });
      wire += '<path d="' + path + '" fill="none" stroke="#c9b27a" stroke-opacity=".6" stroke-width="1"/>';
      ds.forEach(function (pd) {
        var x = X(pd), y = yAt(pd), c = C[n % 4];
        out += '<g class="p3s-b' + (n % 4) + '"><circle class="p3s-halo" cx="' + f(x) + '" cy="' + f(y + 3.6) + '" r="6" fill="' + c + '"/><rect x="' + f(x - 1) + '" y="' + f(y) + '" width="2" height="1.800" fill="#c9b27a"/><circle class="p3s-core" cx="' + f(x) + '" cy="' + f(y + 3.6) + '" r="2.500" fill="' + c + '"/></g>';
        n++;
      });
    });
    return wire + out;
  }

  // the snow that hangs off the strip's bottom edge: on the left and right only, thinning to nothing toward
  // the middle (Thomas, Nov 29: a full-width lip took away from the strip). y=3 is the strip's bottom edge.
  function lip(W) {
    var reach = Math.max(120, W * 0.34), r = rng(19), out = "", ice = "", phone = W < 760;
    // icicles at the far left and right: the long ones stay within 30px of the edge, clear of the logo and
    // the Login button (both start 40px in and 16px down); further in they are short. Drawn under the snow.
    var D = phone ? [5, 13, 24, 38, 54] : [7, 17, 27, 40, 55, 72, 92, 114], LEN = phone ? [9, 12, 8, 6, 4] : [15, 22, 17, 12, 9, 11, 7, 5];
    [1, -1].forEach(function (sign) {
      for (var k = 0; k < D.length; k++) {
        var x = sign > 0 ? D[k] + (r() - 0.5) * 3 : W - D[k] + (r() - 0.5) * 3, len = LEN[k] * (0.88 + r() * 0.24), w = 1.300 + len * 0.100, y0 = 4;
        ice += '<path d="M' + (x - w).toFixed(1) + "," + y0 + " Q" + (x - w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + x.toFixed(1) + "," + (y0 + len).toFixed(1) + " Q" + (x + w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + (x + w).toFixed(1) + "," + y0 + ' Z" fill="#cfd6ee"/>' +
          '<path d="M' + (x - w).toFixed(1) + "," + y0 + " Q" + (x - w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + x.toFixed(1) + "," + (y0 + len).toFixed(1) + " L" + (x - w * 0.15).toFixed(1) + "," + y0 + ' Z" fill="#f6f5fd"/>';
      }
    });
    [1, -1].forEach(function (sign) {
      var n = Math.ceil(reach / 20), top = "", pts = [];
      for (var i = 0; i <= n; i++) {
        var dist = Math.min(reach, i * 20), t = Math.pow(1 - dist / reach, 1.5), x = sign > 0 ? dist : W - dist;
        top += (i ? " L" : "M") + x.toFixed(1) + "," + (3 - 2 * t).toFixed(2);
        pts.push([x, 3 + 7 * t * (i % 2 ? 0.5 + r() * 0.15 : 0.85 + r() * 0.3)]);
      }
      var d = top;
      for (var j = n - 1; j >= 1; j--) d += " Q" + pts[j][0].toFixed(1) + "," + pts[j][1].toFixed(2) + " " + ((pts[j][0] + pts[j - 1][0]) / 2).toFixed(1) + "," + ((pts[j][1] + pts[j - 1][1]) / 2).toFixed(2);
      d += " L" + pts[0][0].toFixed(1) + "," + pts[0][1].toFixed(2) + " Z";
      out += '<path d="' + d + '" transform="translate(0,1.100)" fill="#aab2d8" opacity=".7"/><path d="' + d + '" fill="#f6f5fd"/>';
    });
    return ice + out;
  }
  // flakes that fall from the strip over the top of the page and fade out
  function fall() {
    var r = rng(41), h = "";
    for (var i = 0; i < 40; i++) {
      var sz = r() < 0.2 ? 4 + r() * 2 : 1.800 + r() * 2.200, dur = 7 + r() * 8;
      h += '<i style="left:' + (r() * 100).toFixed(2) + "%;width:" + sz.toFixed(1) + "px;height:" + sz.toFixed(1) + "px;--o:" + (0.45 + r() * 0.45).toFixed(2) + ";--dx:" + ((r() - 0.5) * 46).toFixed(0) + "px;--y:" + r().toFixed(2) + ";animation-duration:" + dur.toFixed(1) + "s;animation-delay:-" + (r() * dur).toFixed(1) + 's"></i>';
    }
    return '<div class="p3s-fall" aria-hidden="true">' + h + "</div>";
  }

  function mount(cfg) {
    cfg = cfg || {};
    var old = document.getElementById("p3-season"); if (old) old.parentNode.removeChild(old);
    var os = document.getElementById("p3-season-css"); if (os) os.parentNode.removeChild(os);
    try { if (!cfg.force && sessionStorage.getItem("p3-season-off") === (cfg.phase || "gt")) return; } catch (e) {}
    var L = LOOK[cfg.look] || LOOK.night, M = MSG[cfg.phase] || MSG.gt, r = rng(77), dots = "", href = M.href;
    if (/^\/donate\/?$/.test(location.pathname) && /\/donate$/.test(href) && document.getElementById("dn-give-now")) href = "#dn-give-now";
    for (var i = 0; i < 24; i++) { var big = r() < 0.15; var fx = r() * 60; if (fx > 30) fx += 40; dots += '<circle cx="' + fx.toFixed(2) + '%" cy="' + (14 + r() * 28).toFixed(1) + '" r="' + (big ? 1.6 + r() * 0.8 : 0.7 + r() * 0.7).toFixed(1) + '" opacity="' + (0.35 + r() * 0.55).toFixed(2) + '"/>'; }
    var css = document.createElement("style"); css.id = "p3-season-css";
    css.textContent = [
      /* z 999: over the page, under the nav (1000), so the falling snow never covers a nav link */
      '#p3-season{position:relative;z-index:999;min-height:48px;display:flex;align-items:center;justify-content:center;background:' + L.bg + ';font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;box-sizing:border-box;padding:16px 56px 8px;--h:230px}',
      /* every page hides stray body children with display:none!important (body.<x>-active > :not(#root)...); the
         strongest, on Terms, carries three ids (#tp-root, #p3nav, #pp-mob-overlay), so this carries five */
      'html body > #p3-season#p3-season#p3-season#p3-season#p3-season{display:flex!important}',
      '@media print{html body > #p3-season#p3-season#p3-season#p3-season#p3-season{display:none!important}}',
      '#p3-season .p3s-in{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
      '#p3-season .p3s-garland{position:absolute;top:0;left:0;display:block}',
      '#p3-season .p3s-flakes{position:absolute;inset:0;width:100%;height:100%;fill:' + L.flake + '}',
      '#p3-season .p3s-ridges{position:absolute;left:0;bottom:0;display:block}',
      '#p3-season .p3s-lip{position:absolute;left:0;bottom:-33px;display:block;pointer-events:none}',
      /* the lights glow softly in turn, one colour after the next */
      '#p3-season .p3s-halo{opacity:.16;animation:p3s-glow 4s ease-in-out infinite}',
      '#p3-season .p3s-core{animation:p3s-core 4s ease-in-out infinite}',
      '#p3-season .p3s-b1 *{animation-delay:-1s}', '#p3-season .p3s-b2 *{animation-delay:-2s}', '#p3-season .p3s-b3 *{animation-delay:-3s}',
      '@keyframes p3s-glow{0%,100%{opacity:.1}50%{opacity:.55}}',
      '@keyframes p3s-core{0%,100%{opacity:.72}50%{opacity:1}}',
      '@media (prefers-reduced-motion:reduce){#p3-season .p3s-halo,#p3-season .p3s-core{animation:none}#p3-season .p3s-halo{opacity:.25}}',
      '#p3-season .p3s-fall{position:absolute;left:0;right:0;top:100%;height:var(--h);overflow:hidden;pointer-events:none}',
      '#p3-season .p3s-fall i{position:absolute;top:0;border-radius:50%;background:#fff;opacity:0;animation:p3s-fall linear infinite;will-change:transform,opacity}',
      '@keyframes p3s-fall{0%{transform:translate(0,-6px);opacity:0}8%{opacity:var(--o)}55%{opacity:calc(var(--o)*.6)}100%{transform:translate(var(--dx),var(--h));opacity:0}}',
      '@media (prefers-reduced-motion:reduce){#p3-season .p3s-fall i{animation:none;transform:translateY(calc(var(--y)*var(--h)));opacity:calc(var(--o)*(1 - var(--y)))}}',
      '#p3-season .p3s-msg{position:relative;margin:0;font-size:14px;line-height:1.45;font-weight:500;color:' + L.ink + ';text-align:center;letter-spacing:0}',
      '#p3-season .p3s-k{font-weight:700;color:' + L.k + '}',
      '#p3-season a.p3s-cta{display:inline-block;margin-left:10px;font-weight:700;color:' + L.cta + ';text-decoration:none;border-bottom:1.5px solid ' + L.k + ';padding-bottom:1px;white-space:nowrap;transition:opacity .15s}',
      '#p3-season a.p3s-cta:hover{opacity:.8}',
      '#p3-season a.p3s-m{display:none;text-decoration:none;white-space:nowrap}',
      '#p3-season a.p3s-m b{font-weight:700;color:' + L.cta + ';margin-left:5px}',
      '#p3-season .p3s-x{position:absolute;right:10px;top:50%;margin-top:-10px;width:28px;height:28px;border:0;border-radius:50%;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}',
      '#p3-season .p3s-x svg{display:block;stroke:' + L.x + '}',
      /* phone: one short centred line, the whole line is the link */
      '@media (max-width:760px){#p3-season{padding:17px 36px 9px;min-height:46px;--h:170px}#p3-season p.p3s-d{display:none}#p3-season a.p3s-m{display:block;font-size:clamp(11.5px,3.35vw,13.5px)}#p3-season .p3s-flakes{opacity:.4}#p3-season .p3s-x{right:4px}#p3-season .p3s-fall i:nth-child(2n){display:none}}',
      '@media (max-width:340px){#p3-season{padding-left:8px;padding-right:32px}}'
    ].join("\n");
    document.head.appendChild(css);
    var el = document.createElement("div"); el.id = "p3-season"; el.setAttribute("role", "region"); el.setAttribute("aria-label", "Seasonal message");
    el.innerHTML = '<div class="p3s-in"><svg class="p3s-flakes" aria-hidden="true">' + dots + "</svg>" + '<svg class="p3s-ridges" width="100%" height="44" aria-hidden="true"></svg><svg class="p3s-garland" width="100%" height="24" aria-hidden="true"></svg></div><svg class="p3s-lip" width="100%" height="36" aria-hidden="true"></svg>' + fall() +
      '<p class="p3s-msg p3s-d"><span class="p3s-k">' + M.k + "</span> " + M.t + ' <a class="p3s-cta" href="' + href + '">' + M.cta + " →</a></p>" +
      '<a class="p3s-msg p3s-m" href="' + href + '"><span class="p3s-k">' + M.m[0] + "</span> " + M.m[1] + "<b>→</b></a>" +
      '<button class="p3s-x" type="button" aria-label="Dismiss"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M2,2 L10,10 M10,2 L2,10"/></svg></button>';
    document.body.insertBefore(el, document.body.firstChild);
    function place() {
      var top = (document.getElementById("p3-season") ? Math.max(0, el.offsetHeight - window.scrollY) : 0) + "px";
      [].forEach.call(document.querySelectorAll(".p3-nav"), function (n) { if (n.style.top !== top && getComputedStyle(n).position === "fixed") n.style.top = top; });
    }
    // ridges and lights are sized from the room beside the message, so they never reach it; redrawn when either changes
    var drawn = "";
    function art() {
      var W = el.offsetWidth, m = [].filter.call(el.querySelectorAll(".p3s-msg"), function (x) { return x.offsetWidth; })[0];
      if (!W || !m) return;
      var key = W + "x" + m.offsetWidth; if (key === drawn) return; drawn = key;
      var free = (W - m.offsetWidth) / 2, phone = W < 760;
      el.querySelector(".p3s-ridges").innerHTML = ridges(W, Math.min(360, free - 40), L);
      el.querySelector(".p3s-garland").innerHTML = phone ? lights(W, W * 0.27, 30, 1) : lights(W, Math.min(480, free - 12), 38, 1.8);
      el.querySelector(".p3s-lip").innerHTML = lip(W);
    }
    art(); place(); window.addEventListener("scroll", place, { passive: true }); window.addEventListener("resize", function () { art(); place(); });
    window.addEventListener("load", function () { art(); place(); }); [300, 1200, 3000].forEach(function (t) { setTimeout(place, t); });
    el.querySelector(".p3s-x").addEventListener("click", function () { el.parentNode.removeChild(el); place(); try { sessionStorage.setItem("p3-season-off", cfg.phase || "gt"); } catch (e) {} });
    return el;
  }
  window.P3Season = { mount: mount, MSG: MSG };

  // Schedule, by Chicago date: [last day, phase]. After the last row, nothing shows.
  // January's National Mentoring Month message (MSG.mentor) is written but not scheduled: add
  // ["2027-01-31", "mentor"] to turn it on.
  var PLAN = [["2026-12-01", "gt"], ["2026-12-31", "holiday"]];
  function today() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  }
  var q = /[?&]p3season=([a-z]+)/.exec(location.search), phase = null;
  if (q) phase = MSG[q[1]] ? q[1] : null;
  else for (var i = 0; i < PLAN.length; i++) if (today() <= PLAN[i][0]) { phase = PLAN[i][1]; break; }
  if (phase) {
    var go = function () { try { mount({ look: "night", phase: phase, force: !!q }); } catch (e) {} };
    if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
  }
})();
/* p3-rail:end */
