// Project experience shown on /projects and the home page. `services` is
// VKC's scope on each project; the project name and contract number describe
// the overall project. `agency` is the project owner.

export interface FeaturedProject {
  id: string;
  agency: string;
  name: string;
  image: string;
  imageAlt: string;
  // Shown on the image when it is not a photo of the project itself
  imageLabel?: string;
  services: string[];
  // Short title and one-sentence VKC role for the home page; omit to keep off it
  homeCard?: { title: string; role: string };
}

/** In-page anchor for a project on /projects. */
export const projectAnchor = (id: string) => `project-${id.toLowerCase()}`;

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'AW-73',
    agency: 'TBTA',
    name: 'Design-Build Replacement of Facility Monitoring and Safety Systems at the Hugh L. Carey Tunnel (HLCT) and Queens Midtown Tunnel (QMT)',
    image: '/projects/aw-73-cabinet.jpg',
    imageAlt: 'Communication cabinet with Cisco industrial network switches, Comnet power supplies, fiber media converters, labeled terminal blocks, and wire-duct covers',
    homeCard: {
      title: 'Hugh L. Carey & Queens Midtown Tunnels',
      role: 'Network and CCTV integration across 10 buildings, tolling areas, and tunnel interiors, with enclosure fabrication and FAT/SAT documentation.',
    },
    services: [
      'Network and CCTV integration throughout 10 buildings, tolling areas, tunnel plazas, and inside QMT and HLCT',
      'Facility monitoring system design and integration',
      'Network infrastructure for monitoring systems',
      'Network and access control enclosure fabrication',
      'Communication risers (logical), wiring and layout diagrams',
      'Field and camera field-of-view surveys for installation plans and drawings',
      'FAT/SAT procedures and reports',
      'Operations and maintenance manuals for network systems',
    ],
  },
  {
    id: 'P-36719',
    agency: 'NYCT',
    name: '82nd Road Substation Renewal, 13th Street Substation Renewal, and High-Tension Switchgear Replacement',
    image: '/projects/p-36719.jpg',
    imageAlt: 'Communication cabinet with network switches, power supplies, and terminal blocks',
    homeCard: {
      title: '82nd Road & 13th Street Substations',
      role: 'Custom data cabinets for each location, integration with the existing network, and fiber and copper testing.',
    },
    services: [
      'Custom data cabinet fabrication per location',
      'Communication risers (logical), wiring diagrams and cable certifications',
      'Technical expertise for field testing and communication drawing sign-off',
      'Field surveys for installation plans and drawings',
      'Integration of new devices into existing network systems',
      'Fiber/copper testing procedures and reports',
      'FAT/SAT procedures and reports',
      'OEM manual for network systems',
    ],
  },
  {
    id: 'E-30647',
    agency: 'NYCT',
    name: 'Design-Build Replacement of 21 Escalators at 6 Stations Systemwide',
    image: '/projects/e-30647.jpg',
    imageAlt: 'Subway station escalator and stairway',
    services: [
      'Network, VoIP, and UPS power plant integration throughout 6 stations',
      'Network infrastructure for monitoring systems',
      'Communication risers (logical), wiring and layout diagrams',
      'Field surveys for installation plans and drawings',
      'Fiber optic splicing and certification',
      'CAT6 certification',
      'FAT/SAT/SIT procedures and reports',
      'Operations and maintenance manuals for network systems',
    ],
  },
  {
    id: 'P-36727',
    agency: 'NYCT',
    name: 'Rehabilitation of Concourse Yard Substation',
    image: '/projects/p-36727.jpg',
    imageAlt: 'Subway cars parked in a rail yard',
    services: [
      'Pre-cutover and post-cutover network testing',
      'Communication risers (logical), wiring diagrams and cable certifications',
      'Technical expertise for field testing and communication drawing sign-off',
      'Field surveys for installation plans and drawings',
      'Integration of new devices into existing network systems',
      'Fiber/copper testing procedures and reports',
      'FAT/SAT procedures and reports',
      'OEM manual for network systems',
    ],
  },
  {
    id: 'NJT',
    agency: 'NJ Transit',
    name: 'Raritan River Bridge Replacement',
    image: '/projects/njt-raritan-bridge-lift-towers.jpg',
    imageAlt: 'Rendering of a vertical-lift rail bridge with two towers and steel truss spans over open water',
    homeCard: {
      title: 'Raritan River Bridge Replacement',
      role: 'Communication system design, network installation, and testing, coordinated with the general contractor.',
    },
    services: [
      'Communication system design and integration',
      'Network infrastructure installation',
      'Communication risers (logical), wiring diagrams and cable certifications',
      'Field surveys and coordination with general contractor',
      'Fiber/copper testing procedures and reports',
      'FAT/SAT procedures and reports',
    ],
  },
];

