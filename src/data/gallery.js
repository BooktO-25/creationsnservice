// Design Gallery categories — each gets its own page at /design-gallery/:slug
export const CATEGORIES = [
  {
    slug: 'home-interiors', name: 'Home Interiors', icon: 'home', hero: 3797991,
    tagline: 'Complete homes, designed as one story',
    intro: 'Every room planned together, so finishes, colours and storage flow naturally from the entrance to the balcony. One team handles design, carpentry, electrical, false ceiling and painting.',
    photos: [
      [3797991, 'Contemporary living room with sofa and TV unit'], [3926542, 'Blue modular kitchen'],
      [31737843, 'Modern master bedroom'], [3356416, 'Dining area under pendant lamps'],
      [3423817, 'Living room TV wall'], [6585745, 'Walk-in wardrobe'],
    ],
    types: [
      ['Full home interiors', 'Kitchen, wardrobes, living, bedrooms, ceilings and painting delivered as one project.'],
      ['Room makeovers', 'Refresh a single room — kitchen, master bedroom or living room — without disturbing the rest.'],
      ['New home handover', 'Move into a fully furnished home: we start the day you get your keys.'],
    ],
    tips: [
      ['Start with a mood board', 'Pick 3 colours and 2 materials, and repeat them in every room.'],
      ['Plan storage first', 'List what each family member owns before choosing furniture.'],
      ['Light in layers', 'Combine ceiling, task and accent lights in every room.'],
      ['Keep walkways clear', 'Leave about 3 ft around beds and dining tables.'],
    ],
    faqs: [
      ['How long does a full home take?', 'Most 2–3 BHK homes are completed in 45–60 days after the design is finalised, depending on scope and site readiness.'],
      ['Can I do it in phases?', 'Yes. Many families start with the kitchen and wardrobes and add living and ceiling work later.'],
    ],
    guides: ['2bhk-interior-budget', 'wardrobe-kitchen-finishes'],
  },
  {
    slug: 'modular-kitchen', name: 'Modular Kitchen', icon: 'kitchen', hero: 3926542,
    tagline: 'Kitchens built around how you cook',
    intro: 'L-shape, U-shape, parallel or island layouts with soft-close hardware, tall units and easy-clean finishes made for Indian cooking.',
    photos: [
      [3926542, 'Blue modular kitchen with white backsplash'], [7516077, 'Indian kitchen with yellow cabinets'],
      [3418998, 'Orange kitchen with patterned tiles'], [1643384, 'White wooden modular kitchen'],
      [7533923, 'Grey kitchen with built-in appliances'], [7019014, 'Modern kitchen with wood accents'],
    ],
    types: [
      ['L-shaped kitchen', 'Two adjoining walls; efficient and fits most apartments.'],
      ['U-shaped kitchen', 'Three walls of counter for maximum storage and workspace.'],
      ['Parallel kitchen', 'Two facing counters, ideal for long, narrow kitchens.'],
      ['Island kitchen', 'A free-standing counter for open-plan homes with breakfast seating.'],
    ],
    tips: [
      ['Follow the work triangle', 'Keep hob, sink and fridge close, with a clear path between them.'],
      ['Use BWP ply near water', 'Boiling-water-proof plywood under the sink lasts far longer.'],
      ['Add tall units', 'Pull-out larders store more than open wall shelves.'],
      ['Pick quartz or granite', 'Both resist heat and turmeric stains better than laminate tops.'],
    ],
    faqs: [
      ['Which material is best for kitchen cabinets?', 'We recommend BWP plywood for base units near water and BWR plywood elsewhere, with laminate, acrylic or PU shutters.'],
      ['Do you supply the chimney and hob?', 'Yes, we can include branded appliances in your quote, or fit the ones you already have.'],
    ],
    guides: ['kitchen-layouts', 'plywood-grades'],
  },
  {
    slug: 'living-room', name: 'Living Room', icon: 'living', hero: 3423817,
    tagline: 'The warm heart of your home',
    intro: 'TV walls, panelling, crockery units and seating layouts that make the living room the place your family gathers.',
    photos: [
      [3423817, 'Living room with wall-mounted TV unit'], [3797991, 'Cosy contemporary living room'],
      [6186813, 'Modern living room with TV on wall'], [6020432, 'TV over a wooden console'],
      [31737858, 'Living room with ceiling lighting'], [1743227, 'Open living and dining space'],
    ],
    types: [
      ['TV units & wall panels', 'Fluted, stone or wood panelling with concealed wiring.'],
      ['Crockery & display units', 'Glass-front units to show off your favourite pieces.'],
      ['Shoe racks & foyer units', 'Tidy, welcoming entrances with seating and mirrors.'],
    ],
    tips: [
      ['Size the TV to the sofa', 'Sit about 1.5–2.5× the screen diagonal away.'],
      ['Hide the wires', 'Plan conduits and sockets behind the TV panel before building.'],
      ['One feature wall is enough', 'Panels, stone or wallpaper on a single wall.'],
      ['Mix closed and open storage', 'Cabinets for clutter, a few shelves for display.'],
    ],
    faqs: [
      ['Can you design around my existing sofa?', 'Yes. We plan the TV unit, rug and lighting around furniture you want to keep.'],
      ['Do you do false ceilings for the living room?', 'Yes, gypsum or POP ceilings with cove and profile lighting.'],
    ],
    guides: ['false-ceiling-guide', 'wardrobe-kitchen-finishes'],
  },
  {
    slug: 'bedroom', name: 'Bedroom', icon: 'bedroom', hero: 31737843,
    tagline: 'Calm, restful and full of storage',
    intro: 'Master bedrooms and kids’ rooms with storage beds, upholstered headboards, study corners and dressers.',
    photos: [
      [31737843, 'Modern luxury bedroom with warm lighting'], [3356708, 'Bedroom with textured wall'],
      [12277279, 'Elegant modern bedroom'], [18738880, 'Bedroom with striped pillows'],
      [10077795, 'Designer bedroom interior'], [34672503, 'Spacious modern bedroom'],
    ],
    types: [
      ['Master bedroom', 'Storage bed, headboard panel, wardrobe and dresser designed together.'],
      ['Kids’ bedroom', 'Bunk or trundle beds, study tables and playful colours that grow with them.'],
      ['Guest bedroom', 'Flexible rooms with sofa-cum-beds that double as a study.'],
    ],
    tips: [
      ['Choose a hydraulic storage bed', 'It lifts easily and stores luggage and quilts.'],
      ['Upholster the headboard', 'Fabric panels add comfort and soften sound.'],
      ['Use warm 2700–3000K light', 'Warm white bulbs help the room feel restful.'],
      ['Plan bedside switches', 'Two-way switches control the main light from bed.'],
    ],
    faqs: [
      ['What size bed fits my room?', 'A queen (5×6.5 ft) suits most 10×11 ft rooms; a king (6×6.5 ft) needs about 12 ft width to leave walkways.'],
      ['Can you add a study table to a bedroom?', 'Yes, wall-mounted or wardrobe-integrated study units work well in compact rooms.'],
    ],
    guides: ['wardrobe-kitchen-finishes', 'plywood-grades'],
  },
  {
    slug: 'wardrobe', name: 'Wardrobe', icon: 'wardrobe', hero: 6585745,
    tagline: 'Storage that fits your life',
    intro: 'Sliding, hinged and walk-in wardrobes with lofts, drawers, trouser pull-outs, lockers and mirror shutters.',
    photos: [
      [6585745, 'Walk-in wardrobe with wooden shelves'], [31737843, 'Bedroom with built-in storage'],
      [12277279, 'Bedroom with wardrobe'], [3356708, 'Bedroom interior'],
      [33837741, 'Luxury bedroom with modern decor'], [18738880, 'Bedroom with storage'],
    ],
    types: [
      ['Sliding wardrobes', 'No swing space needed — ideal for compact bedrooms.'],
      ['Hinged wardrobes', 'Full access to every section and the most budget friendly.'],
      ['Walk-in wardrobes', 'A dressing room with open shelving, mirrors and lighting.'],
    ],
    tips: [
      ['Sliding for small rooms', 'Sliding shutters need no space to open in front.'],
      ['Go full height', 'A loft to the ceiling adds seasonal storage.'],
      ['Plan the inside', 'Mix long hanging, short hanging, drawers and a locker.'],
      ['Pick the finish wisely', 'Laminate is tough and affordable; acrylic and PU give a gloss look.'],
    ],
    faqs: [
      ['How deep should a wardrobe be?', 'About 2 ft (600 mm) deep lets hangers fit comfortably.'],
      ['Can you add lights inside?', 'Yes, sensor-operated LED strips switch on when you open the door.'],
    ],
    guides: ['wardrobe-kitchen-finishes', 'plywood-grades'],
  },
  {
    slug: 'pooja-unit', name: 'Pooja Unit', icon: 'pooja', hero: 37091429,
    tagline: 'A sacred space, beautifully crafted',
    intro: 'Traditional and modern mandir units with backlit jaali, brass bells, marble bases and storage for pooja essentials.',
    photos: [
      [37091429, 'Home pooja altar with brass lamps'], [28627217, 'Lit brass oil lamp'],
      [7856062, 'Kitchen with pooja unit'], [37116935, 'Ganesha pooja setup at home'],
      [14855916, 'Pooja thali with copper pot'], [30623344, 'Deity statue with flowers'],
    ],
    types: [
      ['Wall-mounted mandir', 'A compact unit for apartments, often in the living or dining area.'],
      ['Floor-standing mandir', 'A larger unit with drawers below and a carved or jaali backdrop.'],
      ['Pooja room', 'A dedicated room with doors, bells and a marble or stone platform.'],
    ],
    tips: [
      ['Face east or north-east', 'A popular Vastu preference for the deity and the person praying.'],
      ['Backlit jaali glows softly', 'A CNC jaali panel with warm LEDs gives a temple feel.'],
      ['Add a drawer', 'Store incense, matches and lamp oil out of sight.'],
      ['Use heat-safe surfaces', 'Marble or stone at the lamp area handles diya heat.'],
    ],
    faqs: [
      ['Do you follow Vastu for pooja units?', 'Yes. We plan placement and orientation according to your Vastu preferences.'],
      ['Can a pooja unit fit in a small flat?', 'Yes, wall-mounted units need as little as 2 ft of wall width.'],
    ],
    guides: ['pooja-unit-design', '2bhk-interior-budget'],
  },
  {
    slug: 'dining', name: 'Dining', icon: 'dining', hero: 3356416,
    tagline: 'Where the family comes together',
    intro: 'Dining areas and crockery units with lighting that sets the mood for everyday meals and festive dinners.',
    photos: [
      [3356416, 'Dining table under pendant lamps'], [1743227, 'Open living and dining space'],
      [6487940, 'Kitchen counter with chairs'], [7019014, 'Kitchen with dining corner'],
      [3797991, 'Living room near dining'], [31737858, 'Living space with elegant lighting'],
    ],
    types: [
      ['Dining with crockery unit', 'A matching unit for dinner sets, glassware and serveware.'],
      ['Breakfast counter', 'A compact counter and stools for quick meals in small homes.'],
      ['Open dining', 'A dining zone that flows into the living room and kitchen.'],
    ],
    tips: [
      ['Hang pendants 30–34 in above', 'Bright enough to eat, low enough to feel cosy.'],
      ['Leave 3 ft behind chairs', 'People can get up without bumping into walls.'],
      ['Add a crockery unit', 'Glass shutters show off the good dinner set.'],
      ['Choose wipe-clean fabric', 'Leatherette or treated fabric survives curry spills.'],
    ],
    faqs: [
      ['Do you make dining tables?', 'Yes, we can custom-make tables or source ready-made ones that match your interiors.'],
      ['What size table for 6 people?', 'Around 6 × 3 ft for a rectangular table.'],
    ],
    guides: ['2bhk-interior-budget', 'false-ceiling-guide'],
  },
  {
    slug: 'bathroom', name: 'Bathroom', icon: 'bath', hero: 7045358,
    tagline: 'Fresh, dry and easy to clean',
    intro: 'Vanity units, glass shower partitions, mirror cabinets and tile choices that make daily routines easier.',
    photos: [
      [7045358, 'Modern bathroom with wooden accents'], [8089093, 'Modern bathroom with pendant lights'],
      [8082194, 'Bathroom with glass shower'], [7031574, 'Minimalist bathroom with bathtub'],
      [7031565, 'Bright bathroom with white walls'], [36816992, 'Bathroom with wooden cabinets'],
    ],
    types: [
      ['Vanity & mirror units', 'Wall-hung vanities in BWP ply with mirror cabinets above.'],
      ['Shower partitions', 'Toughened glass to separate wet and dry areas.'],
      ['Bathroom renovation', 'New tiles, fittings, lighting and storage in one project.'],
    ],
    tips: [
      ['Separate wet and dry', 'A glass partition keeps the rest of the floor dry.'],
      ['Use anti-skid tiles', 'Matt floor tiles are safer for children and elders.'],
      ['Wall-hung vanity', 'Easier to clean under and looks lighter.'],
      ['Ventilate well', 'An exhaust fan stops damp, mould and odour.'],
    ],
    faqs: [
      ['Which material is safe for bathroom vanities?', 'BWP (boiling water proof) plywood or WPC boards resist moisture best.'],
      ['Do you handle plumbing?', 'Yes, plumbing and tiling are part of our bathroom renovation work.'],
    ],
    guides: ['plywood-grades', '2bhk-interior-budget'],
  },
  {
    slug: 'home-office', name: 'Home Office', icon: 'office', hero: 7014764,
    tagline: 'Focused work, right at home',
    intro: 'Study tables and home offices with good light, cable management and storage that keeps work separate from home.',
    photos: [
      [7014764, 'Home office with desk lamp'], [3747299, 'Bright study room with round table'],
      [33393712, 'Minimalist workspace with window'], [6794920, 'Workspace with blue seating'],
      [20390771, 'Meeting room interior'], [18033178, 'Office with natural light'],
    ],
    types: [
      ['Study corner', 'A compact desk with shelves in a bedroom or living room.'],
      ['Dedicated home office', 'A full room with desk, storage and a video-call backdrop.'],
      ['Kids’ study unit', 'Desk, bookshelf and pin-up board sized for children.'],
    ],
    tips: [
      ['Desk near a window', 'Side light avoids glare on your screen.'],
      ['Sockets at desk height', 'No more extension boards on the floor.'],
      ['24 in deep desk', 'Room for a monitor and a notebook.'],
      ['Closed shelves above', 'Files and books stay dust-free and tidy.'],
    ],
    faqs: [
      ['Can you fit a home office in a 2BHK?', 'Yes, a foldable desk or a wardrobe-integrated study works well.'],
      ['Do you provide ergonomic chairs?', 'We can source chairs to match your desk and budget.'],
    ],
    guides: ['2bhk-interior-budget', 'wardrobe-kitchen-finishes'],
  },
  {
    slug: '2bhk', name: '2BHK Designs', short: '2BHK', icon: 'bhk2', hero: 1743227,
    tagline: 'Smart interiors for 2BHK homes',
    intro: 'Budget-friendly 2BHK interiors with maximum storage, multipurpose furniture and a light, open feel.',
    photos: [
      [1743227, 'Open-plan living and kitchen'], [6487940, 'Bright kitchen with counter seating'],
      [6186813, 'Modern living room'], [3356708, 'Bedroom interior'],
      [7533923, 'Compact grey kitchen'], [3423817, 'Living room TV wall'],
    ],
    types: [
      ['Essential package', 'Kitchen, wardrobes and TV unit — the everyday must-haves.'],
      ['Complete package', 'Adds false ceiling, lighting, pooja unit, shoe rack and painting.'],
      ['Rental-ready', 'Durable, neutral interiors that attract good tenants.'],
    ],
    tips: [
      ['Use light colours', 'Pale walls and laminates make rooms feel bigger.'],
      ['Make the second bedroom flexible', 'A sofa-cum-bed doubles as a study.'],
      ['Mirrors on shutters', 'Bounce light and save wall space.'],
      ['Prioritise daily-use items', 'Spend most on the kitchen and wardrobes.'],
    ],
    faqs: [
      ['How long does a 2BHK take?', 'Typically 30–45 days after design sign-off.'],
      ['Can I see a 3D design before paying the full amount?', 'Yes, 3D designs are finalised before production starts.'],
    ],
    guides: ['2bhk-interior-budget', 'kitchen-layouts'],
  },
  {
    slug: '3bhk', name: '3BHK Designs', short: '3BHK', icon: 'bhk3', hero: 31737858,
    tagline: 'Spacious homes with a style for every room',
    intro: 'Luxe living rooms, master suites and kids’ study corners — 3BHK interiors with a distinct personality in every room.',
    photos: [
      [31737858, 'Luxury living room with elegant lighting'], [33837741, 'Luxury bedroom with modern decor'],
      [34672503, 'Spacious modern bedroom'], [3926542, 'Modular kitchen'],
      [3356416, 'Dining area'], [6585745, 'Walk-in wardrobe'],
    ],
    types: [
      ['Premium package', 'Full interiors with false ceilings, panelling and statement lighting.'],
      ['Family package', 'Practical storage for every member, with a dedicated kids’ room.'],
      ['Luxe package', 'Veneer, PU and stone finishes with walk-in wardrobes.'],
    ],
    tips: [
      ['Zone public and private', 'Keep living and dining open, bedrooms quiet.'],
      ['A personality per bedroom', 'One theme, different accent colours.'],
      ['False ceilings where they count', 'Living and master bedroom get the most impact.'],
      ['Plan a utility area', 'Keep the washing machine out of the kitchen.'],
    ],
    faqs: [
      ['How long does a 3BHK take?', 'Usually 45–60 days after design sign-off.'],
      ['Can each room have a different style?', 'Yes, we tie them together with a common palette so the home still feels connected.'],
    ],
    guides: ['false-ceiling-guide', 'wardrobe-kitchen-finishes'],
  },
];

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);
