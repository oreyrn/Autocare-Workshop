export interface PlateMask {
  left: number;
  top: number;
  width: number;
  height: number;
  rotate?: number;
}

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  isRealWorkshop: boolean;
  /** Cap display width for low-resolution images per brand.md */
  maxWidthPx?: number;
  /** Subtle dark scrim for bright/overexposed photos */
  brightOverlay?: boolean;
  plateMasks?: PlateMask[];
}

export type GalleryCategory = 'All' | 'The workshop' | 'Diagnostics & engine' | 'Parts & wear';

export interface GalleryItem extends MediaAsset {
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  shortDescription: string;
  overview: string;
  checks: string[];
  asset: MediaAsset;
}

export const BUSINESS = {
  name: 'Auto Care Workshop Auckland Park',
  shortName: 'Auto Care Workshop',
  tagline: 'Reliable Auto Care & Diagnostics in the Heart of Auckland Park',
  telDisplay: '011 482 1738',
  telHref: 'tel:0114821738',
  cellDisplay: '078 331 5434',
  cellHref: 'tel:0783315434',
  whatsappNumber: '27783315434',
  whatsappHref: 'https://wa.me/27783315434',
  email: 'info@acworkshop.co.za',
  emailHref: 'mailto:info@acworkshop.co.za',
  website: 'acworkshop.co.za',
  address: '4 Marie Rd, Richmond, Johannesburg, 2092',
  addressNote: 'Auckland Park area',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=4+Marie+Rd%2C+Richmond%2C+Johannesburg%2C+2092',
  reviewsHref:
    'https://www.google.com/search?q=Auto+Care+Workshop+Auckland+Park+4+Marie+Rd+Richmond+Johannesburg',
  hoursPrimary: 'Opens 7:30 am Monday',
  hoursNote: 'Call 011 482 1738 to confirm closing times and weekend availability.',
  rating: '4.6',
  reviewCount: 35,
  logoSrc: '/assets/aistudio/autocare-logo_83b40143.png',
} as const;