export const otherCurrentProjects = [
  { agency: 'DOC', id: 'BBJ', name: 'BBJ Queens Phase 1' },
  { agency: 'NYCT', id: 'E-30641', name: 'Replacement of 17 Escalators at 6 Stations Systemwide' },
  { agency: 'TBTA', id: 'HC-48', name: 'Rehabilitation of HLCT Manhattan Plaza' },
  { agency: 'Port Authority', id: 'JFK', name: 'JFK GTC Garage PS' },
  { agency: 'LIRR', id: 'MS-21001', name: 'Grand Central Madison' },
  { agency: 'NYCT', id: 'P-36708', name: 'Construction of New Canal Street Substation on the 8th Avenue Line' },
  { agency: 'NYC DEP', id: 'PS-236A', name: 'Throgs Neck Pumping Station' },
  { agency: 'NYC DEP', id: 'PS-276', name: 'Hannah St CCTV' },
  { agency: 'NYC DEP', id: 'PS-317', name: 'Victory Blvd Pump Station Rehab' },
  { agency: 'NYCT', id: 'S-48010', name: 'QBL East CBTC' },
];

// Completed work. Major projects are always shown on /projects; the rest sit in
// a collapsed list behind a "Show more" button. Add new entries at the top of
// their group.
export const previousProjects = [
  // Major
  { agency: 'LIRR', name: 'CS-179 - East Side Access', major: true },
  { agency: 'LIRR', name: 'LIRR 6240 3rd Track - 5 Stations', major: true },
  { agency: 'Metro-North', name: 'MNR 58050 - CSI Package - 19 Stations', major: true },
  { agency: 'NYCT', name: 'A-37150D - Livonia', major: true },
  { agency: 'NYCT', name: 'S-33932 - Life Cycle Replacement Code System Phase I', major: true },
  { agency: 'NYCT', name: 'P-36317 - Construction of New West 28th Street Substation', major: true },
  { agency: 'NYCT', name: 'P-80682 - Tottenville Substation', major: true },
  // Others (collapsed)
  { agency: 'NYCT', name: 'C-43058 - Communication Room Upgrade' },
  { agency: 'NYCT', name: 'C-52169 - PIDS Bushwick Ave & Atlantic Ave' },
  { agency: 'NYCT', name: 'C-52180 - PIDS St. Lawrence' },
  { agency: 'NYCT', name: 'C-52181 - PIDS Longwood, E143 Street, Cypress Avenue' },
  { agency: 'NYCT', name: 'E-30645 - Design-Build Services For Replacement of 6 Escalators at 2 Stations' },
  { agency: 'NYCT', name: 'R-50769 - Installation of 2 Elevators at 57th Street' },
  { agency: 'NYCT', name: 'E-34025R - Elevators GCT' },
  { agency: 'NYCT', name: 'E-30512 - Replace Escalators' },
  { agency: 'NYCT', name: 'C-43751 - Power and HVAC Upgrade at PCC RCC' },
  { agency: 'LIRR', name: 'LIRR - 3rd Track Temporary WiFi' },
  { agency: 'NYCT', name: 'P-36444 - Rutgers Tube Rehabilitation' },
  { agency: 'TBTA', name: 'QM-81 - Rehabilitation of Tunnel Controls and Communications at QMT and HCT' },
  { agency: 'TBTA', name: 'QM-36 - Relocation of QMT Refueling Station and QSB Switchgear' },
];
