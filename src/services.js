export const serviceGroups = {
  repair: {
    id: 'repair',
    title: 'Repair & maintenance',
    intro: 'For equipment that has stopped, is overheating or is no longer operating as expected.',
  },
  install: {
    id: 'install',
    title: 'Installations & equipment supply',
    intro: 'For planned installations, replacement equipment and project requirements.',
  },
};

export const services = [
  {
    slug: 'motor-rewinding',
    name: 'Motor rewinding & repair',
    shortName: 'Motor rewinding & repair',
    h1: 'Electric motor rewinding and repair',
    seoTitle: 'Motor Rewinding & Repair in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Electric motor rewinding and repair enquiries for domestic, commercial and industrial equipment. Share your motor details by phone or WhatsApp.',
    group: 'repair',
    summary:
      'Repair and rewinding for electric motors used in homes, businesses and industrial equipment.',
    cardScope: 'Domestic, commercial and industrial motors',
    lead: 'If a motor has stopped, overheats or is no longer operating as expected, contact Al Mustafa Engineering to discuss inspection and repair. We provide motor rewinding services for domestic, commercial and industrial applications in Islamabad and Rawalpindi.',
    scopeIntro:
      'Motor rewinding and repair is for electric motors that need attention after a fault or a decline in operation. The right approach depends on the motor, its application and its present condition.',
    scopeItems: [
      'Electric motor rewinding and repair for motors used in pumps, machinery and other equipment.',
      'Related motor starter and component enquiries.',
      'Domestic, commercial and industrial motor applications in Islamabad and Rawalpindi.',
    ],
    consideration:
      'Whether a motor should be repaired or replaced depends on its condition, the required specifications and part availability. Discuss the equipment with us before deciding.',
    shareItems: [
      'Motor type and the equipment it drives',
      'Rating in kW or HP, and voltage if known',
      'Model number or a clear photo of the nameplate',
      'The symptoms you have observed and your locality',
    ],
    safetyNote:
      'Do not energize faulty equipment or remove covers to inspect it yourself. Share only safe, external details and let the team advise on the next step.',
    faqs: [
      {
        q: 'Is rewinding always the right solution?',
        a: 'No. The condition of the motor, availability of parts, ratings and repair cost determine whether repair or replacement is suitable. Discuss the equipment with us before deciding.',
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
    summary:
      'Troubleshooting, servicing and repair for generators, including diesel generator sets.',
    cardScope: 'Residential, commercial and industrial generator sets',
    lead: 'When a generator is not starting or is performing poorly, the first step is to understand the type of unit and the reported fault. We provide generator repair and maintenance services for residential, commercial and industrial applications in the twin cities.',
    scopeIntro:
      'Generator repair and servicing covers units that are hard to start, running poorly or in need of routine attention. The exact engine and electrical work depends on the model and an assessment of the unit.',
    scopeItems: [
      'Generator troubleshooting and repair.',
      'Generator servicing and maintenance.',
      'Replacement generator and related equipment supply enquiries.',
      'Residential, commercial and industrial generator applications.',
    ],
    consideration:
      'The scope of work follows the generator type, its condition and the fault you describe. Share the unit details so the requirement can be discussed.',
    shareItems: [
      'Generator brand and model',
      'kVA rating, if known',
      'Fuel type and whether it is a standby or prime unit',
      'The fault or service required, and your locality',
    ],
    safetyNote:
      'Discuss only what you can observe safely from the outside. Do not open electrical enclosures or work on a running or fuel-fed unit.',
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
    shortName: 'Pump & submersible pump services',
    h1: 'Water pump and submersible pump services',
    seoTitle: 'Water & Submersible Pump Repair in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Water motor, pump and submersible pump repair and installation enquiries. Contact Al Mustafa Engineering with your pump details.',
    group: 'repair',
    summary: 'Water motor, pump and submersible pump repair and installation.',
    cardScope: 'Water motors, submersible pumps and pump installations',
    lead: 'We handle pump and water motor repair and installation enquiries, including submersible pumps used for homes, buildings and commercial systems. Tell us the equipment and what has changed in its operation.',
    scopeIntro:
      'Pump services cover repair, installation and replacement enquiries for water motors and submersible pumps, along with related industrial pump system work.',
    scopeItems: [
      'Water motor and pump repair.',
      'Submersible pump repair and installation enquiries.',
      'Pump installation and replacement equipment enquiries.',
      'Related industrial pump system work.',
    ],
    consideration:
      'The pump type, its application and the installation situation guide what needs to be done. Share the details and the team can discuss assessment and scope.',
    shareItems: [
      'Pump type, model or rating if known',
      'The issue you are facing and how the pump is used',
      'Whether the enquiry is for repair, installation or replacement',
      'Your locality and the site or installation situation',
    ],
    safetyNote:
      'Do not run damaged electrical equipment and do not attempt to open a pump or its wiring yourself.',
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
    summary:
      'Panel work, starter and anchor repair, and troubleshooting of related electrical components.',
    cardScope: 'Panel work, starters and anchor/armature repair',
    lead: 'Al Mustafa Engineering handles electrical panel work and related motor starter and anchor repair enquiries, including equipment used in commercial and industrial operations.',
    scopeIntro:
      'Electrical panel and starter work covers troubleshooting, repair and new panel enquiries for motor-driven and related equipment.',
    scopeItems: [
      'Electrical panel work and troubleshooting.',
      'Electric motor starter and anchor/armature repair.',
      'Related pump and motor control equipment.',
      'New control panel and planned panel project enquiries.',
    ],
    consideration:
      'Planned panel work depends on the equipment being controlled, the specification and the site requirement. Share the details so feasibility and scope can be discussed.',
    shareItems: [
      'The purpose of the panel and the equipment it controls',
      'The reported fault or the requirement for a new panel',
      'Voltage or rating, if known',
      'Job locality, and specifications or a BOQ for planned work',
    ],
    safetyNote:
      'Electrical panel faults should be handled by qualified personnel. Do not open or touch live equipment. A safe photo of the outside of the panel is enough to start the discussion.',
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
    summary:
      'Installation and maintenance enquiries for fire pump and plant systems.',
    cardScope: 'Fire pump and plant installation & maintenance enquiries',
    lead: 'We accept enquiries for fire pump and plant installation and maintenance for commercial and industrial facilities. Share the site requirements, equipment specifications and intended scope so the team can discuss the work.',
    scopeIntro:
      'Firefighting pump system work is planned around the facility, the project specification and the required scope of installation or maintenance.',
    scopeItems: [
      'Fire pump and plant installation enquiries for commercial and industrial sites.',
      'Fire pump maintenance enquiries.',
      'Related pump and control system work as part of an agreed project scope.',
    ],
    consideration:
      'Fire pump systems are life-safety work. Requirements, approvals, design and testing are agreed for the specific project with the appropriate qualified professionals and authorities.',
    shareItems: [
      'Site type and location',
      'The approved design or specification, if available',
      'Pump duty, rating or existing equipment details',
      'Whether the requirement is installation, maintenance or both',
      'BOQ or tender details, if relevant to the enquiry',
    ],
    safetyNote:
      'Applicable approvals, required credentials, testing and acceptance documents are confirmed for each specific project. This website does not establish regulatory approval.',
    faqs: [
      {
        q: 'Can you quote from a BOQ?',
        a: 'Send the relevant non-confidential specification on WhatsApp or call to discuss the appropriate way to share project documents.',
      },
      {
        q: 'Does this website establish regulatory approval?',
        a: 'No. Applicable approvals, required credentials, testing and acceptance documents are confirmed for the specific project.',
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
    summary: 'Commercial and industrial chiller installation and maintenance enquiries.',
    cardScope: 'Commercial and industrial chiller systems',
    lead: 'We handle commercial and industrial HVAC and chiller installation and maintenance enquiries. Tell us about the unit, facility and the work required.',
    scopeIntro:
      'Industrial HVAC and chiller enquiries cover installation and maintenance work for commercial and industrial facilities.',
    scopeItems: [
      'Chiller-related installation enquiries.',
      'Chiller maintenance enquiries.',
      'Associated pumps and controls as part of an agreed scope.',
    ],
    consideration:
      'The equipment type, cooling requirement and site conditions determine the scope. Share what you know about the unit and the facility so the requirement can be discussed.',
    shareItems: [
      'Equipment model and type, if known',
      'Cooling capacity if known, or the new project requirement',
      'The fault you have observed or the work required',
      'Site type, area and any operating constraints',
    ],
    safetyNote:
      'Do not attempt to open refrigeration or electrical equipment yourself. Share only safe external details and let the team advise on the next step.',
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
    shortName: 'Motors, pumps & generator supply',
    h1: 'Motor, pump and generator supply',
    seoTitle: 'Motors, Pumps & Generator Supply in Islamabad & Rawalpindi | AME',
    seoDescription:
      'Request equipment supply based on required application, model, rating and quantity. Call or WhatsApp Al Mustafa Engineering.',
    group: 'install',
    summary: 'Equipment enquiries based on your model, specifications and application.',
    cardScope: 'Motors, pumps, generators and related electrical equipment',
    lead: 'Looking for replacement equipment or sourcing for a project? Al Mustafa Engineering accepts motor, pump, generator and related electrical equipment supply enquiries based on your requirements.',
    scopeIntro:
      'Equipment supply is enquiry-based. Share the application, specifications and quantity, and the team can discuss availability and a quotation with you.',
    scopeItems: [
      'Motors, pumps and generators for replacement or project requirements.',
      'Related electrical equipment supply enquiries.',
      'Specification-based sourcing for facilities, contractors and projects.',
    ],
    consideration:
      'The right equipment depends on the application, rating and required specifications. Share as much detail as you have so availability can be discussed.',
    shareItems: [
      'The intended application and equipment type',
      'Brand or model if you are matching an existing unit',
      'Rating, specifications and quantity',
      'Your location and required date',
      'A photo of the existing nameplate, where available',
    ],
    safetyNote:
      'No prices, stock levels or brand/dealer statuses are published on this website. Availability and quotation are confirmed for each enquiry.',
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