export const ASSETS = {
  heroBay: {
    id: 'hero-bay',
    src: '/assets/aistudio/two-bmws-on-stands-2_3318ac87.jpg',
    alt: 'Silver BMW convertible positioned on the blue two-post lift with a grey BMW on stands behind it inside Auto Care Workshop Auckland Park',
    width: 1079,
    height: 810,
    caption: 'Inside the Richmond service bay — two vehicles booked in for mechanical and engine work.',
    isRealWorkshop: true,
  },
  engineBay: {
    id: 'engine-bay',
    src: '/assets/aistudio/engine-bay_09bbe67d.jpg',
    alt: 'Open BMW engine bay with valve cover removed exposing the timing chain, camshafts and guides',
    width: 1079,
    height: 1440,
    caption: 'Valve cover removed to inspect the timing chain, camshafts and guides.',
    isRealWorkshop: true,
  },
  bmwSupportBeam: {
    id: 'bmw-support-beam',
    src: '/assets/aistudio/bmw-on-stands-being-worked-on-1_201882fc.jpg',
    alt: 'Grey BMW engine bay supported from above by a blue engine support bar during underside work',
    width: 4316,
    height: 3240,
    caption: 'Engine supported safely from above while subframe and underside components are serviced.',
    isRealWorkshop: true,
    plateMasks: [{ left: 1.5, top: 88, width: 37, height: 13, rotate: 18 }],
  },
  mechanicAtWork: {
    id: 'mechanic-at-work',
    src: '/assets/aistudio/bmw-on-stands-being-worked-on-2_b2997eec.jpg',
    alt: 'Technician leaning over an open engine bay fitting ignition parts with a grey BMW on stands behind',
    width: 3237,
    height: 4326,
    caption: 'Fitting replacement ignition parts with a second vehicle queued on the support bar.',
    isRealWorkshop: true,
    brightOverlay: true,
    plateMasks: [{ left: 58.6, top: 48.2, width: 5, height: 4.5 }],
  },
  bayPortrait: {
    id: 'bay-portrait',
    src: '/assets/aistudio/Screenshot_20261219_142414_Facebook_2f875405.jpg',
    alt: 'White BMW coupe and grey BMW sedan parked side by side inside the workshop bay on a wet morning',
    width: 1079,
    height: 1440,
    caption: 'Both bays in use at 4 Marie Rd — white coupe next to the two-post lift and sedan on jack stands.',
    isRealWorkshop: true,
    plateMasks: [
      { left: 7.2, top: 46, width: 12.2, height: 3.3, rotate: 1 },
      { left: 73.2, top: 48, width: 17, height: 3.2 },
    ],
  },
  bayWide: {
    id: 'bay-wide',
    src: '/assets/aistudio/Two-bmws-on-stands_edaf7c4f.jpg',
    alt: 'Two BMW vehicles with bonnets raised inside the workshop viewed from the paved entrance apron',
    width: 876,
    height: 688,
    caption: 'Morning bay view from the entrance apron with both vehicles open for inspection.',
    isRealWorkshop: true,
    plateMasks: [
      { left: 33, top: 42.6, width: 9.6, height: 3.4 },
      { left: 74.6, top: 48.4, width: 8.2, height: 3.2 },
    ],
  },
  airFilter: {
    id: 'air-filter',
    src: '/assets/aistudio/stock-air-filter-replacement_772eac4b.jpg',
    alt: 'Side-by-side comparison of a dirty clogged engine air filter on the left and a clean replacement filter on the right',
    width: 400,
    height: 533,
    caption: 'Old clogged filter (left) beside a fresh replacement (right).',
    isRealWorkshop: false,
    maxWidthPx: 400,
  },
  brakeDisc: {
    id: 'brake-disc',
    src: '/assets/aistudio/stock-brake-disc_5d752cfb.jpg',
    alt: 'Close-up of a worn front brake disc with the caliper swung upward for inspection',
    width: 736,
    height: 981,
    caption: 'Caliper lifted clear to check disc scoring, rotor thickness and pad wear.',
    isRealWorkshop: false,
  },
  suspension: {
    id: 'suspension',
    src: '/assets/aistudio/stock-suspension-repair_8f2503f6.jpg',
    alt: 'Illustrative photo of a mechanic shining an inspection lamp on a vehicle coil spring, brake hub and control arm',
    width: 736,
    height: 736,
    caption: 'Illustrative example — inspecting struts, coil springs and control arm bushes under load.',
    isRealWorkshop: false,
  },
  engineOil: {
    id: 'engine-oil',
    src: '/assets/aistudio/stock-engine-oil_67c54201.jpg',
    alt: 'Illustrative photo of fresh golden engine oil being poured into an engine filler neck',
    width: 736,
    height: 736,
    caption: 'Illustrative example — refilling with the manufacturer-specified engine oil grade.',
    isRealWorkshop: false,
  },
  batteryTest: {
    id: 'battery-test',
    src: '/assets/aistudio/stock-battery-testing-multimeter_dfd79bc2.jpg',
    alt: 'Illustrative photo of a car battery being tested with a digital multimeter reading 12.8 volts',
    width: 736,
    height: 736,
    caption: 'Illustrative example — checking resting battery voltage and charging health.',
    isRealWorkshop: false,
  },
  transmission: {
    id: 'transmission',
    src: '/assets/aistudio/stock-transmission-repair_e84e9f3c.jpg',
    alt: 'Illustrative photo of a disassembled aluminum gearbox housing and internal gear components on a workbench',
    width: 736,
    height: 736,
    caption: 'Illustrative example — gearbox housing and internal component inspection.',
    isRealWorkshop: false,
  },
} as const satisfies Record<string, MediaAsset>;

