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

(function () {
  'use strict';
  const explorer = document.querySelector('[data-service-explorer]');
  if (!explorer) return;
  const tabs = Array.from(explorer.querySelectorAll('[data-explorer-tab]'));
  const panels = Array.from(explorer.querySelectorAll('[data-explorer-panel]'));
  const tablist = explorer.querySelector('.explorer-tabs');
  tablist.setAttribute('role', 'tablist');
  function activate(id, focus = false) {
    tabs.forEach(tab => {
      const active = tab.dataset.explorerTab === id;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('aria-controls', 'panel-' + tab.dataset.explorerTab);
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach(panel => {
      panel.setAttribute('role', 'tabpanel');
      panel.hidden = panel.dataset.explorerPanel !== id;
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', event => {
      event.preventDefault();
      activate(tab.dataset.explorerTab);
    });
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        activate(tabs[next].dataset.explorerTab, true);
      }
    });
  });
  const selected = panels.find(panel => '#' + panel.id === location.hash);
  activate(selected ? selected.dataset.explorerPanel : tabs[0].dataset.explorerTab);
  explorer.classList.add('is-enhanced');
})();
