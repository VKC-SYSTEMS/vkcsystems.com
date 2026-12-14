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
      role: 'Network, CCTV and access control integration across 10 buildings, tolling areas and tunnel interiors.',
    },
    services: [
      'Network, CCTV and access control integration across 10 buildings',
      'Coverage of tolling areas, tunnel plazas and both tunnel tubes',
      'Genetec video management and AgentVI video analytics integration',
      'Lenel access control and IP intercom integration',
      'Network and access control enclosure fabrication',
      'Layer 1 and Layer 2 block diagrams, switch port assignments and wiring details',
      'Camera field-of-view surveys, fiber and CAT6 test procedures, and SAT reports',
      'O&M manuals and as-built drawings',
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
      role: 'Network data cabinets, Cisco switch integration and emergency alarm monitoring for two substations.',
    },
    services: [
      'Network data cabinets for 82nd Road and Caton Avenue substations',
      'Cisco switch integration with existing communication room networks',
      'Emergency alarm monitoring system cabinet and recorder integration',
      'Substation telephone terminal boxes, wall phones and IP ringdown',
      'Fiber key plans and Layer 1 and Layer 2 block diagrams',
      'Cabinet, fiber panel and switch wiring diagrams and layouts',
      'Fiber optic, CAT6 and multipair copper test procedures and reports',
      'Network and alarm system FAT/SAT procedures, O&M manuals and as-builts',
    ],
  },
  {
    id: '6401',
    agency: 'LIRR',
    name: 'Design-Build Services for LIRR West Side Yard Flood Mitigation Measures',
    image: '/projects/lirr-6401-west-side-yard.jpg',
    imageAlt: 'Flood mitigation construction at LIRR West Side Yard, with excavators, steel framing, and the High Line beyond',
    services: [
      'Network, access control and CCTV integration for yard flood-gate security',
      'Cisco industrial Ethernet network for pump room monitoring',
      'Lenel access control and card readers at seven perimeter gates',
      'Genetec video management with IP cameras and head-end server',
      'NEMA 4X stainless field equipment enclosures',
      'Logical communication risers and site surveys',
      'CAT6 and fiber termination, certification, test procedures and reports',
      'As-built drawings and OEM manuals',
    ],
  },
  {
    id: 'P-36727',
    agency: 'NYCT',
    name: 'Rehabilitation of Concourse Yard Substation',
    image: '/projects/p-36727.jpg',
    imageAlt: 'Subway cars parked in a rail yard',
    services: [
      'Cisco industrial network integration at Concourse Yard and Bedford Park Blvd',
      'Telephone terminal boxes and wall phones across 3 substation sites',
      'Telephone riser diagrams and terminal box wiring and layout drawings',
      'Layer 1 network and Layer 2 signal flow diagrams',
      'Fiber optic key plan, fiber panel interconnection and loss calculations',
      'Switch LAN wiring diagrams and integration with the existing network',
      'CAT6, multipair copper and fiber optic test procedures',
      'Network SAT procedures, O&M manuals and as-built drawings',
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
      role: 'CCTV, VoIP intercom and network integration, with racks and cabinets for the new bridge.',
    },
    services: [
      'CCTV, VoIP intercom and network integration for bridge communications',
      'Communication racks and stainless CCTV cabinets at Perth Amboy and South Amboy',
      'IP cameras with NVR recording for bridge and approach spans',
      'GAI-Tronics VoIP intercom stations, horn speakers and air horns',
      'Fiber riser diagrams, rack elevations and one-line diagrams',
      'Switch port assignments, cable schedules and alarm monitoring wiring',
      'CCTV cabinet and equipment rack FAT/SAT procedures',
      'O&M manuals and as-built drawings',
    ],
  },
];

// Smaller active projects on /projects. `scope` is VKC's scope, shown when the
// visitor expands the card; omit it to show a plain, non-expanding card.
export interface CurrentProject {
  agency: string;
  id: string;
  name: string;
  scope?: string[];
}