export const SERVICES: ServiceItem[] = [
  {
    id: 'diagnostics',
    number: '01',
    name: 'Vehicle Engine Diagnostics',
    shortDescription: 'Pinpoint warning lights, misfires and rough idling before replacing parts.',
    overview:
      'A dashboard warning light rarely tells the whole story on its own. We scan fault codes and inspect the engine bay directly so you only pay to fix the actual cause.',
    checks: [
      'Electronic fault-code scan and live sensor readings',
      'Ignition coil, spark plug and misfire checks',
      'Timing chain, belt and vacuum leak inspection',
      'Plain-language breakdown before any strip-down begins',
    ],
    asset: ASSETS.engineBay,
  },
  {
    id: 'brakes',
    number: '02',
    name: 'Brake Service & Repair',
    shortDescription: 'Pads, discs, calipers and brake fluid checked for safe, predictable stopping.',
    overview:
      'Squealing, vibration through the pedal, or a longer stopping distance should be checked promptly. We pull the wheels, lift the calipers and measure wear before quoting.',
    checks: [
      'Front and rear brake pad thickness inspection',
      'Brake disc scoring, lip wear and run-out checks',
      'Caliper slide pins, hoses and fluid leak inspection',
      'Brake fluid condition check and bleeding where required',
    ],
    asset: ASSETS.brakeDisc,
  },
  {
    id: 'oil-change',
    number: '03',
    name: 'Oil Change',
    shortDescription: 'Routine oil and oil filter changes to protect daily-driven engines.',
    overview:
      'Fresh oil is the simplest way to keep wear down in Johannesburg stop-start traffic. We drain old oil completely, replace the filter and check key under-bonnet levels.',
    checks: [
      'Full engine oil drain and refill to the right specification',
      'New oil filter and sump washer replacement',
      'Quick visual check for sump or rocker-cover leaks',
      'Coolant, brake and windscreen washer level check',
    ],
    asset: ASSETS.engineOil,
  },
  {
    id: 'filters',
    number: '04',
    name: 'Air & Cabin Filter Replacement',
    shortDescription: 'Keep dust out of your engine intake and fresh air flowing inside the cabin.',
    overview:
      'Blocked air filters force your engine to work harder and hurt fuel economy, while clogged cabin filters reduce airflow and trap dust. We pull the old filter so you can see its condition.',
    checks: [
      'Engine air filter housing clean and element replacement',
      'Interior cabin and pollen filter replacement',
      'Intake duct check for loose clamps or splits',
      'Side-by-side look at your old filter if requested',
    ],
    asset: ASSETS.airFilter,
  },
  {
    id: 'suspension',
    number: '05',
    name: 'Steering & Suspension Repair',
    shortDescription: 'Resolve knocks, wandering steering and uneven tyre wear from rough roads.',
    overview:
      'Potholes around Johannesburg quickly wear out shocks, bushes and ball joints. We inspect the underside on the two-post lift and pinpoint which components have play.',
    checks: [
      'Shock absorbers, struts and coil spring inspection',
      'Control arm bushes, ball joints and sway-bar links',
      'Steering rack boots, tie-rod ends and wheel bearings',
      'Visual check for uneven tyre tread wear',
    ],
    asset: ASSETS.suspension,
  },
  {
    id: 'battery',
    number: '06',
    name: 'Battery',
    shortDescription: 'Load testing, terminal checks and replacement batteries for reliable starts.',
    overview:
      'Slow cranking on a cold morning does not always mean a dead battery — sometimes it is an alternator or loose terminal. We test the charging circuit before recommending a replacement.',
    checks: [
      'Resting voltage and load test on the current battery',
      'Alternator output and charging-system check',
      'Terminal cleaning and clamp tightness check',
      'Fitment of a correctly rated replacement battery',
    ],
    asset: ASSETS.batteryTest,
  },
  {
    id: 'transmission',
    number: '07',
    name: 'Transmission',
    shortDescription: 'Diagnosis and mechanical repair for slipping, harsh shifting or gearbox leaks.',
    overview:
      'Hesitation between gears, noise under acceleration or fluid under the car warrants an early look. We inspect external linkages, seals and fluid first to separate minor fixes from major repairs.',
    checks: [
      'Transmission fluid level, colour and leak inspection',
      'Clutch, mountings and shift-linkage checks',
      'Fault diagnosis for harsh or delayed shifting',
      'Gearbox servicing and mechanical repair scoping',
    ],
    asset: ASSETS.transmission,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { ...ASSETS.heroBay, category: 'The workshop', title: 'Main service bay' },
  { ...ASSETS.mechanicAtWork, category: 'The workshop', title: 'Ignition repair in progress' },
  { ...ASSETS.engineBay, category: 'Diagnostics & engine', title: 'Timing chain & valvetrain' },
  { ...ASSETS.bayPortrait, category: 'The workshop', title: 'Two vehicles booked in' },
  { ...ASSETS.bmwSupportBeam, category: 'Diagnostics & engine', title: 'Engine support setup' },
  { ...ASSETS.brakeDisc, category: 'Parts & wear', title: 'Brake disc & caliper check' },
  { ...ASSETS.airFilter, category: 'Parts & wear', title: 'Old vs replacement air filter' },
  { ...ASSETS.bayWide, category: 'The workshop', title: 'Workshop entrance view' },
  { ...ASSETS.suspension, category: 'Parts & wear', title: 'Suspension inspection' },
  { ...ASSETS.batteryTest, category: 'Diagnostics & engine', title: 'Battery voltage test' },
  { ...ASSETS.engineOil, category: 'Parts & wear', title: 'Engine oil service' },
  { ...ASSETS.transmission, category: 'Parts & wear', title: 'Transmission components' },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Inspect and diagnose first',
    description:
      'We put the car on the lift or run a diagnostic scan to find the actual fault instead of swapping parts on a guess.',
  },
  {
    number: '02',
    title: 'Explain it in plain words',
    description:
      'Before we start repairs, we call you with a clear quote separating urgent safety work from items that can wait.',
  },
  {
    number: '03',
    title: 'Show you the worn parts',
    description:
      'Once approved, we complete the job carefully and keep the old parts ready so you can see exactly what was replaced.',
  },
] as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'How We Work', href: '#workshop', id: 'workshop' },
  { label: 'Our Work', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;
