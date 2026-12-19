(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('primary-nav');
  if (!header || !toggle || !nav) return;

  const mq = window.matchMedia('(max-width: 940px)');
  let open = false;
  const serviceToggle = document.querySelector('[data-service-toggle]');
  const serviceMenu = document.getElementById('service-menu');
  function closeServices(restoreFocus = false) {
    if (!serviceToggle || !serviceMenu) return;
    serviceMenu.hidden = true;
    serviceToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) serviceToggle.focus();
  }
  if (serviceToggle && serviceMenu) {
    serviceToggle.addEventListener('click', () => {
      if (serviceMenu.hidden) { serviceMenu.hidden = false; serviceToggle.setAttribute('aria-expanded', 'true'); }
      else closeServices();
    });
    document.addEventListener('click', event => { if (!event.target.closest('.nav-service-group')) closeServices(); });
    document.addEventListener('focusin', event => { if (!event.target.closest('.nav-service-group')) closeServices(); });
    document.addEventListener('keydown', event => { if (!serviceMenu.hidden && event.key === 'Escape') { event.preventDefault(); closeServices(true); } });
  }

  function focusable() {
    return Array.from(
      nav.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
  }

  function setOpen(next, returnFocus) {
    open = next;
    header.classList.toggle('nav-open', open);
    document.body.classList.toggle('body-nav-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) {
      const items = focusable();
      if (items.length) items[0].focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', function () {
    setOpen(!open, false);
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false, false);
  });

  document.addEventListener('keydown', function (event) {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false, true);
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusable().concat([toggle]);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener('click', function (event) {
    if (!open) return;
    if (!header.contains(event.target)) setOpen(false, false);
  });

  function handleBreakpoint() {
    closeServices();
    if (!mq.matches && open) setOpen(false, false);
  }
  if (mq.addEventListener) mq.addEventListener('change', handleBreakpoint);
  else if (mq.addListener) mq.addListener(handleBreakpoint);
})();

