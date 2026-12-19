export const serviceGroups = {
  repair: {
    id: 'repair',
    title: 'Repair & maintenance',
    intro: 'Repair, servicing and troubleshooting for motors, generators, pumps and panels.',
  },
  install: {
    id: 'install',
    title: 'Installations & equipment supply',
    intro: 'Installation, maintenance and supply enquiries for projects and facilities.',
  },
};

export const services = [
  {
    slug: 'motor-rewinding',
    name: 'Motor rewinding & repair',
    shortName: 'Motor rewinding & repair',
    h1: 'Electric motor rewinding & repair',
    seoTitle: 'Motor Rewinding & Repair in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Electric motor rewinding and repair enquiries for domestic, commercial and industrial equipment. Share your motor details by phone or WhatsApp.',
    group: 'repair',
    summary: 'Rewinding and repair for electric motors in domestic, commercial and industrial equipment.',
    lead: 'Repair and rewinding of electric motors for pumps, machinery and commercial equipment in Islamabad and Rawalpindi.',
    scopeItems: [
      'Electric motor rewinding and repair for pumps, machinery and other equipment.',
      'Related motor starter and component enquiries.',
      'Domestic, commercial and industrial motor applications.',
    ],
    quotePrompt: 'For a quotation, WhatsApp a photo of the motor nameplate and describe the fault and your location.',
    safetyNote: 'Do not open or touch faulty equipment yourself; an external nameplate photo is enough to start.',
    faqs: [
      {
        q: 'Is rewinding always the right solution?',
        a: 'No. The condition of the motor, parts availability, ratings and repair cost determine whether repair or replacement is suitable. Discuss the equipment with us before deciding.',
      },
      {
        q: 'How long will motor repair take?',
        a: 'Timing depends on inspection, damage and material availability. Confirm the estimate with the team once the motor details are discussed.',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum, I need help with motor rewinding/repair. Location: __. Motor type/rating: __. Issue: __.',
    related: ['pump-repair', 'electrical-panels', 'equipment-supply'],
  },
  {
    slug: 'generator-repair',
    name: 'Generator repair & servicing',
    shortName: 'Generator repair & servicing',
    h1: 'Generator repair and servicing',
    seoTitle: 'Generator Repair & Servicing in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Discuss generator repair, servicing or maintenance in Islamabad and Rawalpindi. Contact us with your unit model, rating and reported issue.',
    group: 'repair',
    summary: 'Repair, servicing and maintenance for diesel and other generator sets.',
    lead: 'Diagnosis, repair and servicing for generators used in homes, businesses and industrial facilities.',
    scopeItems: [
      'Generator troubleshooting and repair.',
      'Servicing and maintenance for generator sets.',
      'Replacement generator and related equipment supply enquiries.',
    ],
    quotePrompt: 'Send the generator model or kVA, the fault and your location on WhatsApp to discuss servicing or repair.',
    safetyNote: 'Do not open electrical enclosures or work on a running or fuel-fed unit.',
    faqs: [
      {
        q: 'Can I enquire about a commercial generator?',
        a: 'Yes. Share its rating, location and the problem so availability and the job scope can be discussed.',
      },
      {
        q: 'Can I get a fixed repair price online?',
        a: 'Not without understanding the fault and the equipment. Contact us for a job-specific estimate.',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum, I need generator repair/servicing. Location: __. Model/kVA: __. Fault: __.',
    related: ['equipment-supply', 'electrical-panels', 'motor-rewinding'],
  },
  {
    slug: 'pump-repair',
    name: 'Pump & submersible pump services',
    shortName: 'Water & submersible pumps',
    h1: 'Water pump and submersible pump services',
    seoTitle: 'Water & Submersible Pump Repair in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Water motor, pump and submersible pump repair and installation enquiries. Contact Al Mustafa Engineering with your pump details.',
    group: 'repair',
    summary: 'Water motor, pump and submersible pump repair and installation.',
    lead: 'Repair, installation and replacement enquiries for water motors, pumps and submersible pumps.',
    scopeItems: [
      'Water motor and pump repair.',
      'Submersible pump repair and installation enquiries.',
      'Pump installation and replacement equipment enquiries.',
      'Related industrial pump system work.',
    ],
    quotePrompt: 'Send the pump type or nameplate photo, the issue and your location to discuss repair, installation or supply.',
    safetyNote: 'Do not run damaged electrical equipment or open pump wiring yourself.',
    faqs: [
      {
        q: 'Do you also supply pumps?',
        a: 'We accept supply enquiries. Share the duty, application and specifications so suitable equipment can be discussed.',
      },
      {
        q: 'Can you repair my submersible pump?',
        a: 'Contact us with the nameplate details and the issue. The team can then discuss an assessment and the scope.',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum, I need pump/submersible pump services. Location: __. Pump type: __. Issue: __.',
    related: ['motor-rewinding', 'electrical-panels', 'equipment-supply'],
  },
  {
    slug: 'electrical-panels',
    name: 'Electrical panels & starters',
    shortName: 'Electrical panels & starters',
    h1: 'Electrical panel, starter and anchor work',
    seoTitle: 'Electrical Panel & Starter Work in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Electrical panel work, motor starter and anchor repair enquiries. Discuss your equipment, fault or project specification.',
    group: 'repair',
    summary: 'Panel work, motor starters, anchor repair and fault troubleshooting.',
    lead: 'Electrical panel work, motor starter and anchor repair, and troubleshooting for commercial and industrial equipment.',
    scopeItems: [
      'Electrical panel work and troubleshooting.',
      'Electric motor starter and anchor/armature repair.',
      'Related pump and motor control equipment.',
      'New control panel and planned panel project enquiries.',
    ],
    quotePrompt: 'For panel work, share the equipment it controls, the fault or requirement and your site location.',
    safetyNote: 'Electrical panel faults should be handled by qualified personnel; do not open or touch live equipment.',
    faqs: [
      {
        q: 'Can I ask about a new control panel?',
        a: 'Yes. Share drawings or a requirements brief through WhatsApp or by phone, and the team can discuss feasibility and scope.',
      },
      {
        q: 'Can I repair an electrical panel myself?',
        a: 'Electrical panel faults should be handled by qualified personnel. Do not open or touch live equipment.',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum, I need electrical panel/starter work. Location: __. Equipment: __. Requirement: __.',
    related: ['motor-rewinding', 'pump-repair', 'firefighting-pump-systems'],
  },
  {
    slug: 'firefighting-pump-systems',
    name: 'Firefighting pump systems',
    shortName: 'Firefighting pump systems',
    h1: 'Firefighting pump systems',
    seoTitle: 'Firefighting Pump Systems in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Discuss fire pump and plant installation or maintenance for commercial and industrial sites. Share your required scope and specification.',
    group: 'install',
    summary: 'Installation and maintenance enquiries for fire pump and plant systems.',
    lead: 'Installation and maintenance enquiries for fire pump and plant systems in commercial and industrial facilities.',
    scopeItems: [
      'Fire pump and plant installation enquiries.',
      'Fire pump maintenance enquiries.',
      'Related pump and control system work as part of an agreed project scope.',
    ],
    quotePrompt:
      'Share the site type, required scope and any specification or BOQ through WhatsApp or by phone. Non-confidential documents only.',
    safetyNote: 'Installation scope and applicable testing and approvals are agreed for each project.',
    faqs: [
      {
        q: 'Can you quote from a BOQ?',
        a: 'Share the relevant non-confidential specification via WhatsApp or call to discuss the appropriate way to share project documents.',
      },
      {
        q: 'Do you handle maintenance as well as installation?',
        a: 'Yes. Share the existing equipment details, condition and intended maintenance scope so the requirement can be discussed.',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum, I would like to discuss a firefighting pump system project. Location: __. Scope: __. Specifications available: __.',
    related: ['pump-repair', 'electrical-panels', 'industrial-hvac-chillers'],
  },
  {
    slug: 'industrial-hvac-chillers',
    name: 'Industrial HVAC & chillers',
    shortName: 'Industrial HVAC & chillers',
    h1: 'Industrial HVAC and chiller systems',
    seoTitle: 'Industrial HVAC & Chiller Services in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Commercial and industrial chiller installation and maintenance enquiries. Discuss your equipment and site requirements with us.',
    group: 'install',
    summary: 'Installation and maintenance enquiries for commercial and industrial chillers.',
    lead: 'Installation and maintenance enquiries for commercial and industrial HVAC and chiller systems.',
    scopeItems: [
      'Chiller installation enquiries for commercial and industrial sites.',
      'Chiller maintenance enquiries.',
      'Associated pumps and controls as part of an agreed scope.',
    ],
    quotePrompt: 'Send the chiller model or cooling requirement, site type and the fault or planned scope.',
    safetyNote: 'Do not open refrigeration or electrical equipment yourself.',
    faqs: [
      {
        q: 'Can I enquire about an existing chiller?',
        a: 'Yes. Describe the equipment, the issue and the site so the appropriate scope can be discussed.',
      },
      {
        q: 'Can I send a project specification?',
        a: 'Yes. Contact us with the required capacity and project brief to discuss the requirement.',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum, I need to discuss an HVAC/chiller requirement. Location: __. Model/capacity: __. Scope: __.',
    related: ['electrical-panels', 'pump-repair', 'firefighting-pump-systems'],
  },
  {
    slug: 'equipment-supply',
    name: 'Motors, pumps & generator supply',
    shortName: 'Equipment supply',
    h1: 'Motor, pump and generator supply',
    seoTitle: 'Motors, Pumps & Generator Supply in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Request equipment supply based on required application, model, rating and quantity. Call or WhatsApp Al Mustafa Engineering.',
    group: 'install',
    summary: 'Motor, pump, generator and related electrical equipment supply enquiries.',
    lead: 'Supply enquiries for motors, pumps, generators and related electrical equipment, based on your specification and application.',
    scopeItems: [
      'Motors, pumps and generators for replacement or project requirements.',
      'Related electrical equipment supply enquiries.',
      'Specification-based sourcing for facilities, contractors and projects.',
    ],
    quotePrompt: 'Share the equipment type, application, rating, quantity and required date for a supply quotation.',
    safetyNote: null,
    faqs: [
      {
        q: 'Can you quote for multiple items?',
        a: 'Share your list or specification on WhatsApp to discuss availability and a quotation.',
      },
      {
        q: 'Can you recommend a match for an existing motor or pump?',
        a: 'Share the existing nameplate and the application. The right match depends on the verified requirements.',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum, I need an equipment supply quotation. Location: __. Items/specification: __. Quantity: __.',
    related: ['motor-rewinding', 'pump-repair', 'generator-repair'],
  },
];

export function getService(slug) {
  return services.find((s) => s.slug === slug) || null;
}

export function relatedServices(service) {
  return service.related.map((slug) => getService(slug)).filter(Boolean);
}

export function servicesByGroup(groupId) {
  return services.filter((s) => s.group === groupId);
}
