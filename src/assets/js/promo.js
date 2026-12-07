/**
 * 10th-anniversary surprise (fees page).
 * - Opens by itself once per visit with a "tap the gift" step; tapping the animated gift reveals the discount.
 * - The gift in the page and the floating gift open the popup straight on the reveal.
 */
(function () {
  'use strict';
  var ABN = window.ABN;
  var dialog = document.getElementById('promo-dialog');
  if (!ABN || !dialog || typeof dialog.showModal !== 'function') return;

  var root = document.documentElement;
  var intro = dialog.querySelector('[data-promo-step="intro"]');
  var reveal = dialog.querySelector('[data-promo-step="reveal"]');
  var giftBtn = dialog.querySelector('[data-promo-reveal]');
  var promo = ABN.data.promo || {};
  var SEEN = 'abn-promo-' + (promo.id || 'seen');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var opener = null;

  function showStep(step) {
    intro.hidden = step !== 'intro';
    reveal.hidden = step !== 'reveal';
    dialog.classList.toggle('is-revealed', step === 'reveal');
    if (step === 'reveal') reveal.querySelector('.promo-title').focus({ preventScroll: true });
  }

  function open(step) {
    if (dialog.open) return;
    opener = document.activeElement;
    giftBtn.classList.remove('is-opening');
    showStep(step);
    dialog.showModal();
    root.classList.add('no-scroll');
    try { sessionStorage.setItem(SEEN, '1'); } catch (e) { /* private mode */ }
    ABN.track('promo_view', { step: step });
  }

  // tap the gift inside the popup → lid flies off, then the reveal
  giftBtn.addEventListener('click', function () {
    giftBtn.classList.add('is-opening');
    setTimeout(function () { showStep('reveal'); }, reduceMotion ? 0 : 650);
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-promo-open]')) open('reveal');
    if (e.target.closest('[data-promo-close]')) dialog.close();
    if (e.target.closest('[data-promo-track]')) ABN.track('contact', { source: 'promo' });
  });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () {
    root.classList.remove('no-scroll');
    if (opener && opener.focus) opener.focus();
  });

  // first visit in this session → open with the "tap the gift" step
  var seen = false;
  try { seen = sessionStorage.getItem(SEEN) === '1'; } catch (e) { seen = false; }
  if (!seen) {
    setTimeout(function () {
      if (!document.querySelector('dialog[open]')) open('intro');
    }, 1400);
  }
})();