export const otherCurrentProjects: CurrentProject[] = [
  {
    agency: 'DOC',
    id: 'BBJ',
    name: 'BBJ Queens Phase 1',
    scope: [
      'Participation in Design-Build Team meetings on low-voltage and telecom work',
      'Design reviews and technical support to Hellman Electric, Electrical Contractor',
      'Division 27 telecommunications specifications review',
      'Comparative drawing reviews across the 90% DD, 100% DD and 25% CD milestones',
      'Structured cabling, fiber backbone and network topology input',
      'Equipment and manufacturer suggestions for network, wireless and AV systems',
      'Telecom vendor leads and vendor validation',
      'Budgetary ROM estimates and RFI development',
    ],
  },
  {
    agency: 'NYCT',
    id: 'E-30647',
    name: 'Design-Build Replacement of 21 Escalators at 6 Stations Systemwide',
    scope: [
      'Network and EMR IP phone integration across 5 stations',
      'Network infrastructure for escalator monitoring',
      'PSLAN application node and access node integration with the existing network',
      'Benning DC power plant and UPS integration at Park Place',
      'PSLAN key plans, Layer 1 block diagrams and Layer 2 signal flow diagrams',
      'Node wiring details and switch VLAN and port assignments',
      'Fiber optic and CAT6 certification, test procedures and reports',
      'PSLAN, IP phone and power plant FAT/SAT procedures and reports',
      'O&M manuals, as-built drawings and spare parts',
    ],
  },
  {
    agency: 'TBTA',
    id: 'HC-48',
    name: 'Rehabilitation of HLCT Manhattan Plaza',
    scope: [
      'Over-height vehicle detection system furnishing and integration',
      'Communications cabinets, fiber enclosures and patch panels',
      'Fiber optic one-line, network block, and Layer 1 and Layer 2 diagrams',
      'Over-height detection wiring diagrams, panel details and rack elevations',
      'Single-mode fiber splicing, test procedures and OTDR reports',
      'Site acceptance and integration test procedures',
      'O&M manuals and as-built drawings',
    ],
  },
  {
    agency: 'Port Authority',
    id: 'JFK',
    name: 'JFK GTC Garage PS',
    scope: [
      'Shop integration of communication and UPS cabinets for the GTC Garage and West Parking Lot',
      'Rack, stack and internal wiring of communication equipment cabinets',
      'UPS cabinet integration, including battery module installation',
      'Equipment receiving, inventory and asset lists with serial numbers',
      'First article inspections and pre-shipment functional checkouts',
    ],
  },
  {
    agency: 'NYCT',
    id: 'P-36708',
    name: 'Construction of New Canal Street Substation on the 8th Avenue Line',
    scope: [
      'Fiber optic network and data cabinet integration for the Canal St and Greenwich substations and four communication rooms',
      'Industrial data cabinets, Cisco industrial switches and fiber distribution panels',
      'Fiber optic Layer 1 block diagrams and Layer 2 signal flow diagrams',
      'Switch LAN wiring, fiber panel interconnection, and cabinet power and alarm details',
      'Fiber optic, CAT6 and copper cable test procedures and reports',
      'Data cabinet FAT and network switch SAT and integration testing',
    ],
  },
  {
    agency: 'NYC DEP',
    id: 'PS-236A',
    name: 'Throgs Neck Pumping Station',
    scope: [
      'CCTV system design for a hazardous-location pump station',
      'Explosion-proof camera and IR illuminator integration',
      'Custom CCTV cabinet with NVR, Cisco switch and UPS',
      'Logical riser diagrams and CCTV cabinet layout drawings',
      'Device configuration and IP schedules coordinated with DEP',
      'CCTV site acceptance test procedures',
    ],
  },
  {
    agency: 'NYC DEP',
    id: 'PS-276',
    name: 'Hannah St CCTV',
    scope: [
      'CCTV system with 9 explosion-proof cameras and IR illuminators for pump monitoring',
      'CCTV head-end cabinet with NVR, Cisco switching and UPS',
      'CCTV cabinet layout, wiring and power diagrams',
      'UPS load and runtime calculations',
      'Cable certification, O&M manuals and as-built drawings',
    ],
  },
  {
    agency: 'NYC DEP',
    id: 'PS-317',
    name: 'Victory Blvd Pump Station Rehab',
    scope: [
      'IP CCTV system with explosion-proof and IR PTZ cameras',
      'CCTV cabinet with Cisco PoE switch, NVR, UPS and environmental monitoring',
      'Cabinet layout, wiring and power wiring diagrams',
      'UPS runtime and NVR storage calculations',
      'CAT6 test procedures, O&M manuals and as-built drawings',
    ],
  },
  {
    agency: 'NYCT',
    id: 'S-48010',
    name: 'QBL East CBTC',
    scope: [
      'Multimode fiber distribution panels for CBTC radio links at 4 train control rooms',
      'Fiber panel wiring diagrams and as-built wiring diagrams',
      'Radio fiber optic cable tagging and panel labeling',
      'Fiber optic link attenuation calculations',
      'Multimode fiber test and splice procedures',
      'Fiber reel testing and OTDR and link-loss certification',
    ],
  },
];

