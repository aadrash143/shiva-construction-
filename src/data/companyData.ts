export interface ServiceCapability {
  index: string;
  title: string;
  summary: string;
  scopePoints: string[];
  image: string;
  imageAlt: string;
  category: 'mechanical' | 'structural' | 'ei' | 'scaffolding' | 'civil';
}

export interface ProjectRecord {
  id: number;
  client: string;
  endClient: string;
  location: string;
  scope: string;
  valueLabel: string;
  valueInCrores: number;
  period: string;
  status: 'Ongoing' | 'Completed';
  category: 'Piping & Mechanical' | 'Structural & Equipment' | 'E&I & Manpower';
}

export interface ManpowerRole {
  role: string;
  count: number;
}

export interface RegistrationRecord {
  department: string;
  registrationNumber: string;
}

export const COMPANY_INFO = {
  name: 'Shiva Construction Company',
  shortName: 'SCC',
  founded: 'January 2015',
  yearsExperience: '11+',
  motto: 'Client Satisfaction and Timely Project Completion',
  email: 'shivaconst95@gmail.com',
  phones: ['8469962679', '7984944722', '9304586686'],
  karnalAddress:
    'Telu Singh Colony, Ward No. 15, Near KDM School, Gharunda, Karnal – 132114 (Haryana)',
  jamnagarAddress:
    'Maruti Nagar, Sikka, Hanuman Mandir, Jamnagar – 361140 (Gujarat)',
  leadership: [
    { role: 'Managing Director', name: 'Mr. Ranjan Singh' },
    { role: 'Resident Construction Manager (R.C.M)', name: 'Mr. Shubham Kumar Singh' },
  ],
  profilePdfUrl: '/assets/aistudio/Shiva_Construction_Company_Animated_Profile_8bc82571.pdf',
  logoUrl: '/images/scc-logo.jpg',
};

export const HERO_METRICS = [
  {
    value: '11+ Years',
    label: 'Proven Industrial Execution',
    detail: 'Established January 2015',
  },
  {
    value: '₹30.52 Cr',
    label: 'Annual Turnover (AY 2025–26)',
    detail: '3.8x growth over 3 years',
  },
  {
    value: '1,266+',
    label: 'Active Skilled Workforce',
    detail: 'Mechanical & E&I divisions',
  },
  {
    value: '24+ Contracts',
    label: 'Major Refinery & Steel Sites',
    detail: 'Pan-India EPC execution',
  },
];

export const INDUSTRIES_SERVED = [
  {
    name: 'Oil & Gas Refineries',
    detail: 'CDU/VDU, DHDT, VGOHDT, DCU, SRU, and offsite piping packages.',
  },
  {
    name: 'Petrochemicals',
    detail: 'Naphtha crackers, ethanol units, MEG plants, and process piping.',
  },
  {
    name: 'Integrated Steel Plants',
    detail: 'Blast Furnace-2, Coke Oven, Hot Strip Mill-2, and grinding units.',
  },
  {
    name: 'Power Plants',
    detail: 'High-pressure utility piping, boiler structures, and E&I cabling.',
  },
  {
    name: 'Fertilizers & Chemicals',
    detail: 'Process equipment erection, valve manifolds, and plant maintenance.',
  },
];

