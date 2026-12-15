// Lakouz Scan & Lab: off-canvas menu, desktop dropdowns, header state. No dependencies.
(function () {
  var DESKTOP = window.matchMedia('(min-width: 1080px)');

  /* ---------- off-canvas drawer ---------- */
  var burger = document.querySelector('[data-burger]');
  var menu = document.querySelector('[data-menu]');
  var panel = menu && menu.querySelector('.oc__panel');
  var FOCUSABLE = 'a[href], button:not([disabled])';

  function isOpen() { return menu && menu.classList.contains('is-open'); }

  function open() {
    menu.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('oc-lock');
    // wait for visibility to apply before moving focus
    setTimeout(function () { var c = panel.querySelector('.oc__close'); if (c) c.focus(); }, 60);
  }

  function close(returnFocus) {
    menu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('oc-lock');
    if (returnFocus) burger.focus();
  }

  if (burger && menu && panel) {
    burger.addEventListener('click', function () { isOpen() ? close(true) : open(); });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('[data-menu-close]')) close(true);
      else if (e.target.closest('a')) close(false);
    });
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { close(true); return; }
      if (e.key === 'Tab') {
        // keep focus inside the drawer
        var items = panel.querySelectorAll(FOCUSABLE);
        var first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    DESKTOP.addEventListener('change', function (mq) { if (mq.matches && isOpen()) close(false); });
  }

  /* ---------- desktop dropdowns ---------- */
  var dds = Array.prototype.slice.call(document.querySelectorAll('[data-dd]'));
  function setDd(item, on) {
    item.classList.toggle('is-open', on);
    item.querySelector('button').setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  function closeAll(except) { dds.forEach(function (d) { if (d !== except) setDd(d, false); }); }
  dds.forEach(function (item) {
    var btn = item.querySelector('button');
    var timer;
    item.addEventListener('mouseenter', function () { clearTimeout(timer); closeAll(item); setDd(item, true); });
    item.addEventListener('mouseleave', function () { timer = setTimeout(function () { setDd(item, false); }, 140); });
    btn.addEventListener('click', function () { var on = !item.classList.contains('is-open'); closeAll(item); setDd(item, on); });
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) setDd(item, false); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && item.classList.contains('is-open')) { setDd(item, false); btn.focus(); }
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('[data-dd]')) closeAll(); });

  /* ---------- header state on scroll ---------- */
  var header = document.querySelector('[data-header]');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();

// Gentle fade-up as sections enter the viewport. Skipped for reduced motion or old browsers.
(function () {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll('.sec__head, .about__media, .feat, .dept, .journey__step, .test, .prep__step, .pkg, .faq__item, .faq__ask, .art, .cta__box, .loc__card, .loc__map, .soon__card');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  Array.prototype.forEach.call(els, function (el) {
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    if (el.parentNode.tagName === 'LI') i = Array.prototype.indexOf.call(el.parentNode.parentNode.children, el.parentNode);
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    el.classList.add('rv');
    io.observe(el);
  });
})();