// Completed work. Major projects are always shown on /projects; the rest sit in
// a collapsed list behind a "Show more" button. Add new entries at the top of
// their group.
export interface PreviousProject {
  agency: string;
  name: string;
  /** Always shown; the rest sit behind the "Show more" button. */
  major?: boolean;
  /** VKC's scope, shown when the visitor expands the card. */
  scope?: string[];
}

export const previousProjects: PreviousProject[] = [
  // Major
  {
    agency: 'LIRR',
    name: 'CS-179 - East Side Access',
    major: true,
    scope: [
      'PA/VMS system integration and testing at Grand Central Terminal and tunnels',
      'PA and VMS local site test procedures and requirements traceability mapping',
      'PA local site testing and execution reports by communication room',
      'Support for pre-integration and integrated system testing through final acceptance',
      'VMS sign configuration, asset tagging and testing',
      'Site surveys, as-built redlines and system wiring plan',
      'PA/VMS field equipment maintainer training course',
    ],
  },
  {
    agency: 'LIRR',
    name: 'LIRR 6240 3rd Track - 5 Stations',
    major: true,
    scope: [
      '47 access node cabinets fabricated with 82 Cisco IE-4000 switches across 5 stations',
      '15 network and IT racks with Cisco 9300 switch integration and programming',
      'Audio visual paging system (AVPS) with Daktronics full-color signs at 5 stations',
      'PA amplifiers, sound processors, speakers and ambient noise sensors',
      '41 Help Point intercoms wired, configured, tested and commissioned, including ADA units',
      'Wi-Fi systems at all 5 stations',
      'Block diagrams, rack layouts, fiber splice and port assignment drawings',
      'Network, AVPS and Help Point FAT/SAT procedures and reports',
      'O&M training and system configuration documentation',
    ],
  },
  {
    agency: 'Metro-North',
    name: 'MNR 58050 - CSI Package - 19 Stations',
    major: true,
    scope: [
      'Over 110 communications cabinets fabricated and shop-built for 19 stations',
      '5 three-bay network cabinets plus 14 PA/VIS, 14 security and 7 network racks',
      '70 satellite security cabinets',
      'First article inspection, labeling and factory acceptance testing',
      'Field commissioning, network connectivity and end-device functional testing',
      'PA system cutover and acoustic coverage testing',
      'Station site acceptance test procedures, reports and punch lists',
      '6 Wi-Fi and 2 MTA IT cabinets with lab configuration and FAT/SAT at three stations',
      'Redline shop drawings, O&M manuals and graceful-shutdown training',
    ],
  },
  {
    agency: 'NYCT',
    name: 'A-37150D - Livonia',
    major: true,
    scope: [
      'PSLAN, CCTV and OPTO integration for ADA upgrades at Livonia Ave',
      'PA/CIS, help point, IP intercom and access control systems',
      'Communications riser diagrams, wiring details and cabinet layouts',
      'Camera field-of-view surveys and power and storage calculations',
      'Benning communications power plant with remote alarm monitoring',
      'CCTV, OPTO, access control and help point FAT/SAT procedures and reports',
      'CAT6 and copper cable test procedures and reports',
      'O&M manuals, as-built drawings and system turnover',
    ],
  },
  {
    agency: 'NYCT',
    name: 'S-33932 - Life Cycle Replacement Code System Phase I',
    major: true,
    scope: [
      'Dual redundant fiber networks linking 10 signal locations on the J/Z and M lines',
      '18 Alcatel-Lucent OmniSwitch industrial switches in self-healing System A/B rings',
      'About 15 miles of armored single-mode fiber per network, 30 miles across A and B',
      'Ring closure from Jamaica to Essex St over express-spliced fiber with 40 km optics',
      'Integration with existing NYCT Cisco core switches at East New York and Essex St',
      'Ruggedized fiber distribution panels at all 10 locations',
      'Network management software, SNMP alarming and secured switch configurations',
      'Factory acceptance test with ring failover testing, plus 9 site acceptance tests',
      'OTDR certification of every fiber link at 1310 and 1550 nm, A and B paths',
      '124 network submittals, a 368-page O&M manual and 24/7 four-hour-response warranty',
    ],
  },
  {
    agency: 'NYCT',
    name: 'P-36317 - Construction of New West 28th Street Substation',
    major: true,
    scope: [
      'Network data cabinet with Cisco IE4000 switches, UPS and NetGuardian alarms',
      '144- and 48-port fiber distribution panels for substation, pump room and comm rooms',
      'Substation telephone terminal box and wall telephone equipment',
      'Fiber optic block diagrams and Layer 1 and Layer 2 signal flow diagrams',
      'Data cabinet power, alarm, LAN and fiber panel wiring and termination drawings',
      'Fiber optic, CAT6 and multi-pair copper test procedures and reports',
      'Data cabinet FAT/SAT procedures and reports',
      'Spare parts, field support and service equipment, and network O&M manual',
    ],
  },
  {
    agency: 'NYCT',
    name: 'P-80682 - Tottenville Substation',
    major: true,
    scope: [
      'Layer 3 network switch integration across 5 Staten Island Railway CIL sites',
      'Changeover from legacy Nortel switches with OSPF ring and failover testing',
      'Tottenville Substation data cabinet with industrial switch, UPS and alarm monitoring',
      'Layer 1 and Layer 2 block diagrams, Layer 3 signal flow and IP/VLAN plans',
      'Fiber panel and switch wiring details, rack layouts and phasing plan',
      'Telephone terminal boxes and IP and analog wall phones',
      'Fiber optic test procedures and communication cable certification',
      'Network and data cabinet FAT/SAT procedures and reports',
    ],
  },
  {
    agency: 'NYCT',
    name: 'P-36444 - Rutgers Tube Rehabilitation',
    major: true,
    scope: [
      'Fan plant and pump room network data cabinets with Cisco IE4000 switches, NetGuardian alarms and UPS',
      'Cisco IE5000 and IE4010 network equipment for East Broadway and York Street comm rooms',
      '144-port and 72-port fiber distribution panels across 14 locations',
      '1728-strand ribbon fiber splicing and certification for the dark fiber backbone',
      'Cellular fiber splicing, certification and splice enclosures',
      'OTDR acceptance testing, fiber test procedures and test reports',
      'Stainless steel NEMA 4X tunnel enclosures, fabricated and tested',
      'Data cabinet FAT/SAT procedures and reports',
      'Riser and wiring diagram submittals, O&M manuals and as-built drawings',
    ],
  },
  // Others (collapsed)
  { agency: 'NYCT', name: 'E-30641 - Replacement of 17 Escalators at 6 Stations Systemwide' },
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
  { agency: 'TBTA', name: 'QM-81 - Rehabilitation of Tunnel Controls and Communications at QMT and HCT' },
  { agency: 'TBTA', name: 'QM-36 - Relocation of QMT Refueling Station and QSB Switchgear' },
];
