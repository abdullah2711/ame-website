// Single source of truth for approved / provisional public business facts.
// Items marked provisional are flagged in HANDOFF.md and must be confirmed by the owner before launch.

export const company = {
  brandName: 'Al Mustafa Electric Traders',
  productionUrl: 'https://www.almustafaelectric.com',
  // Legal entity is intentionally omitted until the owner confirms the exact registered name.
  legalName: null,
  formerName: null,
  descriptor: 'Electrical equipment repair, supply and installation; motors, generators, pumps, panels and ATS.',
  leadership: [
    { name: 'Umair Mehmood', title: 'Chief Executive Officer', shortTitle: 'CEO', photo: '/assets/leadership/umair-mehmood.webp', source: 'https://www.almustafaelectric.com/wp-content/uploads/2026/06/Umair-Mehmood-CEO.png' },
    { name: 'Waqas Mehmood', title: 'Chief Operating Officer', shortTitle: 'COO', photo: '/assets/leadership/waqas-mehmood.webp', source: 'https://www.almustafaelectric.com/wp-content/uploads/2026/06/Waqas-Mehmood-COO.png' },
  ],
  shortLocation: 'Rawalpindi, serving Islamabad & Rawalpindi',
  serviceArea: ['Rawalpindi', 'Islamabad'],
  address: {
    line1: 'Shop # 27, Al-Nafees Market',
    line2: 'City Sadar Road',
    city: 'Rawalpindi',
    country: 'Pakistan',
    countryCode: 'PK',
    display: 'Shop # 27, Al-Nafees Market, City Sadar Road, Rawalpindi, Pakistan',
  },
  phones: [
    { label: 'Primary', display: '+92 314 524 0309', e164: '+923145240309', provisional: true },
    { label: 'Secondary', display: '+92 312 506 4021', e164: '+923125064021', provisional: true },
  ],
  // Provisional preview route: owner must confirm this number is registered for WhatsApp Business.
  whatsapp: {
    display: '+92 314 524 0309',
    international: '923145240309',
    provisional: true,
  },
  // Existing public email is intentionally not printed yet; owner confirmation required before public use.
  email: null,
  hours: null,
  social: [],
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Shop 27, Al-Nafees Market, City Sadar Road, Rawalpindi, Pakistan'),
};

export function telHref(phone = company.phones[0]) {
  return `tel:${phone.e164}`;
}

export function whatsappUrl(message) {
  const base = `https://wa.me/${company.whatsapp.international}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const brandTop = 'Al Mustafa';export const brandBottom = 'Electric Traders';

export const generalWhatsappMessage =
  'Assalam-o-Alaikum, I would like to enquire about your services. I can share the equipment details and location.';

export const projectWhatsappMessage =
  'Assalam-o-Alaikum, I would like to discuss a project/installation requirement. I can share the site details and scope.';

export function serviceWhatsappMessage(serviceName) {
  return `Assalam-o-Alaikum, I need help with ${serviceName}. I can share the equipment details and location.`;
}

export function projectEnquiryMessage(projectTitle) {
  return `Assalam-o-Alaikum, I saw the published work "${projectTitle}" on your website and would like to discuss a similar requirement. I can share my requirement and location.`;
}