export const SERVICES: ServiceCapability[] = [
  {
    index: '01',
    title: 'Above-Ground & Underground Piping',
    summary:
      'Complete fabrication, erection, hydro-testing, pre-commissioning, and commissioning of process and utility pipelines across refinery and petrochemical units.',
    scopePoints: [
      'Carbon steel, alloy steel & stainless steel process piping',
      'Offsite pipe racks, gas pipelines & valve manifold stations',
      'NDT coordination, flushing, hydro-testing & box-up',
    ],
    image: '/images/piping-loop-work.jpg',
    imageAlt: 'Industrial process piping loop installation and flange alignment at refinery unit',
    category: 'mechanical',
  },
  {
    index: '02',
    title: 'Structural Works & Heavy Equipment Erection',
    summary:
      'Precision rigging, alignment, and erection of static equipment, heat exchangers, pipe-rack modules, and heavy steel plant structures.',
    scopePoints: [
      'Shell-and-tube heat exchangers, vessels & columns',
      'Blast furnace, coke oven & boat-landing steel structures',
      'Heavy crane rigging & modular fabrication at yard and site',
    ],
    image: '/images/heat-exchanger-equipment.jpg',
    imageAlt: 'Multi-tier industrial heat exchanger banks erected on concrete pedestals',
    category: 'structural',
  },
  {
    index: '03',
    title: 'Electrical & Instrumentation (E&I)',
    summary:
      'Dedicated E&I engineering teams executing high-density cable tray routing, power and control cabling, and precision field instrumentation.',
    scopePoints: [
      'Cable tray fabrication, laying, glanding & termination',
      'Field pressure/flow transmitters & impulse tubing manifolds',
      'Loop checking, calibration & pre-commissioning support',
    ],
    image: '/images/electrical-cable-trays.jpg',
    imageAlt: 'Organized industrial electrical and instrumentation cable tray routing',
    category: 'ei',
  },
  {
    index: '04',
    title: 'Specialized Industrial Scaffolding',
    summary:
      'Certified hanging, tubular, and custom-designed scaffolding systems engineered for safe high-elevation access in complex process units.',
    scopePoints: [
      'Hanging & tubular scaffolding up to 40 m height (DFCU MPR-2)',
      'Design scaffolding for boiler, column & piperack access',
      '230+ trained scaffolders supervised by dedicated safety officers',
    ],
    image: '/images/heavy-pipe-erection.jpg',
    imageAlt: 'Heavy crane rigging lifting large-diameter fabricated piping section on site',
    category: 'scaffolding',
  },
  {
    index: '05',
    title: 'Civil Construction & Manpower Supply',
    summary:
      'Turnkey industrial civil works, plant housekeeping services, and rapid mobilization of trade-tested mechanical & E&I manpower with tools and tackles.',
    scopePoints: [
      'Industrial civil works & Hot Strip Mill-2 site services',
      '6G/4G/3G/2G certified welders, millwright fitters & riggers',
      'Complete tools, tackles & site supervision deployment',
    ],
    image: '/images/instrumentation-transmitters.jpg',
    imageAlt: 'Row of calibrated industrial pressure transmitters and stainless impulse tubing',
    category: 'civil',
  },
];

export const TURNOVER_HISTORY = [
  { year: 'AY 2023–2024', amountCrores: 7.93, label: '₹7.93 Crore' },
  { year: 'AY 2024–2025', amountCrores: 18.93, label: '₹18.93 Crore' },
  { year: 'AY 2025–2026', amountCrores: 30.52, label: '₹30.52 Crore (Approx.)' },
];

