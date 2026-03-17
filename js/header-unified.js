/**
 * Header unifié – menu mobile (ouvrir/fermer), overlay
 */
(function () {
  'use strict';

  var burger = document.getElementById('naoMenuToggle');
  var drawer = document.getElementById('naoMenuDrawer');
  var overlay = document.getElementById('naoMenuOverlay');

  function openMenu() {
    if (drawer) drawer.classList.add('is-open');
    if (overlay) overlay.classList.add('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (drawer) drawer.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (drawer && drawer.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (burger) {
    burger.addEventListener('click', function (e) {
      e.preventDefault();
      toggleMenu();
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeMenu();
    }
  });

  // Fermer le menu au clic sur un lien (navigation)
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        closeMenu();
      }
    });
  }
})();
