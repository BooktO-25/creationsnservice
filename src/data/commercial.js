// Commercial space types — each gets its own page at /offerings/commercial/:slug
export const COMMERCIAL = [
  {
    slug: 'offices', name: 'Offices & Workspaces', icon: 'office', hero: 18033178,
    tagline: 'Workspaces built for focus and collaboration',
    intro: 'Corporate offices, startups and co-working spaces designed around how your team works — with the right mix of workstations, cabins, meeting rooms and breakout areas.',
    photos: [[18033178, 'Open office with workstations and natural light'], [20390771, 'Modern meeting room'], [33393712, 'Minimalist workspace with window'], [34823912, 'Office with glass partitions'], [6794920, 'Workspace with blue seating'], [36631699, 'Open-plan office with cubicles']],
    services: ['Workstations, cabins and conference rooms', 'Reception and breakout areas that reflect your brand', 'Glass partitions and acoustic panels', 'Cable management, data and electrical points', 'Ergonomic furniture and task lighting', 'Pantry and storage'],
    benefits: [['Better productivity', 'Layouts that reduce noise and distraction.'], ['Brand impression', 'Reception and meeting rooms that impress clients.'], ['Room to grow', 'Modular furniture that adapts as your team grows.']],
    faqs: [['Can you work while we operate?', 'Yes, we can work in phases or after office hours to minimise disruption.'], ['Do you handle networking and AC?', 'We coordinate electrical, data cabling and AC points as part of the fit-out.']],
  },
  {
    slug: 'retail', name: 'Retail Stores & Showrooms', icon: 'shop', hero: 37080678,
    tagline: 'Stores that draw customers in',
    intro: 'Shops and showrooms designed to pull customers through the door, guide them to your best products and make billing quick.',
    photos: [[37080678, 'Modern retail store with displays'], [37080681, 'Clothing rack in a contemporary store'], [31318437, 'Retail interior with elegant fixtures'], [3735216, 'Store with wooden shelving']],
    services: ['Facade, signage and window displays', 'Wall shelving, racks and display counters', 'Billing counters and storage', 'Trial rooms with mirrors and lighting', 'Product spotlighting', 'Customer flow planning'],
    benefits: [['More footfall', 'An inviting front that stands out on the street.'], ['Higher sales', 'Displays that highlight your best products.'], ['Smooth operations', 'Storage and billing planned for busy days.']],
    faqs: [['How long does a shop fit-out take?', 'Small stores usually take a few weeks; we confirm a timeline with your quote.'], ['Can you design to my brand guidelines?', 'Yes, we follow your brand colours, logo and franchise standards.']],
  },
  {
    slug: 'restaurants', name: 'Restaurants & Cafés', icon: 'cafe', hero: 2813132,
    tagline: 'Dining spaces people come back to',
    intro: 'Restaurants, cafés and cloud-kitchen fronts with the right ambience, seating capacity and a kitchen workflow that keeps service fast.',
    photos: [[2813132, 'Modern cafe with designer seating'], [14680058, 'Stylish restaurant with empty tables'], [12821604, 'Bistro with bar counter'], [5700, 'Cafe with industrial decor'], [35816093, 'Restaurant with large windows'], [19343312, 'Cafe table in warm light']],
    services: ['Seating layouts that balance comfort and covers', 'Bar, counter and live-kitchen design', 'Mood lighting and feature walls', 'Durable, easy-clean surfaces', 'Kitchen layout coordination', 'Outdoor and terrace seating'],
    benefits: [['Memorable ambience', 'Interiors guests photograph and share.'], ['Faster service', 'Clear paths between kitchen, counter and tables.'], ['Built to last', 'Finishes that survive daily cleaning.']],
    faqs: [['Do you design the kitchen too?', 'We plan the kitchen layout and coordinate with your equipment supplier.'], ['Can you match a theme?', 'Yes — from rustic to modern, we design around your concept and menu.']],
  },
  {
    slug: 'clinics', name: 'Clinics & Healthcare', icon: 'clinic', hero: 33812025,
    tagline: 'Calm, hygienic spaces patients trust',
    intro: 'Clinics, dental practices and diagnostic centres designed to reassure patients and help staff work efficiently.',
    photos: [[33812025, 'Warm medical reception with wood panels'], [7108324, 'Modern clinic with teal design']],
    services: ['Reception and waiting areas', 'Consultation and treatment rooms', 'Easy-clean, hygienic surfaces', 'Storage for medicines and records', 'Clear wayfinding and accessibility', 'Lighting suited to examinations'],
    benefits: [['Patient comfort', 'Warm, calm waiting areas reduce anxiety.'], ['Hygiene first', 'Seamless surfaces that are easy to sanitise.'], ['Efficient flow', 'Logical movement from reception to consultation.']],
    faqs: [['Do you understand clinic requirements?', 'We plan around hygiene, storage and patient flow, and coordinate with your equipment needs.'], ['Can you work in a running clinic?', 'Yes, with phased work outside consulting hours.']],
  },
  {
    slug: 'salons', name: 'Salons & Spas', icon: 'salon', hero: 13068359,
    tagline: 'Premium from the first step in',
    intro: 'Salons, spas and beauty studios with styling stations, treatment rooms and retail displays that feel premium and work hard.',
    photos: [[13068359, 'Modern salon interior in black and white']],
    services: ['Styling stations with mirrors and lighting', 'Wash, pedicure and treatment zones', 'Reception and waiting lounge', 'Retail display for products', 'Plumbing and electrical for equipment', 'Storage for supplies'],
    benefits: [['Premium feel', 'Interiors that justify premium pricing.'], ['Comfortable clients', 'Relaxing zones for longer treatments.'], ['Practical layout', 'Equipment, water and power exactly where needed.']],
    faqs: [['Do you handle salon plumbing?', 'Yes, wash stations and pedicure areas are planned with plumbing.'], ['Can you add retail shelving?', 'Yes, lit product displays near the reception help sell more.']],
  },
];

export const getCommercial = (slug) => COMMERCIAL.find((c) => c.slug === slug);
