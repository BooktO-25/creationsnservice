// Design guides — each gets its own article page at /guides/:slug (original content)
export const GUIDES = [
  {
    slug: 'kitchen-layouts', tag: 'Kitchen', img: 7516077, read: '4 min',
    title: 'L, U, parallel or island: which kitchen layout suits you?',
    summary: 'A practical guide to the four most common modular kitchen layouts and the homes they fit best.',
    sections: [
      ['Start with the work triangle', 'The hob, sink and fridge are the three points you move between most. A good layout keeps them close together with nothing blocking the path. Every layout below is a different way of arranging that triangle.'],
      ['L-shaped kitchen', 'Counters run along two adjoining walls. It suits most apartments, leaves one side open for a small dining table and keeps the work triangle tight. If you are unsure, an L-shape is a safe default for 2BHK homes.'],
      ['U-shaped kitchen', 'Counters wrap around three walls, giving the most storage and workspace. It works best when the kitchen is at least 8 ft wide, so two people can cook without bumping into each other.'],
      ['Parallel kitchen', 'Two facing counters suit long, narrow kitchens. Keep about 4 ft between them. A common setup puts cooking on one side and the sink and storage on the other.'],
      ['Island kitchen', 'A free-standing counter in the middle of an open kitchen doubles as breakfast seating. It needs generous floor space, and plumbing or electrical points for the island must be planned before flooring is done.'],
    ],
    takeaway: 'Choose the layout that fits your room first, then fine-tune storage. Our designer will measure and suggest the best option during your free site visit.',
  },
  {
    slug: 'wardrobe-kitchen-finishes', tag: 'Materials', img: 6585745, read: '4 min',
    title: 'Laminate, acrylic, PU or veneer? Choosing shutter finishes',
    summary: 'What each popular finish looks like, how it wears over time and where it makes the most sense.',
    sections: [
      ['Laminate', 'The most popular choice for kitchens and wardrobes. It is durable, scratch resistant and budget friendly, and comes in matt, gloss, wood and stone textures. Ideal for busy family homes.'],
      ['Acrylic', 'A high-gloss, mirror-like finish that keeps its colour for years. It shows fingerprints more easily, so it suits wall units and wardrobes more than heavily used base cabinets.'],
      ['PU paint', 'A seamless painted finish available in almost any colour, in matt or gloss. It looks premium, but chips need a professional touch-up, so it is best for low-impact areas.'],
      ['Veneer', 'A thin layer of real wood with natural grain. Warm and elegant, perfect for living rooms and master bedrooms. It needs occasional polishing to keep its shine.'],
      ['Mixing finishes', 'Many homes combine finishes: laminate for base cabinets, acrylic for wall units and veneer for the TV panel. This balances budget with a premium look where it is most visible.'],
    ],
    takeaway: 'Use durable finishes where hands and water reach most, and premium finishes where they are seen most.',
  },
  {
    slug: 'plywood-grades', tag: 'Plywood', img: 1643384, read: '3 min',
    title: 'MR, BWR or BWP: understanding plywood grades',
    summary: 'The plywood inside your furniture decides how long it lasts, especially in kitchens and bathrooms.',
    sections: [
      ['MR — moisture resistant', 'Suited to dry areas such as bedroom wardrobes, TV units and study tables. It handles normal indoor humidity but not direct water.'],
      ['BWR — boiling water resistant', 'Handles occasional moisture and is a good choice for kitchen wall cabinets and areas near windows.'],
      ['BWP — boiling water proof', 'Often called marine ply. Made for constant exposure to moisture, so it is the right choice under the kitchen sink and for bathroom vanities.'],
      ['What else matters', 'Thickness (18 mm is standard for carcasses), the brand and the edge banding all affect strength and life. Good edge banding stops moisture from entering at the edges.'],
      ['How to check at site', 'Ask for the grade and brand in writing in your quote, then check the stamp printed on the sheets when they are delivered.'],
    ],
    takeaway: 'Match the grade to the room: MR for dry areas, BWR for kitchens, BWP wherever water is present.',
  },
  {
    slug: 'false-ceiling-guide', tag: 'Ceilings', img: 31737858, read: '3 min',
    title: 'Gypsum or POP? Picking the right false ceiling',
    summary: 'False ceilings hide wiring and add layered lighting. Here is how the two common types compare.',
    sections: [
      ['Gypsum board ceilings', 'Factory-made boards are screwed onto a metal frame. Installation is quick and clean, the finish is smooth and joints are taped and finished before painting.'],
      ['POP ceilings', 'Plaster of Paris is mixed and shaped on site, so it allows curves, domes and detailed mouldings. It takes longer to install and dry, and the work is messier.'],
      ['Plan the lighting first', 'Decide on cove lights, profile lights, spotlights and fan positions before the ceiling is closed, so the wiring can be laid correctly.'],
      ['Keep enough height', 'Leave at least about 8.5 ft of clear height after the ceiling, so rooms do not feel low or cramped.'],
    ],
    takeaway: 'Gypsum for speed and clean lines, POP for curves and detailing — and always plan the lights before the ceiling goes up.',
  },
  {
    slug: 'pooja-unit-design', tag: 'Pooja', img: 37091429, read: '3 min',
    title: 'Designing a pooja unit for modern homes',
    summary: 'Even a compact apartment can have a beautiful, practical mandir. Here is how to plan one.',
    sections: [
      ['Placement', 'The north-east corner is a popular Vastu choice. Avoid placing the unit against a bathroom wall or under a staircase.'],
      ['Choose a format', 'Wall-mounted units suit small homes and need very little floor space. Floor-standing mandirs and separate pooja rooms suit larger homes.'],
      ['Traditional details', 'A backlit CNC jaali, brass bells and a marble or stone base for the diya add a temple feel while staying practical to clean.'],
      ['Storage', 'Drawers or a small cabinet below keep incense, books, matches and lamp oil organised so the altar stays uncluttered.'],
    ],
    takeaway: 'Plan placement, lighting and storage together, and use heat-safe stone near the lamp.',
  },
  {
    slug: '2bhk-interior-budget', tag: 'Budget', img: 1743227, read: '4 min',
    title: 'How to plan your 2BHK interior budget',
    summary: 'A simple way to split your budget so the essentials come first and there are no surprises.',
    sections: [
      ['Essentials first', 'The kitchen and wardrobes are used every day and usually take the largest share of the budget. Get these right before anything decorative.'],
      ['Then living spaces', 'The TV unit, shoe rack, crockery unit and false ceiling come next. These shape how the home feels to guests.'],
      ['Finishing touches', 'Painting, lighting, curtains and decor can be phased in later if the budget is tight.'],
      ['Keep a buffer', 'Set aside around 10% for electrical changes, extra plug points, painting touch-ups and anything unexpected.'],
      ['Compare quotes properly', 'Compare line by line: plywood grade, shutter finish, hardware brand and warranty. A cheaper quote often uses lower-grade materials.'],
    ],
    takeaway: 'Spend on what you use daily, phase the rest, and always insist on an itemised quote.',
  },
];

export const getGuide = (slug) => GUIDES.find((g) => g.slug === slug);