export const PROJECTS: ProjectRecord[] = [
  {
    id: 1,
    client: 'B&R (India) Ltd.',
    endClient: 'IOCL Refinery (AVU Site, P-25)',
    location: 'Panipat, Haryana',
    scope: 'Fabrication & erection of Piping, Equipment & Structural works',
    valueLabel: '₹22.12 Cr',
    valueInCrores: 22.12,
    period: 'Mar 2024 – Ongoing',
    status: 'Ongoing',
    category: 'Piping & Mechanical',
  },
  {
    id: 2,
    client: 'Tata Projects Ltd.',
    endClient: 'HPCL Rajasthan Refinery (CDU/VDU)',
    location: 'Pachpadra, Balotra, Rajasthan',
    scope: 'Manpower supply with tools & tackles for Mechanical, Structure & Scaffolding',
    valueLabel: '₹11.16 Cr',
    valueInCrores: 11.16,
    period: 'Nov 2023 – Ongoing',
    status: 'Ongoing',
    category: 'E&I & Manpower',
  },
  {
    id: 3,
    client: 'Tata Projects Ltd.',
    endClient: 'HPCL Rajasthan Refinery (VGOHDT)',
    location: 'Pachpadra, Balotra, Rajasthan',
    scope: 'Manpower supply with tools & tackles for Mechanical Piping & Scaffolding',
    valueLabel: '₹9.09 Cr',
    valueInCrores: 9.09,
    period: 'Feb 2024 – Ongoing',
    status: 'Ongoing',
    category: 'E&I & Manpower',
  },
  {
    id: 4,
    client: 'B&R (India) Ltd.',
    endClient: 'HMEL Refinery (DFCU Site)',
    location: 'Bathinda, Punjab',
    scope: 'Fabrication & erection works and 40 m hanging/tubular scaffolding',
    valueLabel: '₹8.40 Cr',
    valueInCrores: 8.4,
    period: 'Mar 2019 – Sep 2022',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 5,
    client: 'ArcelorMittal Nippon Steel (AM/NS)',
    endClient: 'AM/NS Steel Plant (Coke Oven)',
    location: 'Hazira, Surat, Gujarat',
    scope: 'Piping fabrication, erection & equipment works at Coke Oven site',
    valueLabel: '₹7.28 Cr',
    valueInCrores: 7.28,
    period: 'May 2026 – Ongoing',
    status: 'Ongoing',
    category: 'Piping & Mechanical',
  },
  {
    id: 6,
    client: 'Essar Construction India Ltd.',
    endClient: 'JSPL Steel Plant',
    location: 'Angul, Odisha',
    scope: 'Equipment installation & erection of Structure & Utility Piping',
    valueLabel: '₹6.50 Cr',
    valueInCrores: 6.5,
    period: 'Sep 2022 – Dec 2024',
    status: 'Completed',
    category: 'Structural & Equipment',
  },
  {
    id: 7,
    client: 'L&T Energy Hydrocarbon (MFF)',
    endClient: 'Linde H2 Blue, ONGC & Saudi Aramco',
    location: 'Hazira, Surat, Gujarat',
    scope: 'Module & boat-landing structure fabrication & erection works',
    valueLabel: '₹5.18 Cr',
    valueInCrores: 5.18,
    period: 'Jun 2024 – Ongoing',
    status: 'Ongoing',
    category: 'Structural & Equipment',
  },
  {
    id: 8,
    client: 'Lloyds Metals & Energy Ltd.',
    endClient: 'Steel Plant (Grinding Unit)',
    location: 'Gadchiroli, Maharashtra',
    scope: 'Structural erection & heavy equipment erection works',
    valueLabel: '₹4.87 Cr',
    valueInCrores: 4.87,
    period: 'Aug 2024 – Ongoing',
    status: 'Ongoing',
    category: 'Structural & Equipment',
  },
  {
    id: 9,
    client: 'Tuaman Engineering Ltd.',
    endClient: 'HPCL Pachpadra Refinery',
    location: 'Barmer, Rajasthan',
    scope: 'Offsite piping fabrication & erection works',
    valueLabel: '₹4.60 Cr',
    valueInCrores: 4.6,
    period: 'Sep 2022 – Ongoing',
    status: 'Ongoing',
    category: 'Piping & Mechanical',
  },
  {
    id: 10,
    client: 'B&R (India) Ltd.',
    endClient: 'HPCL Pachpadra Refinery',
    location: 'Barmer, Rajasthan',
    scope: 'Offsite piping works package',
    valueLabel: '₹2.50 Cr',
    valueInCrores: 2.5,
    period: 'Feb 2024 – Jan 2025',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 11,
    client: 'Tata Projects Ltd.',
    endClient: 'HPCL Rajasthan Refinery (DCU)',
    location: 'Pachpadra, Balotra, Rajasthan',
    scope: 'Manpower supply with tools & tackles for Mechanical works',
    valueLabel: '₹2.38 Cr',
    valueInCrores: 2.38,
    period: 'Feb 2025 – Jan 2026',
    status: 'Completed',
    category: 'E&I & Manpower',
  },
  {
    id: 12,
    client: 'KKSE Pvt. Ltd.',
    endClient: 'IOCL Refinery (DHDT Unit)',
    location: 'Panipat, Haryana',
    scope: 'Fabrication & erection works in DHDT process unit',
    valueLabel: '₹2.30 Cr',
    valueInCrores: 2.3,
    period: 'Jun 2018 – Jun 2020',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 13,
    client: 'ArcelorMittal Nippon Steel (AM/NS)',
    endClient: 'AM/NS Steel Plant (HSM-2)',
    location: 'Hazira, Surat, Gujarat',
    scope: 'Civil Construction & Industrial Housekeeping Services at Hot Strip Mill-2',
    valueLabel: '₹2.18 Cr',
    valueInCrores: 2.18,
    period: 'May 2026 – Ongoing',
    status: 'Ongoing',
    category: 'Structural & Equipment',
  },
  {
    id: 14,
    client: 'Offshore Infrastructure Pvt. Ltd.',
    endClient: 'IOCL Panipat Refinery',
    location: 'Panipat, Haryana',
    scope: 'Mechanical fabrication & erection works',
    valueLabel: '₹2.10 Cr',
    valueInCrores: 2.1,
    period: 'Jun 2017 – Jun 2020',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 15,
    client: 'B&R (India) Ltd.',
    endClient: 'HPCL Pachpadra Refinery',
    location: 'Barmer, Rajasthan',
    scope: 'Offsite piping fabrication & erection works',
    valueLabel: '₹1.80 Cr',
    valueInCrores: 1.8,
    period: 'Jun 2022 – May 2023',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 16,
    client: 'L&T Construction / AM/NS',
    endClient: 'AM/NS Steel Plant (Blast Furnace-2)',
    location: 'Hazira, Surat, Gujarat',
    scope: 'Structural fabrication, erection & equipment erection at BF-2 site',
    valueLabel: '₹1.42 Cr',
    valueInCrores: 1.42,
    period: 'Jun 2025 – Ongoing',
    status: 'Ongoing',
    category: 'Structural & Equipment',
  },
  {
    id: 17,
    client: 'Offshore Infrastructure Pvt. Ltd.',
    endClient: 'MRPL (FGTU Project)',
    location: 'Mangalore, Karnataka',
    scope: 'Fabrication and erection works for FGTU unit',
    valueLabel: '₹1.37 Cr',
    valueInCrores: 1.37,
    period: 'Sep 2020 – Sep 2021',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 18,
    client: 'Tuaman Engineering Ltd.',
    endClient: 'IOCL Panipat (2G/3G Ethanol & Naphtha Cracker)',
    location: 'Panipat, Haryana',
    scope: 'Instrumentation and electrical works at CMU, Ethanol & Cracker units',
    valueLabel: '₹1.04 Cr',
    valueInCrores: 1.04,
    period: 'Oct 2021 – May 2023',
    status: 'Completed',
    category: 'E&I & Manpower',
  },
  {
    id: 19,
    client: 'KKSE Pvt. Ltd.',
    endClient: 'Reliance Industries Ltd. (J-3 MEG Site)',
    location: 'Jamnagar, Gujarat',
    scope: 'Pipe erection unit area works at J-3 Project',
    valueLabel: '₹90 Lakhs',
    valueInCrores: 0.9,
    period: 'Mar 2016 – Apr 2017',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 20,
    client: 'Offshore Infrastructure Pvt. Ltd.',
    endClient: 'IOCL Panipat (SRU Site, P-25)',
    location: 'Panipat, Haryana',
    scope: 'Piping fabrication works at SRU unit',
    valueLabel: '₹89 Lakhs',
    valueInCrores: 0.89,
    period: 'Mar 2024 – Jun 2025',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 21,
    client: 'Offshore Infrastructure Pvt. Ltd.',
    endClient: 'Gas Pipeline Project',
    location: 'Ratnagiri, Maharashtra',
    scope: 'Fabrication, erection & gas pipeline works',
    valueLabel: '₹56 Lakhs',
    valueInCrores: 0.56,
    period: 'Mar 2020 – Jul 2021',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 22,
    client: 'Afcons Infrastructure Ltd.',
    endClient: 'Reliance Industries Ltd. (J-3 C2 Area)',
    location: 'Jamnagar, Gujarat',
    scope: 'Pipe erection work at J-3 Project C2 Area',
    valueLabel: '₹50 Lakhs',
    valueInCrores: 0.5,
    period: '2015 – Dec 2017',
    status: 'Completed',
    category: 'Piping & Mechanical',
  },
  {
    id: 23,
    client: 'Essar Construction India Ltd.',
    endClient: 'JSPL Angul',
    location: 'Angul, Odisha',
    scope: 'Skilled manpower supply services',
    valueLabel: '₹25.6 Lakhs',
    valueInCrores: 0.256,
    period: 'Sep 2022 – Jan 2023',
    status: 'Completed',
    category: 'E&I & Manpower',
  },
  {
    id: 24,
    client: 'Offshore Infrastructure Ltd.',
    endClient: 'NMDC Steel Limited Plant',
    location: 'Jagdalpur, Chhattisgarh',
    scope: 'Manpower supply for mechanical works',
    valueLabel: '₹14 Lakhs',
    valueInCrores: 0.14,
    period: 'Oct 2023 – Dec 2023',
    status: 'Completed',
    category: 'E&I & Manpower',
  },
  {
    id: 25,
    client: 'Sopan O&M Company Pvt. Ltd.',
    endClient: 'GAIL Gandhar Site',
    location: 'Gandhar, Gujarat',
    scope: 'Manpower supply services',
    valueLabel: '₹8.19 Lakhs',
    valueInCrores: 0.0819,
    period: 'Aug 2023 – Oct 2023',
    status: 'Completed',
    category: 'E&I & Manpower',
  },
];

