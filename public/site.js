(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('primary-nav');

  if (header && toggle && nav) {
    const mq = window.matchMedia('(max-width: 1160px)');
    let open = false;

    function focusable() {
      return Array.from(nav.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter((el) => el.offsetParent !== null);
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
      } else if (returnFocus) toggle.focus();
    }
    toggle.addEventListener('click', () => setOpen(!open, false));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false, false); });
    document.addEventListener('keydown', (e) => {
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); closeDropdowns(null, false); setOpen(false, true); return; }
      if (e.key !== 'Tab') return;
      const items = focusable().concat([toggle]);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.addEventListener('click', (e) => { if (open && !header.contains(e.target)) setOpen(false, false); });
    const onMq = () => { if (!mq.matches && open) setOpen(false, false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  // Dropdowns (Services, Products)
  const ddButtons = Array.from(document.querySelectorAll('[data-dropdown-toggle]'));
  const ddEntries = ddButtons.map((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    return { btn, panel, group: btn.closest('.nav-service-group, .nav-product-group') };
  }).filter((x) => x.panel);

  function hideDropdown(d) {
    d.panel.hidden = true;
    d.btn.setAttribute('aria-expanded', 'false');
  }
  function closeDropdowns(except, restore) {
    ddEntries.forEach((d) => {
      if (d === except) return;
      const wasOpen = !d.panel.hidden;
      hideDropdown(d);
      if (wasOpen && restore) d.btn.focus();
    });
  }
  ddEntries.forEach((entry) => {
    entry.btn.addEventListener('click', () => {
      const opening = entry.panel.hidden;
      closeDropdowns(entry, false);
      entry.panel.hidden = !opening;
      entry.btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });
    entry.group.addEventListener('focusout', () => {
      window.setTimeout(() => {
        if (!entry.group.contains(document.activeElement)) hideDropdown(entry);
      }, 0);
    });
  });
  if (ddEntries.length) {
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-service-group, .nav-product-group')) closeDropdowns(null, false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const current = ddEntries.find((d) => !d.panel.hidden);
      if (current) { e.preventDefault(); closeDropdowns(null, false); current.btn.focus(); }
    });
  }

  // Explicit service selection, never an autoplay carousel. The initial
  // homepage remains complete without JS; controls appear when available.
  const topics = document.querySelector('[data-hero-topics]');
  if (topics) {
    const controls = [...topics.querySelectorAll('[data-topic]')];
    const title = document.getElementById('home-heading');
    const description = document.getElementById('hero-description');
    const photo = document.getElementById('hero-photo');
    const sidePhoto = document.getElementById('hero-side-photo');
    const source = document.getElementById('hero-small');
    const quote = document.getElementById('hero-quote');
    const service = document.getElementById('hero-service');
    if (title && description && photo && source && quote && service) {
      controls.forEach((button) => button.addEventListener('click', (event) => {
        const topic = JSON.parse(button.dataset.topic);
        controls.forEach((control) => control.setAttribute('aria-pressed', String(control === button)));
        title.textContent = topic.title;
        description.textContent = topic.description;
        source.srcset = '/assets/photography/' + topic.small;
        photo.src = '/assets/photography/' + topic.file;
        photo.alt = topic.alt;
        if (sidePhoto) {
          const isPanel = topic.file === 'switchgear-hero.webp';
          sidePhoto.src = '/assets/photography/' + (isPanel ? 'generator-engine.webp' : 'switchgear-hero.webp');
          sidePhoto.alt = isPanel ? 'Industrial generator engine' : 'Electrical switchgear and control cabinets';
        }
        quote.href = topic.quote;
        service.href = topic.path;
        service.querySelector('span').textContent = topic.label === 'Overview' ? 'Explore services' : 'View service';
        // On a compact screen the selector may sit below the title. Keep the changed
        // hero visible without moving keyboard focus or auto-playing the content.
        if (event.detail > 0 && window.matchMedia('(max-width: 760px)').matches && title.getBoundingClientRect().top < 75) {
          title.closest('.home-hero').scrollIntoView({block:'start', behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
        }
      }));
      topics.hidden = false;
    }
  }

  // Quotation builder: composes a WhatsApp message locally. No network request, storage, or logging.
  const form = document.getElementById('quote-form');
  if (!form) return;
  const result = document.getElementById('quote-result');
  const preview = document.getElementById('quote-preview');
  const waLink = document.getElementById('quote-wa-link');
  const status = document.getElementById('quote-status');
  const copyBtn = document.getElementById('quote-copy');
  const editBtn = document.getElementById('quote-edit');
  const desc = document.getElementById('q-description');
  const count = document.getElementById('q-count');
  const serviceField = document.getElementById('service-field');
  const productField = document.getElementById('product-field');
  const fields = {
    name: document.getElementById('q-name'),
    company: document.getElementById('q-company'),
    phone: document.getElementById('q-phone'),
    requirement: document.getElementById('q-requirement'),
    service: document.getElementById('q-service'),
    product: document.getElementById('q-product'),
    location: document.getElementById('q-location'),
    area: document.getElementById('q-area'),
    description: document.getElementById('q-description'),
  };
  if (!form || !result || !preview || !waLink || !fields.name) return;

  const waBase = (form.getAttribute('action') || 'https://wa.me/923145240309').split('?')[0];
  const brand = form.getAttribute('data-brand') || 'Al Mustafa Electric Traders';

  function syncRelevantFields() {
    const type = fields.requirement ? fields.requirement.value : '';
    const showService = type !== '' && type !== 'supply';
    const showProduct = type === 'supply';
    if (serviceField) serviceField.hidden = !showService;
    if (productField) productField.hidden = !showProduct;
  }
  syncRelevantFields();
  if (fields.requirement) fields.requirement.addEventListener('change', syncRelevantFields);

  fields.description.addEventListener('input', () => { count.textContent = String(fields.description.value.length); });
  Object.values(fields).forEach((el) => {
    if (!el) return;
    el.addEventListener('input', () => clearError(el));
    el.addEventListener('change', () => clearError(el));
  });

  function errorEl(el) { return document.getElementById(el.id + '-error'); }
  function setError(el, message) {
    el.setAttribute('aria-invalid', 'true');
    const p = errorEl(el);
    if (p) { p.textContent = message; p.hidden = false; }
  }
  function clearError(el) {
    el.removeAttribute('aria-invalid');
    const p = errorEl(el);
    if (p) { p.hidden = true; p.textContent = ''; }
  }
  function optionText(select) {
    if (!select || !select.value) return '';
    const opt = select.options[select.selectedIndex];
    return opt ? opt.textContent.trim() : '';
  }
  function buildMessage() {
    const lines = ['Assalam-o-Alaikum, I would like to request a quotation from ' + brand + '.'];
    lines.push('Name: ' + fields.name.value.trim());
    if (fields.company && fields.company.value.trim()) lines.push('Company: ' + fields.company.value.trim());
    if (fields.phone && fields.phone.value.trim()) lines.push('Contact: ' + fields.phone.value.trim());
    lines.push('Enquiry type: ' + optionText(fields.requirement));
    if (fields.service && fields.service.value && !(serviceField && serviceField.hidden)) lines.push('Service: ' + optionText(fields.service));
    if (fields.product && fields.product.value && !(productField && productField.hidden)) lines.push('Product: ' + optionText(fields.product));
    lines.push('Location: ' + optionText(fields.location) + (fields.area && fields.area.value.trim() ? ' (' + fields.area.value.trim() + ')' : ''));
    lines.push('Requirement: ' + fields.description.value.trim());
    lines.push('Please let me know the details needed to prepare a quotation.');
    return lines.join('\n');
  }
  function validate() {
    let firstInvalid = null;
    const checks = [
      [fields.name, fields.name.value.trim() ? '' : 'Enter your name.'],
      [fields.requirement, fields.requirement.value ? '' : 'Choose an enquiry type.'],
      [fields.location, fields.location.value ? '' : 'Choose your location.'],
      [fields.description, fields.description.value.trim() ? '' : 'Describe the equipment, fault or requirement.'],
    ];
    checks.forEach(([el, message]) => {
      if (message) { setError(el, message); if (!firstInvalid) firstInvalid = el; }
      else clearError(el);
    });
    return firstInvalid;
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const firstInvalid = validate();
    if (firstInvalid) {
      firstInvalid.focus();
      status.textContent = 'Please complete the highlighted fields.';
      return;
    }
    const message = buildMessage();
    const url = waBase + '?text=' + encodeURIComponent(message);
    preview.value = message;
    waLink.href = url;
    result.hidden = false;
    form.hidden = true;
    status.textContent = '';
    try { window.open(url, '_blank', 'noopener,noreferrer'); } catch (e) {}
    status.textContent = 'WhatsApp opened in a new tab. If it did not open, use “Open WhatsApp”. Nothing is sent until you press Send there.';
    waLink.focus();
    result.scrollIntoView({ block: 'nearest' });
  });
  if (editBtn) editBtn.addEventListener('click', () => {
    result.hidden = true;
    form.hidden = false;
    status.textContent = '';
    fields.name.focus();
  });
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(preview.value);
      status.textContent = 'Message copied. Paste it into WhatsApp if needed.';
    } catch (e) {
      preview.focus(); preview.select();
      status.textContent = 'Select the message above and copy it.';
    }
  });
})();
