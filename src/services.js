export const serviceGroups = {
  repair: {
    id: 'repair',
    title: 'Repair & maintenance',
    intro: 'Repair, rewinding, servicing and troubleshooting for motors, generators, pumps and related equipment.',
  },
  power: {
    id: 'power',
    title: 'Power & control',
    intro: 'Panel, starter and ATS (Automatic Transfer Switch) enquiries for power distribution and backup supply.',
  },
  works: {
    id: 'works',
    title: 'Engineering works & fabrication',
    intro: 'Electrical, mechanical and steel work enquiries for buildings, plant and site requirements.',
  },
  plant: {
    id: 'plant',
    title: 'Plant systems & equipment supply',
    intro: 'Firefighting pump systems, industrial cooling equipment and motors, pumps and generators supply.',
  },
};

export const services = [
  {
    slug: 'motor-rewinding',
    name: 'Motor rewinding & repair',
    shortName: 'Motor rewinding & repair',
    h1: 'Electric motor rewinding & repair',
    seoTitle: 'Motor Rewinding & Repair in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription:
      'Electric motor rewinding and repair enquiries for domestic, commercial and industrial equipment. Share your motor details by phone or WhatsApp.',
    group: 'repair',
    summary: 'Rewinding and repair for electric motors in domestic, commercial and industrial equipment.',
    lead: "Electric motor repair and rewinding for water motors, pumps, machinery and commercial equipment across Islamabad and Rawalpindi. Whether a motor has burnt out, stopped running or needs repair, tell us its rating and the fault.",
    problems: [["Motor has stopped or burnt out","Tell us whether the motor starts, runs intermittently or has stopped altogether. Share its nameplate and any visible damage."],["Motor is overheating or noisy","Describe when the symptoms occur and the equipment the motor drives."],["Repair or replace a motor","Share the existing rating and application to discuss assessment, rewinding or replacement."]],
    scopeItems: [
      'Electric motor rewinding and repair for pumps, machinery and other equipment.',
      'Related motor starter and component enquiries.',
      'Domestic, commercial and industrial motor applications.',
    ],
    quotePrompt: 'For a quotation, WhatsApp a photo of the motor nameplate and describe the fault and your location.',
    safetyNote: 'Do not open or touch faulty equipment yourself; an external nameplate photo is enough to start.',
    faqs: [
      {"q":"Where can I enquire about motor winding in Rawalpindi?","a":"Contact Al Mustafa Electric Traders at Al-Nafees Market, City Sadar Road, Rawalpindi. We accept motor rewinding enquiries from both Rawalpindi and Islamabad."},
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
    seoTitle: 'Generator Repair & Servicing in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription:
      'Discuss generator repair, servicing or maintenance in Islamabad and Rawalpindi. Contact us with your unit model, rating and reported issue.',
    group: 'repair',
    summary: 'Repair, servicing and maintenance for diesel and other generator sets.',
    lead: "Generator repair, maintenance and servicing for diesel and other generator sets in Islamabad and Rawalpindi. For a home generator, office backup unit or industrial generator, share the rating and describe the fault.",
    problems: [["Generator will not start","Tell us the model or kVA, fuel type and what happens when you try to start it."],["Generator runs but power is interrupted","Describe the fault and the equipment connected to the unit."],["Routine generator servicing","Share the generator details, operating conditions and servicing requirements."]],
    scopeItems: [
      'Generator troubleshooting and repair.',
      'Servicing and maintenance for generator sets.',
      'Replacement generator and related equipment supply enquiries.',
    ],
    quotePrompt: 'Send the generator model or kVA, the fault and your location on WhatsApp to discuss servicing or repair.',
    safetyNote: 'Do not open electrical enclosures or work on a running or fuel-fed unit.',
    faqs: [
      {"q":"Do you repair generators in Islamabad and Rawalpindi?","a":"We accept generator repair and servicing enquiries across both cities. Call or message with the location, model and issue to confirm availability and scope."},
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
    seoTitle: 'Water & Submersible Pump Repair in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription:
      'Water motor, pump and submersible pump repair and installation enquiries. Contact Al Mustafa Electric Traders with your pump details.',
    group: 'repair',
    summary: 'Water motor, pump and submersible pump repair and installation.',
    lead: "Water motor repair, water pump repair and submersible pump services in Islamabad and Rawalpindi. For a pump that is not running, has lost pressure or needs replacement, share its type and the problem.",
    problems: [["Water motor is not working","Tell us whether the motor stops, makes noise or fails to start. Share the nameplate if it is safe to access."],["Pump is running but water flow is poor","Describe the pump application, symptoms and when the problem began."],["Submersible pump installation or repair","Share its type, ratings and installation details so scope can be discussed."]],
    scopeItems: [
      'Water motor and pump repair.',
      'Submersible pump repair and installation enquiries.',
      'Pump installation and replacement equipment enquiries.',
      'Related industrial pump system work.',
    ],
    quotePrompt: 'Send the pump type or nameplate photo, the issue and your location to discuss repair, installation or supply.',
    safetyNote: 'Do not run damaged electrical equipment or open pump wiring yourself.',
    faqs: [
      {"q":"Can I enquire about water motor repair near City Sadar Road?","a":"Yes. Our address is Shop 27, Al-Nafees Market, City Sadar Road, Rawalpindi. We serve customers in Islamabad and Rawalpindi."},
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
    seoTitle: 'Electrical Panel & Starter Work in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription:
      'Electrical panel work, motor starter and anchor repair enquiries. Discuss your equipment, fault or project specification.',
    group: 'power',
    summary: 'Panel work, motor starters, anchor repair and fault troubleshooting.',
    lead: "Electrical panel repair, motor starter and anchor work in Islamabad and Rawalpindi for equipment, building and industrial control systems.",
    problems: [["Panel or starter fault","Share the type of equipment being controlled, where the fault has appeared and the symptoms."],["New control panel requirement","Send the intended equipment loads and non-confidential specifications or drawings."],["Electric motor starter or armature repair","Tell us the motor or starter rating and issue."]],
    scopeItems: [
      'Electrical panel work and troubleshooting.',
      'Electric motor starter and anchor/armature repair.',
      'Related pump and motor control equipment.',
      'New control panel and planned panel project enquiries.',
    ],
    quotePrompt: 'For panel work, share the equipment it controls, the fault or requirement and your site location.',
    safetyNote: 'Electrical panel faults should be handled by qualified personnel; do not open or touch live equipment.',
    faqs: [
      {"q":"Do you accept panel and starter repair enquiries from Islamabad?","a":"Yes. Contact the Rawalpindi team with equipment details and the site location to discuss the job."},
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
    seoTitle: 'Firefighting Pump Systems in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription:
      'Discuss fire pump and plant installation or maintenance for commercial and industrial sites. Share your required scope and specification.',
    group: 'plant',
    summary: 'Installation and maintenance enquiries for fire pump and plant systems.',
    lead: 'Installation and maintenance enquiries for fire pump and plant systems in commercial and industrial facilities.',
    problems: [["New fire pump room","Share the approved design, pump specifications and proposed scope."],["Existing pump system needs maintenance","Describe the existing equipment and the work required."],["Procurement enquiry","Share the BOQ and relevant specifications so scope and quotation can be discussed."]],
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
    seoTitle: 'Industrial HVAC & Chiller Services in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription:
      'Commercial and industrial chiller installation and maintenance enquiries. Discuss your equipment and site requirements with us.',
    group: 'plant',
    summary: 'Installation and maintenance enquiries for commercial and industrial chillers.',
    lead: 'Installation and maintenance enquiries for commercial and industrial HVAC and chiller systems.',
    problems: [["Chiller not performing as expected","Share the chiller model, application, capacity and reported fault."],["Planned maintenance","Describe the equipment and intended maintenance scope."],["New installation or upgrade","Send the cooling requirement, site type and drawings, if available."]],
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
    seoTitle: 'Motors, Pumps & Generator Supply in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription:
      'Request equipment supply based on required application, model, rating and quantity. Call or WhatsApp Al Mustafa Electric Traders.',
    group: 'plant',
    summary: 'Motor, pump, generator and related electrical equipment supply enquiries.',
    lead: 'Supply enquiries for motors, pumps, generators and related electrical equipment, based on your specification and application.',
    problems: [["Replacement equipment","Send the existing nameplate, duty and application."],["New equipment procurement","Share the desired specifications, quantity and delivery requirement."],["Multiple items for a project","Provide the relevant non-confidential BOQ or item list to discuss sourcing."]],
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
  {
    slug: 'electrical-works',
    name: 'Electrical works & electrician services',
    shortName: 'Electrical works',
    h1: 'Electrical works & electrician services',
    seoTitle: 'Electrician & Electrical Works in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription: 'Need an electrician in Islamabad or Rawalpindi? Discuss electrical faults, equipment connections, panel work and electrical installation requirements with Al Mustafa Electric Traders.',
    group: 'works',
    summary: 'Electrical fault and installation enquiries for homes, businesses and industrial sites.',
    lead: 'Looking for an electrician or an electrical contractor in Islamabad or Rawalpindi? Contact our Rawalpindi team for electrical work, equipment faults and installation requirements.',
    scopeItems: [
      'Electrical fault enquiries for residential, commercial and industrial equipment.',
      'Electrical installation and equipment connection requirements.',
      'Motor control, starter and panel work.',
      'Electrical requirements within larger renovation, maintenance and engineering projects.',
    ],
    problems: [
      ['Electrical fault at home or at a business', 'Describe the fault, where it occurs and any affected equipment. We can discuss the appropriate scope and availability.'],
      ['Motor, pump or generator electrical issue', 'Identify the equipment and symptoms, and share its nameplate if accessible.'],
      ['Planned installation', 'Share the intended loads, drawings or requirements so the work can be assessed.'],
    ],
    quotePrompt: 'Call or WhatsApp with your location and a brief description of the electrical issue or installation. For site works, send any relevant non-confidential drawings.',
    safetyNote: 'Do not touch exposed wiring or live equipment. If there is an immediate danger, move away and seek qualified emergency assistance.',
    faqs: [
      { q: 'Do you take electrical work enquiries in both Islamabad and Rawalpindi?', a: 'Yes. Our business is based in Rawalpindi and serves both cities. Contact us to confirm the requirement, location and availability.' },
      { q: 'Can I ask about electrical work for a commercial property?', a: 'Yes. Share the equipment, intended load or project scope so we can discuss the work required.' },
      { q: 'Can I request an electrician for a fault?', a: 'Call or WhatsApp with the details. We will discuss the nature of the fault and the appropriate next step; availability depends on the work.' },
    ],
    whatsappMessage: 'Assalam-o-Alaikum, I need electrical work/electrician services. Location: __. Requirement: __.',
    related: ['electrical-panels', 'motor-rewinding', 'generator-repair'],
  },
  {
    slug: 'mechanical-works',
    name: 'Mechanical works & plant installation',
    shortName: 'Mechanical works',
    h1: 'Mechanical works & equipment installation',
    seoTitle: 'Mechanical Works & Plant Installation in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription: 'Discuss mechanical equipment repairs, installation, pump systems, plant work and commercial or industrial maintenance in Islamabad and Rawalpindi.',
    group: 'works',
    summary: 'Mechanical equipment work, plant maintenance and installation enquiries.',
    lead: 'Mechanical work for equipment, pumps, plant and building systems, from a repair enquiry to a planned installation in Islamabad or Rawalpindi.',
    scopeItems: [
      'Mechanical equipment and pump system repair or replacement enquiries.',
      'Plant equipment installation and maintenance requirements.',
      'Pump, motor, generator and HVAC-related mechanical work.',
      'Mechanical work packages based on site requirements, drawings or BOQs.',
    ],
    problems: [
      ['Existing equipment needs attention', 'Share the equipment type and fault, including unusual noise, vibration or loss of performance.'],
      ['Equipment replacement or plant upgrade', 'Share the existing equipment specifications and the intended operating requirement.'],
      ['New mechanical work package', 'Send the required scope, drawings or bill of quantities and project location.'],
    ],
    quotePrompt: 'Share the site type, equipment specifications and requested scope. For project work, include the relevant drawings or bill of quantities.',
    safetyNote: 'Do not inspect moving equipment or open machinery yourself. Work and associated testing requirements are agreed for each project.',
    faqs: [
      { q: 'Can I discuss mechanical maintenance for my facility?', a: 'Yes. Send details of the equipment and its maintenance or repair needs so scope and availability can be discussed.' },
      { q: 'Do you handle mechanical installation enquiries?', a: 'We accept enquiries for mechanical equipment, pumps and plant installations. Share site and equipment requirements.' },
      { q: 'Can you quote on a mechanical BOQ?', a: 'Contact our team with the required scope, quantities, specifications and project location to discuss a quotation.' },
    ],
    whatsappMessage: 'Assalam-o-Alaikum, I need mechanical works/plant installation. Location: __. Equipment or scope: __.',
    related: ['pump-repair', 'industrial-hvac-chillers', 'steel-works'],
  },
  {
    slug: 'steel-works',
    name: 'Steel works & fabrication enquiries',
    shortName: 'Steel works',
    h1: 'Steel works & fabrication',
    seoTitle: 'Steel Works & Fabrication in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription: 'Discuss steel work and fabrication requirements for commercial, industrial and construction projects in Islamabad and Rawalpindi. Send specifications or BOQ directly.',
    group: 'works',
    summary: 'Steel work enquiries for engineering, construction and plant requirements.',
    lead: 'Need steel work for a site or an engineering project in Islamabad or Rawalpindi? Share dimensions, material requirements, photographs or drawings with our team to discuss the job.',
    scopeItems: [
      'Steel work and metal fabrication enquiries based on drawings and specifications.',
      'Steel requirements associated with equipment and plant installations.',
      'Project-specific fabrication and installation scope enquiries.',
      'Quotation discussions based on dimensions, materials and quantities.',
    ],
    problems: [
      ['Steel work for an existing site', 'Identify the item, its purpose, dimensions and site location.'],
      ['Fabrication requirement', 'Share the drawing or sketch, quantity and required material if known.'],
      ['Steel package in a larger contract', 'Send the relevant BOQ and specifications to discuss scope, delivery and installation.'],
    ],
    quotePrompt: 'Send non-confidential drawings, dimensions, material grade if specified, quantities and the site location. Confirm whether fabrication, installation or both are required.',
    safetyNote: 'Structural design, load-bearing use, welding requirements and acceptance criteria must be assessed and agreed for the specific project.',
    faqs: [
      { q: 'Can I request a quote for steel fabrication?', a: 'Yes. Share the intended use, dimensions, quantity and drawings or photos. Feasibility and exact scope must be confirmed before a quotation.' },
      { q: 'Can you quote steel works from a BOQ?', a: 'Send the relevant specification and quantities to discuss the work package.' },
      { q: 'Do you take steel work enquiries in Islamabad?', a: 'We serve Islamabad and Rawalpindi from our Rawalpindi location. Contact us about your site and requirements.' },
    ],
    whatsappMessage: 'Assalam-o-Alaikum, I need steel works/fabrication. Location: __. Dimensions or drawings: __. Scope: __.',
    related: ['mechanical-works', 'equipment-supply', 'electrical-works'],
  },
  {
    slug: 'ats-panels',
    name: 'ATS panels & automatic transfer',
    shortName: 'ATS panels & transfer',
    h1: 'ATS panel supply, installation and service enquiries',
    seoTitle: 'ATS Panel Services in Islamabad & Rawalpindi | Al Mustafa Electric Traders',
    seoDescription:
      'ATS (Automatic Transfer Switch) panel installation, troubleshooting, repair and supply enquiries in Islamabad and Rawalpindi. Discuss your backup power arrangement with us.',
    group: 'power',
    summary: 'Installation, troubleshooting, repair and supply enquiries for ATS and automatic transfer arrangements.',
    lead: 'ATS (Automatic Transfer Switch) enquiries for switching between mains and backup supply. Tell us the existing arrangement, rating and issue, or share the requirement for a new installation in Islamabad or Rawalpindi.',
    problems: [
      ['Backup power is not transferring automatically', 'Describe the mains and generator arrangement, ATS or changeover type and what happens during a power cut.'],
      ['ATS panel fault or repeated tripping', 'Share the panel rating, equipment served, fault symptoms and any safe external observation.'],
      ['New ATS installation or supply enquiry', 'Send the required rating, supply arrangement, application, specifications or drawings for review.'],
    ],
    scopeItems: [
      'ATS installation, troubleshooting and repair enquiries.',
      'Maintenance and replacement enquiries for automatic transfer arrangements.',
      'ATS equipment supply based on confirmed ratings and application.',
      'Related generator, panel and control system coordination as part of an agreed scope.',
    ],
    quotePrompt: 'Share the ATS or changeover rating, mains/generator arrangement, fault or project specification and your location.',
    safetyNote: 'ATS equipment involves live electrical circuits. Do not open panels or attempt bypassing interlocks; leave testing and work to qualified personnel.',
    faqs: [
      { q: 'What is an ATS?', a: 'An Automatic Transfer Switch controls the changeover between mains and backup power. Its suitability depends on the supply arrangement, rating and application requirements; scope is confirmed per site.' },
      { q: 'Do you handle repair, installation and supply?', a: 'We accept ATS enquiry types for installation, troubleshooting, maintenance and equipment supply. Share the existing arrangement or specification so the exact scope can be discussed.' },
      { q: 'Can I discuss AMF or synchronisation?', a: 'Describe the generator control and transfer arrangement in your enquiry. Related control requirements are confirmed against the actual equipment and project scope.' },
    ],
    whatsappMessage: 'Assalam-o-Alaikum, I have an ATS (Automatic Transfer Switch) enquiry. Location: __. Rating/arrangement: __. Requirement or fault: __.',
    related: ['electrical-panels', 'generator-repair', 'equipment-supply'],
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