export const MECHANICAL_MANPOWER: ManpowerRole[] = [
  { role: 'Scaffolder', count: 230 },
  { role: 'Helper', count: 200 },
  { role: 'Rigger', count: 160 },
  { role: 'Welder (6G, 4G, 3G, 2G)', count: 105 },
  { role: 'Fitter', count: 78 },
  { role: 'Grinder', count: 75 },
  { role: 'Khalasi', count: 55 },
  { role: 'Supervisors', count: 45 },
  { role: 'Gas Cutter', count: 35 },
  { role: 'Fabricator', count: 30 },
  { role: 'Engineers', count: 16 },
  { role: 'QC Inspectors', count: 15 },
  { role: 'Safety Officers', count: 15 },
  { role: 'Foreman', count: 15 },
  { role: 'Electrician', count: 12 },
  { role: 'Storekeeper', count: 12 },
  { role: 'Admin / HR', count: 10 },
  { role: 'Site Incharge', count: 8 },
  { role: 'Accountant', count: 8 },
  { role: 'House Keeper', count: 8 },
  { role: 'Millwright Fitter', count: 5 },
  { role: 'Planning Engineers', count: 4 },
];

export const EI_MANPOWER: ManpowerRole[] = [
  { role: 'Cable Puller', count: 60 },
  { role: 'Instrument Technician', count: 25 },
  { role: 'Electrician', count: 20 },
  { role: 'Tray Fitter', count: 15 },
  { role: 'Welder', count: 15 },
  { role: 'Supervisors', count: 12 },
  { role: 'Engineers', count: 10 },
  { role: 'Site Incharge', count: 2 },
  { role: 'Planning Engineers', count: 2 },
];

export const REGISTRATIONS: RegistrationRecord[] = [
  { department: 'PAN Card', registrationNumber: 'BNWPS3790R' },
  { department: 'GST Registration No.', registrationNumber: '24BNWPS3790R2ZM' },
  { department: 'EPF (PF) Establishment Code', registrationNumber: 'GJRAJ2208546000' },
  { department: 'ESIC Code', registrationNumber: '39440370120011009' },
  { department: 'MSME (Udyam) Registration', registrationNumber: 'GJ-10-0001056' },
  { department: 'Service Tax Registration', registrationNumber: 'BNWPS3790RSDOO1' },
];

export const STRATEGIC_GOALS = [
  {
    title: 'Health',
    description: 'Strengthen focus on mitigating work-related health risks across every project site.',
  },
  {
    title: 'Safety',
    description: 'Advance workplace hazard control and zero-incident safety execution.',
  },
  {
    title: 'Chemicals Control',
    description: 'Address risks to human health and safety from industrial chemicals on site.',
  },
  {
    title: 'Accreditation',
    description: 'Deliver disciplined quality assurance and internationally aligned documentation.',
  },
  {
    title: 'Innovation in Work',
    description: 'Continuously refine fabrication, rigging, and scheduling methods for efficiency.',
  },
  {
    title: 'Sustainability',
    description: 'Embed environmentally responsible practices and waste reduction into operations.',
  },
];
