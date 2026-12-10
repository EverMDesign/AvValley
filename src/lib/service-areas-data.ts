// Service area content for AV Valley city pages.
// Source: docs/Service Areas/{City}.md (research profiles, December 2026).
// Rules for editing this file:
//  - Never publish a fact the research doc marks "not verified", "confirm", or "conflicting".
//  - Do not state a street address for AV Valley (hidden on the Google Business Profile).
//  - Keep copy genuinely different per city. Do not paste the same sentence into two cities.

export interface ServiceAreaFaq {
  question: string;
  answer: string;
}

export interface ServiceAreaContent {
  slug: string;
  city: string;
  stateCode: 'AZ';
  county: string;
  pageTitle: string;
  description: string;
  hero: {
    title: string;
    subtitle: string;
    imageAlt: string;
  };
  about: { heading: string; paragraphs: string[] };
  venues: { heading: string; intro: string; items: { name: string; note: string }[] };
  services: { heading: string; intro: string; cards: { title: string; description: string; href: string }[] };
  planning: { heading: string; paragraphs: string[]; points: string[] };
  season: { heading: string; paragraphs: string[] };
  faqs: ServiceAreaFaq[];
  /** slugs of neighboring cities to cross-link */
  nearby: string[];
}

export const serviceAreas: ServiceAreaContent[] = [
  // ---------------------------------------------------------------- PHOENIX
  {
    slug: 'phoenix',
    city: 'Phoenix',
    stateCode: 'AZ',
    county: 'Maricopa County',
    pageTitle: 'Stage, LED Wall & AV Rental in Phoenix, AZ | AV Valley',
    description:
      'Mobile stage, LED wall, sound, and AV package rentals for Phoenix parks, churches, festivals, and corporate events. Delivery, setup, and teardown included.',
    hero: {
      title: 'Stage & AV Rental in Phoenix, Arizona',
      subtitle: 'Outdoor stages, LED walls, and complete AV packages for downtown festivals, church campuses, resort events, and neighborhood gatherings.',
      imageAlt: 'Outdoor mobile stage with lighting set up for an evening event in Phoenix, Arizona',
    },
    about: {
      heading: 'One City, a Dozen Different Event Markets',
      paragraphs: [
        'Phoenix covers roughly 500 square miles and is organized into urban villages, and each one hosts a different kind of event. Downtown parks and plazas run street-style festivals and cultural celebrations. The historic Encanto and Willo neighborhoods, with homes dating to the 1920s, lean toward church campuses, small lawns, and block-party scale gatherings. Biltmore and Camelback East bring resort and corporate galas, while Ahwatukee Foothills and the west-side communities of Maryvale and Laveen fill their parks and church campuses with congregation and school events.',
        'That range is why we build every Phoenix quote around the specific site rather than a standard package. A lawn at a downtown park, a church parking lot, and a resort terrace each call for a different stage footprint, sound plan, and power setup.',
      ],
    },
    venues: {
      heading: 'Phoenix Event Sites Where Stages and AV Come Up',
      intro: 'These are well-known Phoenix event locations where outdoor staging, sound, and screens are commonly part of the plan. Venue rules and availability are set by each site, so confirm access before you book.',
      items: [
        { name: 'Margaret T. Hance Park', note: 'A downtown lawn above the I-10 deck that hosts music festivals and community runs.' },
        { name: 'Steele Indian School Park', note: 'Home of the city-organized Fabulous Phoenix 4th fireworks celebration and cultural festivals.' },
        { name: 'Heritage Square', note: 'Downtown site for cultural festivals such as the Mariachi and Folklorico Festival.' },
        { name: 'Civic Space Park', note: 'Downtown park described by the city as having enough lawn for large stage concerts and festivals.' },
        { name: 'Canyon on Third', note: 'More than 80,000 square feet of urban outdoor event space operated by the Phoenix Convention Center.' },
        { name: 'Herberger Theater outdoor pavilion', note: 'A smaller rentable outdoor plaza and pavilion stage next to a downtown arts anchor.' },
      ],
    },
    services: {
      heading: 'What We Rent for Phoenix Events',
      intro: 'Pick one piece or combine them. Every rental includes delivery, setup, and teardown by our crew.',
      cards: [
        { title: 'Mobile Stage Rental', description: 'A 22′ × 20′ stage that suits lawn and plaza events, from church worship nights to festival main stages.', href: '/mobile-stage-rental' },
        { title: 'LED Wall Rental', description: 'Bright video walls for daytime visibility at downtown festivals and conferences, where screens carry sponsors, lyrics, and live camera feeds.', href: '/led-wall-rental' },
        { title: 'Event AV Packages', description: 'Stage, sound, lighting, and screens coordinated under one plan for galas, corporate events, and multi-act shows.', href: '/event-av-packages' },
      ],
    },
    planning: {
      heading: 'Phoenix Permits Are Split Across Departments',
      paragraphs: [
        'Phoenix does not run events through a single window. Depending on your event, approvals can involve Parks, Streets, Planning and Development, Fire, and the City Clerk for liquor. Starting early matters, since the city suggests allowing at least three months for stage-related permitting.',
      ],
      points: [
        'Any stage or platform higher than 30 inches needs a building permit from Planning and Development.',
        'Tents over 800 sq. ft. or canopies over 1,200 sq. ft. need a Fire permit.',
        'Generators or temporary wiring tied to an existing panel need a Planning and Development permit.',
        'Parks handles special event reservations for gatherings over 50 people (602-262-6412).',
        'Requirements and fees change, so confirm current rules with the city. We will share stage dimensions and power needs to include in your application.',
      ],
    },
    season: {
      heading: 'Planning Around Phoenix Heat, Monsoon, and Daylight',
      paragraphs: [
        'October through May is the practical outdoor window. In summer, most outdoor events move to after dark, and midday events need shade, cooling, and generator headroom. During monsoon season (June 15 through September 30), haboob dust storms can arrive with little warning, and LED walls and stage roofs act as sails, so a wind plan belongs in the schedule.',
        'Phoenix does not observe daylight saving time. In early December the sun sets around 5:21 PM, so winter movie nights can start near 5:30 PM, while in late June projection has to wait until after about 8:15 PM. Downtown lawns and decomposed granite need ground protection under a stage deck, and asphalt lots call for ballast rather than stakes.',
      ],
    },
    faqs: [
      { question: 'Do I need a permit to put a stage up in Phoenix?', answer: 'Often, yes. Phoenix requires a building permit from Planning and Development for any stage or platform higher than 30 inches, and larger tents, generators, street closures, and public assemblies can add Fire, Streets, or Parks approvals. Rules change, so confirm with the city, and ask us for stage dimensions and power details to include in your application.' },
      { question: 'Do you deliver to north and west Phoenix, like Deer Valley, Maryvale, or Laveen?', answer: 'Yes. Because Phoenix is so large, drive times to the far north and west edges are longer than to downtown, so delivery distance is part of your quote. Tell us the exact event address when you request availability.' },
      { question: 'Can you run an evening or summer event in Phoenix?', answer: 'Yes. Summer events work best after dark, with a plan for heat on crews and equipment, and a wind and storm plan for monsoon season. LED walls hold up well at dusk, and we can talk through timing for your date.' },
      { question: 'Do you work with Phoenix churches and schools?', answer: 'Yes. Church campuses and school events are a large part of Phoenix demand, from worship nights on a parking lot stage to outdoor graduations. Stage-only and stage-plus-sound options are available.' },
    ],
    nearby: ['tempe', 'scottsdale', 'glendale', 'mesa'],
  },

  // ------------------------------------------------------------------- MESA
  {
    slug: 'mesa',
    city: 'Mesa',
    stateCode: 'AZ',
    county: 'Maricopa County',
    pageTitle: 'Stage, LED Wall & AV Rental in Mesa, AZ | AV Valley',
    description:
      'Outdoor stage, LED wall, and AV rentals in Mesa, AZ for downtown festivals, large church campuses, expos, and community events. Delivery and setup included.',
    hero: {
      title: 'Stage & AV Rental in Mesa, Arizona',
      subtitle: 'Mobile stages, LED walls, and AV packages for Main Street events, church campuses, expos, and East Valley community celebrations.',
      imageAlt: 'Mobile stage and sound system ready for an outdoor event in Mesa, Arizona',
    },
    about: {
      heading: 'An East Valley City With Big Event Footprints',
      paragraphs: [
        'Mesa began as a Mormon settlement in 1878, built on canals the Hohokam dug centuries earlier, and today it is the East Valley hub for large gatherings. Downtown Mesa pairs the Main Street corridor and light rail with the Mesa Arts Center, while the Convention Center fills its calendar with expos, and spring training puts Sloan Park at the center of March.',
        'Mesa is also home to some of the largest church campuses in the Valley, plus fast-growing master-planned areas in the southeast such as Eastmark, where HOA parks and amenity lawns host neighborhood movie nights. That mix means Mesa jobs range from a one-day worship stage to a multi-day downtown festival.',
      ],
    },
    venues: {
      heading: 'Mesa Event Sites Where Stages and AV Come Up',
      intro: 'These locations host the kinds of events where outdoor staging, sound, and screens are commonly needed. Check venue rules and availability directly.',
      items: [
        { name: 'Mesa Arts Center plazas', note: 'The downtown performing arts campus with outdoor plazas next to its theaters.' },
        { name: 'Mesa Amphitheatre', note: 'Hosts ticketed concerts and touring shows.' },
        { name: 'Downtown Main Street', note: 'Closed for events such as Christmas on Main and the Mesa Music Festival.' },
        { name: 'Mesa Convention Center', note: 'Hosts recurring expos, including health and wellness and women’s events.' },
        { name: 'Sloan Park', note: 'Cubs spring-training ballpark that also hosts festivals.' },
        { name: 'Church campuses and Eastmark-area HOA parks', note: 'Open lawns and parking lots used for worship nights and neighborhood movie nights.' },
      ],
    },
    services: {
      heading: 'What We Rent for Mesa Events',
      intro: 'Delivery, setup, and teardown come with every rental. Mix and match to fit your site.',
      cards: [
        { title: 'Mobile Stage Rental', description: 'A 22′ × 20′ stage for a church campus lawn, a Main Street block, or a community festival.', href: '/mobile-stage-rental' },
        { title: 'LED Wall Rental', description: 'Readable screens for expos and daytime crowds, and for worship services that need lyrics visible across a large lot.', href: '/led-wall-rental' },
        { title: 'Outdoor Movie Rentals', description: 'Screens and projection for HOA and park movie nights in Mesa’s newer neighborhoods.', href: '/outdoor-movie-rentals' },
      ],
    },
    planning: {
      heading: 'Mesa’s Special Event License Process',
      paragraphs: [
        'Mesa runs events through its Special Events Office (480-644-3500, specialevents@mesaaz.gov). The city publishes lead times that scale with event size, so the earlier you apply, the better.',
      ],
      points: [
        'Small events: apply at least 14 days ahead. Large events: at least 30 days. Large events with right-of-way restrictions: at least 90 days.',
        'A special event liquor application needs at least 60 days.',
        'Tents over 400 sq. ft. and canopies over 1,200 sq. ft. add fire review, and generators need an approved portable fire extinguisher.',
        'The city may require proof of insurance naming the City of Mesa as additional insured.',
        'Confirm current requirements with the city, and send us your paperwork questions about the stage footprint or equipment.',
      ],
    },
    season: {
      heading: 'Mesa Weather, Daylight, and Surfaces',
      paragraphs: [
        'Plan outdoor Mesa events between October and May. March is the busiest stretch, since spring training fills hotels and venues around Sloan Park. During monsoon season (June 15 through September 30), East Valley storms often build over the Superstition Mountains first, so a storm cell visible to the east is an early warning for a downtown load-out.',
        'The Superstitions sit to the east, so they do not block sunset, which runs from about 5:21 PM in early December to about 7:43 PM in late June. Downtown events use closed asphalt streets and paver plazas, while church campuses mix turf fields with parking lots, and each surface changes how we set the stage.',
      ],
    },
    faqs: [
      { question: 'How far ahead should I apply for a Mesa special event license?', answer: 'Mesa lists at least 14 days for small events, 30 days for large events, and 90 days for large events that restrict the right-of-way. Liquor needs 60 days. Processing can take longer, so apply as early as you can and confirm with the Special Events Office.' },
      { question: 'Can you set up on a church parking lot or field in Mesa?', answer: 'Yes. Mesa has many large church campuses, and we review the site ahead of time for access, ground surface, and power before confirming the rental.' },
      { question: 'Do you support downtown Mesa street events?', answer: 'Yes, for events with an approved street closure. We coordinate load-in and placement with your event plan and the city’s conditions.' },
      { question: 'Can I get a movie night screen for my Mesa neighborhood or HOA?', answer: 'Yes. Outdoor movie rentals work well on HOA lawns and park fields. See our outdoor movie page for options.' },
    ],
    nearby: ['tempe', 'gilbert', 'chandler', 'scottsdale'],
  },

  // ------------------------------------------------------------------ TEMPE
  {
    slug: 'tempe',
    city: 'Tempe',
    stateCode: 'AZ',
    county: 'Maricopa County',
    pageTitle: 'Stage, LED Wall & AV Rental in Tempe, AZ | AV Valley',
    description:
      'Stage, LED wall, and AV rentals in Tempe, AZ for Tempe Town Lake events, Mill Avenue festivals, ASU groups, and community celebrations. Setup included.',
    hero: {
      title: 'Stage & AV Rental in Tempe, Arizona',
      subtitle: 'Mobile stages, LED walls, and AV packages for lakeside festivals, Mill Avenue events, ASU organizations, and neighborhood parks.',
      imageAlt: 'Outdoor stage and screen setup for a lakeside festival in Tempe, Arizona',
    },
    about: {
      heading: 'A Dense, Built-Out City Built Around Its Events',
      paragraphs: [
        'Tempe is fully built out, so events here are about specific places rather than open acreage: Tempe Town Lake and Tempe Beach Park, the Mill Avenue downtown district, ASU’s campus, and neighborhood parks like Kiwanis Park. The calendar reflects that, with the Tempe Festival of the Arts, Four Peaks Oktoberfest, the Tempe 4th of July Celebration, the Fantasy of Lights Boat Parade, and the Pow Wow at ASU.',
        'Tempe’s population grew from 100 people in 1877 to roughly 190,000 today, and ASU, which began as a territorial normal school in 1885, keeps demand steady from student organizations, departments, and campus partners. Close to the middle of the Valley, Tempe also has some of the shortest delivery distances of any city we serve.',
      ],
    },
    venues: {
      heading: 'Tempe Event Sites Where Stages and AV Come Up',
      intro: 'These Tempe locations regularly host outdoor events. Each has its own rules, so check availability and any campus or city requirements.',
      items: [
        { name: 'Tempe Beach Park', note: 'The city’s oldest park, with 25 acres next to Tempe Town Lake; host of Four Peaks Oktoberfest and the Tempe 4th of July Celebration.' },
        { name: 'Tempe Town Lake shoreline', note: 'About six miles around, with plazas used for events like the Fantasy of Lights Boat Parade.' },
        { name: 'Mill Avenue / Downtown Tempe', note: 'Retail and dining district that closes for the Tempe Festival of the Arts and other street events.' },
        { name: 'Kiwanis Park', note: 'Neighborhood park listed as a venue for events such as the Moon Festival.' },
        { name: 'Arizona State University outdoor spaces', note: 'Lawns and plazas for student and department events, subject to campus rules.' },
      ],
    },
    services: {
      heading: 'What We Rent for Tempe Events',
      intro: 'All rentals include delivery, setup, and teardown by our crew.',
      cards: [
        { title: 'Mobile Stage Rental', description: 'A 22′ × 20′ stage for lake-adjacent lawns, downtown blocks, and campus events.', href: '/mobile-stage-rental' },
        { title: 'LED Wall Rental', description: 'Screens that read in daylight for festivals and campus events, with content ranging from live camera to sponsor loops.', href: '/led-wall-rental' },
        { title: 'Silent Disco Rentals', description: 'Headphone-based dance events that fit venues and neighborhoods with sound restrictions, popular with student groups.', href: '/silent-disco-rentals' },
      ],
    },
    planning: {
      heading: 'Working With Tempe’s Special Events Office',
      paragraphs: [
        'Tempe’s Special Events Office (480-350-5180) handles event applications through an online portal. The city asks for applications at least 60 days before the event, and large events that go through the Special Events Task Force may need more time.',
      ],
      points: [
        'Late applications within 60 days carry a late fee, and a permit fee and space rental apply for city locations. Confirm the current fee schedule with the city.',
        'Tents and structures need Tempe Fire permits.',
        'Amplified sound is regulated, so ask the Special Events Office about limits for your site and hours.',
        'ASU events follow campus rules and approvals separate from the city’s.',
      ],
    },
    season: {
      heading: 'Tempe Seasons, Wind, and Lighting',
      paragraphs: [
        'October through May is prime time, and ASU’s academic calendar drives much of fall and spring demand. Summer events at the lake lean toward evening starts. Lakeside sites are open and can be windy, and downtown’s taller buildings can funnel gusts between structures, which we account for when placing screens and stage roofs.',
        'Sunset ranges from about 5:21 PM in early December to about 7:43 PM in late June. Tempe Town Lake has open horizons for a screen, but ambient downtown light affects movie contrast, so we plan placement carefully. Surfaces include turf at Tempe Beach Park, hardscape plazas along the lake, and closed streets on Mill Avenue.',
      ],
    },
    faqs: [
      { question: 'Can you provide a stage for an event at Tempe Beach Park or Tempe Town Lake?', answer: 'We can supply the stage, sound, lighting, and screens for lakeside events once your site and permits are in place. Tempe asks for event applications at least 60 days ahead, so start early and ask us for equipment details to include.' },
      { question: 'Do you work with ASU student organizations?', answer: 'Yes. We can quote stage, sound, LED screens, and silent disco packages for student orgs and departments. Campus events follow ASU’s own approval process, so ask your organizer what they need from the vendor.' },
      { question: 'How quickly can you deliver in Tempe?', answer: 'Tempe is one of our shortest delivery distances, which helps when schedules are tight or load-in windows are narrow, such as a Mill Avenue street closure.' },
      { question: 'Can a silent disco work where sound is restricted?', answer: 'Often, yes, since the music plays through wireless headphones rather than speakers. Check your venue’s rules, and see our silent disco page for packages.' },
    ],
    nearby: ['phoenix', 'scottsdale', 'mesa', 'chandler'],
  },

  // --------------------------------------------------------------- CHANDLER
  {
    slug: 'chandler',
    city: 'Chandler',
    stateCode: 'AZ',
    county: 'Maricopa County',
    pageTitle: 'Stage, LED Wall & AV Rental in Chandler, AZ | AV Valley',
    description:
      'Stage, LED wall, and AV rentals in Chandler, AZ for downtown festivals, Rawhide events, school programs, and corporate campuses. Delivery and setup included.',
    hero: {
      title: 'Stage & AV Rental in Chandler, Arizona',
      subtitle: 'Mobile stages, LED walls, and AV packages for festivals, downtown events, schools, churches, and corporate campuses.',
      imageAlt: 'Outdoor stage with lights and LED screen prepared for a festival in Chandler, Arizona',
    },
    about: {
      heading: 'Festival Country on the Southeast Side',
      paragraphs: [
        'Chandler began in 1912 as a townsite planned by Dr. A. J. Chandler and was incorporated in 1920. Its event calendar still carries that small-town character: the Ostrich Festival, which celebrates the early ostrich-ranching era, the Downtown Chandler Barbecue Festival, the Chandler Science Spectacular, the Chandler Jazz Festival, and the Tumbleweed Tree Lighting and Parade of Lights.',
        'Beyond the festivals, Chandler is a corporate and tech hub, and employer campuses regularly hold outdoor events in office-park lots and plazas. Between the festival organizers, schools, churches, and corporate teams, Chandler asks for a mix of stage, sound, and screen setups.',
      ],
    },
    venues: {
      heading: 'Chandler Event Sites Where Stages and AV Come Up',
      intro: 'Chandler’s best-known event locations are listed below. Confirm availability and rules with each site.',
      items: [
        { name: 'Rawhide Western Town and Event Center', note: 'The current home of the Chandler Chamber Ostrich Festival, on the south edge of the city.' },
        { name: 'Tumbleweed Park', note: 'Large city park with event lawns, formerly the Ostrich Festival site.' },
        { name: 'Downtown Chandler square and streets', note: 'Host of the Downtown Chandler Barbecue Festival, the Tumbleweed Tree Lighting, and the Parade of Lights.' },
        { name: 'Corporate campuses', note: 'Office-park lots and plazas used for employer events across Chandler’s tech corridor.' },
        { name: 'Church and school campuses', note: 'Fields and parking lots for worship nights, fall festivals, and school programs.' },
      ],
    },
    services: {
      heading: 'What We Rent for Chandler Events',
      intro: 'Every rental includes delivery, setup, and teardown.',
      cards: [
        { title: 'Mobile Stage Rental', description: 'A 22′ × 20′ stage for festival grounds, city parks, and campus lots.', href: '/mobile-stage-rental' },
        { title: 'Event AV Packages', description: 'Sound, lighting, and screens coordinated with the stage for employer events and school programs.', href: '/event-av-packages' },
        { title: 'Projector Rental', description: 'Projectors for presentations, outdoor screenings, and school or corporate events that need a large image.', href: '/rent-projector' },
      ],
    },
    planning: {
      heading: 'Public Property vs. Private Property in Chandler',
      paragraphs: [
        'Chandler splits its permits by location. Events on public property go through the Special Events Office at City Hall. Events on private property, like a corporate lot or church campus, use the Temporary Sales and Promotional Event (TSPE) permit (TSPE@chandleraz.gov, 480-782-2649).',
      ],
      points: [
        'TSPE applications are due at least 60 calendar days before the event, and applications submitted 19 days or fewer ahead are not accepted.',
        'An approved TSPE event cannot exceed 48 calendar days in a year.',
        'The application asks about amplified sound and the hours it will run on each event day.',
        'A certificate of insurance is requested with the application.',
        'Confirm current requirements and fees with the city. We can provide equipment details for your paperwork.',
      ],
    },
    season: {
      heading: 'Chandler Conditions and Event Timing',
      paragraphs: [
        'Chandler’s big festivals run in the cool months: the Ostrich Festival in March, and the Tree Lighting in early winter evenings. Outside that window, plan for evening starts. The monsoon season (June 15 through September 30) can kick up dust on the city’s south side, where open farmland and desert edges reach toward the Gila River Indian Community.',
        'There are no mountains close to the west, so the sun sets on a clear horizon, from about 5:21 PM in early December to about 7:43 PM in late June. Chandler sites range from downtown pavers and streets to large turf at Tumbleweed Park, dirt and gravel at Rawhide, and parking lots on corporate campuses.',
      ],
    },
    faqs: [
      { question: 'Do I need a TSPE permit for an event on private property in Chandler?', answer: 'Often. Chandler uses a Temporary Sales and Promotional Event permit for many private-property events and asks for applications at least 60 days ahead. Check with the city to see whether your event qualifies and what it requires.' },
      { question: 'Can you work at Rawhide or Tumbleweed Park?', answer: 'We can provide staging and AV for outdoor sites like these once the venue approves your event. Share the location and layout when you request availability.' },
      { question: 'Do you handle corporate employer events in Chandler?', answer: 'Yes. We can build a stage, sound, lighting, and screen plan for a campus lot or plaza and coordinate with your facilities team on access and power.' },
      { question: 'Is there a fee for events held in the Chandler area?', answer: 'City permit fees vary by event type and location and can change. Our rental pricing depends on equipment, duration, and distance, and we’ll spell it out in your quote.' },
    ],
    nearby: ['tempe', 'gilbert', 'mesa', 'phoenix'],
  },

  // ----------------------------------------------------------------- GILBERT
  {
    slug: 'gilbert',
    city: 'Gilbert',
    stateCode: 'AZ',
    county: 'Maricopa County',
    pageTitle: 'Stage, LED Wall & AV Rental in Gilbert, AZ | AV Valley',
    description:
      'Mobile stage, LED wall, and AV rentals in Gilbert, AZ for Heritage District events, Gilbert Days, HOA movie nights, churches, and schools. Setup included.',
    hero: {
      title: 'Stage & AV Rental in Gilbert, Arizona',
      subtitle: 'Stages, screens, and sound for town festivals, HOA movie nights, church events, and school programs across Gilbert.',
      imageAlt: 'Outdoor movie screen and stage on a park lawn at dusk in Gilbert, Arizona',
    },
    about: {
      heading: 'A Town Known for Family Events',
      paragraphs: [
        'Gilbert incorporated in 1920 and was once called the “Hay Capital of the World.” It is officially a town, yet it is larger than most Arizona cities, and its events reflect a family-centered community. Gilbert Days brings a parade and music festival each November, the Global Village Festival fills the Civic Center Lawn in spring, and the Heritage District’s 1927 water tower anchors the historic core.',
        'A large share of Gilbert gatherings happen in neighborhoods. Many subdivisions have retention-basin parks and amenity lawns, which are common sites for neighborhood movie nights and HOA events, alongside school and church programs throughout town.',
      ],
    },
    venues: {
      heading: 'Gilbert Event Sites Where Stages and AV Come Up',
      intro: 'These are well-known Gilbert places for outdoor events. Confirm rules and booking with the town or the property owner.',
      items: [
        { name: 'Gilbert Regional Park', note: 'Venue for Gilbert Days Festival activities.' },
        { name: 'Civic Center Lawn', note: 'Site of the Gilbert Global Village Festival.' },
        { name: 'Water Tower Plaza', note: 'Heritage District plaza that reopened in December 2024 after a rebuild.' },
        { name: 'Freestone Park', note: 'The town’s first major district park, opened in 1988 on 65 acres.' },
        { name: 'Heritage District streets', note: 'Route of the Gilbert Days Parade.' },
        { name: 'HOA amenity lawns and school fields', note: 'Common spots for neighborhood movie nights and community events.' },
      ],
    },
    services: {
      heading: 'What We Rent for Gilbert Events',
      intro: 'Delivery, setup, and teardown are part of every rental.',
      cards: [
        { title: 'Outdoor Movie Rentals', description: 'Screens, projection, and sound for HOA lawns, park fields, and school movie nights.', href: '/outdoor-movie-rentals' },
        { title: 'Mobile Stage Rental', description: 'A 22′ × 20′ stage for festivals, church events, and school programs.', href: '/mobile-stage-rental' },
        { title: 'Silent Disco Rentals', description: 'Wireless headphone dance parties that suit neighborhood settings where speaker volume is a concern.', href: '/silent-disco-rentals' },
      ],
    },
    planning: {
      heading: 'Gilbert’s Special Event Permit Timeline',
      paragraphs: [
        'Gilbert asks event organizers to plan well ahead. Events typically go through the Parks and Recreation special events process.',
      ],
      points: [
        'Applications are due at least 60 calendar days before the event, and a late fee applies to applications received inside that window.',
        'An application fee plus a per-day special event permit fee apply, and permit fees are due about two weeks before the event.',
        'Insurance certificates are due at least 15 business days before the event.',
        'The application asks about amplified sound and requires compliance with the town’s noise ordinance.',
        'Confirm current forms, fees, and timing with the town. We can supply equipment details for your application.',
      ],
    },
    season: {
      heading: 'Gilbert Weather and Setup Conditions',
      paragraphs: [
        'Gilbert’s calendar follows the cool season. Gilbert Days runs in November with an afternoon-to-evening schedule, and the Global Village Festival ran in April from morning to early afternoon to stay ahead of the heat. Monsoon season (June 15 through September 30) can leave retention-basin parks and new subdivision lawns soft after storms, which affects stage placement.',
        'Sunset ranges from about 5:21 PM in early December to about 7:43 PM in late June, so November evening events benefit from LED walls that hold up at dusk. Gilbert sites include turf parks, the Civic Center lawn, paved Heritage District plazas, and gravel overflow lots.',
      ],
    },
    faqs: [
      { question: 'Can you set up a movie night in my Gilbert neighborhood or HOA?', answer: 'Yes. HOA lawns and retention-basin parks are common movie night sites. Check with your HOA about approvals, and we’ll review the site for access, power, and screen placement.' },
      { question: 'How early do I need to apply for a Gilbert special event permit?', answer: 'Gilbert asks for applications at least 60 calendar days ahead and charges a late fee inside that window. Insurance certificates are due earlier than many organizers expect, so confirm the timeline with the town.' },
      { question: 'Can you supply a stage for Gilbert Days or the Global Village Festival?', answer: 'We supply stages and AV for town-style festivals. Event organizers handle the permits and choose vendors, so reach out early if you’re part of a planning committee.' },
      { question: 'What if the ground is soft after rain?', answer: 'During monsoon season, we review the surface before setup and may suggest ground protection or a different placement, particularly on retention-basin parks and new subdivision lawns.' },
    ],
    nearby: ['chandler', 'mesa', 'tempe', 'phoenix'],
  },

  // -------------------------------------------------------------- SCOTTSDALE
  {
    slug: 'scottsdale',
    city: 'Scottsdale',
    stateCode: 'AZ',
    county: 'Maricopa County',
    pageTitle: 'Stage, LED Wall & AV Rental in Scottsdale, AZ | AV Valley',
    description:
      'Stage, LED wall, and AV rentals in Scottsdale, AZ for resorts, WestWorld, Old Town events, galas, and corporate gatherings. Delivery and setup included.',
    hero: {
      title: 'Stage & AV Rental in Scottsdale, Arizona',
      subtitle: 'Mobile stages, LED walls, and coordinated AV for resort events, Old Town celebrations, WestWorld, and corporate campuses.',
      imageAlt: 'Stage with LED screen and lighting at a resort-style outdoor event in Scottsdale, Arizona',
    },
    about: {
      heading: 'Resort, Arts, and Corporate Events',
      paragraphs: [
        'Scottsdale, known as “The West’s Most Western Town,” grew from a farming community founded in 1894 into a resort, arts, and corporate center. Old Town’s galleries and dining district draw weekend crowds, resorts host galas and holiday events, and large campuses like WestWorld and TPC Scottsdale (home of the Waste Management Phoenix Open) bring in thousands.',
        'Because so many Scottsdale events are high-visibility, the details matter: clean sightlines, readable screens, and a production plan that fits a resort lawn as well as an arena. Note that Paradise Valley is a separate town, and north Scottsdale areas such as DC Ranch and WestWorld are a longer drive than Old Town, which we factor into delivery.',
      ],
    },
    venues: {
      heading: 'Scottsdale Event Sites Where Stages and AV Come Up',
      intro: 'These locations host the kinds of events where outdoor staging and AV are in demand. Confirm access and rules with each venue.',
      items: [
        { name: 'Scottsdale Civic Center', note: 'Site of the Scottsdale Fall Festival and the Arizona Indian Festival.' },
        { name: 'WestWorld of Scottsdale', note: 'A large equestrian and exhibition campus that hosts the Scottsdale Arabian Horse Show and seasonal markets.' },
        { name: 'TPC Scottsdale', note: 'Home of the Waste Management Phoenix Open.' },
        { name: 'McCormick-Stillman Railroad Park', note: 'Hosts city Halloween and model railroad events.' },
        { name: 'Old Town Scottsdale', note: 'Historic district with galleries, a farmers market, and street events.' },
        { name: 'Resort lawns', note: 'Resorts such as the Omni Scottsdale and Four Seasons host holiday and seasonal events.' },
      ],
    },
    services: {
      heading: 'What We Rent for Scottsdale Events',
      intro: 'All rentals include delivery, setup, and teardown.',
      cards: [
        { title: 'Event AV Packages', description: 'Stage, sound, lighting, and screens coordinated into one plan for resort and corporate events.', href: '/event-av-packages' },
        { title: 'LED Wall Rental', description: 'Large, bright video walls for outdoor crowds, brand activations, and keynotes.', href: '/led-wall-rental' },
        { title: 'Projection Mapping', description: 'Architectural and building projection for special evenings and product launches.', href: '/projection-mapping' },
      ],
    },
    planning: {
      heading: 'Scottsdale’s Special Event Process',
      paragraphs: [
        'Scottsdale requires a permit for outdoor temporary activities that are open to the public, free or paid, outside a property’s normal legal use, on public or private property. Applications now go through the city’s SPUR portal (since January 6, 2026).',
      ],
      points: [
        'Two charges apply: an application review fee and a permit fee collected at issuance.',
        'Tourism and Events can be reached at 480-312-7177 for event questions.',
        'The city’s Special Event Guidebook has an Amplification and Sound section and submittal timelines. Review it before locking in your date.',
        'Liquor applications are due at least 20 days before the event.',
        'Confirm current requirements with the city. We can supply stage and equipment details for your application.',
      ],
    },
    season: {
      heading: 'Scottsdale Season, Wind, and Light',
      paragraphs: [
        'October through May lines up with Scottsdale’s arts, golf, horse-show, and spring-training calendars. That is also peak season for crowds, so venues and hotels book up early. WestWorld’s open desert setting is exposed to wind during monsoon season (June 15 through September 30).',
        'Sunset runs from about 5:21 PM in early December to about 7:43 PM in late June, and the McDowell Mountains to the east can shade the evening light earlier on that edge of the city. Surfaces range from Civic Center lawn and pavers to WestWorld arenas and gravel, resort lawns, and desert-edge dirt lots in north Scottsdale.',
      ],
    },
    faqs: [
      { question: 'Can you provide AV for a resort event in Scottsdale?', answer: 'Yes. We can build a stage, sound, lighting, and screen plan for resort lawns and terraces. Share the resort’s requirements for load-in and power, and we’ll coordinate with their events team.' },
      { question: 'Do you serve north Scottsdale and WestWorld?', answer: 'Yes. North Scottsdale is a longer drive than Old Town, so delivery distance is part of your quote. Tell us your exact venue when you request availability.' },
      { question: 'What permits does a Scottsdale outdoor event need?', answer: 'Scottsdale requires a permit for outdoor temporary activities open to the public that fall outside a property’s normal use, applied for through the city’s SPUR portal. The city’s Special Event Guidebook covers amplified sound and timelines.' },
      { question: 'Can LED walls be used for outdoor events in Arizona sun?', answer: 'Yes. LED walls are designed for daytime visibility, which makes them the practical choice over projection for events before sunset. Our LED wall page explains what to share for a quote.' },
    ],
    nearby: ['tempe', 'phoenix', 'mesa', 'glendale'],
  },

  // ------------------------------------------------------------------ PEORIA
  {
    slug: 'peoria',
    city: 'Peoria',
    stateCode: 'AZ',
    county: 'Maricopa County',
    pageTitle: 'Stage, LED Wall & AV Rental in Peoria, AZ | AV Valley',
    description:
      'Mobile stage, LED wall, and AV rentals in Peoria, AZ for Old Town events, the Sports Complex, Lake Pleasant, churches, and schools. Setup included.',
    hero: {
      title: 'Stage & AV Rental in Peoria, Arizona',
      subtitle: 'Stages, screens, and sound for West Valley events, from Old Town Peoria to the Sports Complex and Lake Pleasant.',
      imageAlt: 'Outdoor stage and sound system set up for a West Valley event in Peoria, Arizona',
    },
    about: {
      heading: 'Two Cities in One: Old Town and the North',
      paragraphs: [
        'Peoria is really two places. Old Town is the small historic core, anchored by the Peoria Center for the Performing Arts and its monthly Second Saturdays open-air events. To the north, newer growth reaches toward Lake Pleasant Regional Park. In between, the Peoria Sports Complex, spring-training home of the San Diego Padres and Seattle Mariners, hosts city events year-round, including the Easter celebration, the All-American Festival, Monster Bash, and Foodie Fest West.',
        'Peoria sits at the northwest edge of our service area, so we are upfront about delivery distance in your quote. Family-heavy neighborhoods keep school, church, and community events busy, and spring training adds corporate hospitality demand in February and March.',
      ],
    },
    venues: {
      heading: 'Peoria Event Sites Where Stages and AV Come Up',
      intro: 'These are well-known Peoria locations for outdoor events. Check availability and rules with each site.',
      items: [
        { name: 'Peoria Sports Complex', note: 'Spring-training home of the Padres and Mariners that hosts city events year-round.' },
        { name: 'Old Town Peoria', note: 'Historic core with the Second Saturdays open-air events.' },
        { name: 'Rio Vista Community Park', note: 'A 54-acre park with a recreation center.' },
        { name: 'Pioneer Park', note: 'A well-known Peoria community park.' },
        { name: 'Lake Pleasant Regional Park', note: 'County-operated park within Peoria city limits, so Maricopa County Parks rules apply.' },
        { name: 'Church and school campuses', note: 'Fields and parking lots for worship nights, fall festivals, and school events.' },
      ],
    },
    services: {
      heading: 'What We Rent for Peoria Events',
      intro: 'Delivery, setup, and teardown come with every rental.',
      cards: [
        { title: 'Mobile Stage Rental', description: 'A 22′ × 20′ stage for city festivals, church lots, and community fields.', href: '/mobile-stage-rental' },
        { title: 'LED Wall Rental', description: 'Large screens for evening events at the Sports Complex and other open venues.', href: '/led-wall-rental' },
        { title: 'Event AV Packages', description: 'Sound, lighting, and screens packaged with the stage for school and church programs.', href: '/event-av-packages' },
      ],
    },
    planning: {
      heading: 'Peoria Permits and Lake Pleasant Rules',
      paragraphs: [
        'Peoria requires a Special Event Permit for events on city-owned property, in public streets, or in the right-of-way. Because fee amounts, lead times, and contact numbers are best confirmed directly, check with the City of Peoria before you finalize your date.',
      ],
      points: [
        'City code Chapter 13 covers noise. Ask the city how it applies to amplified sound at your site.',
        'Lake Pleasant is operated by Maricopa County Parks and Recreation, so county rules govern events there, not the city’s.',
        'Private-property events such as churches and schools have their own approvals through the property owner.',
        'Ask us for the stage dimensions and equipment list your application will need.',
      ],
    },
    season: {
      heading: 'Peoria Weather and Timing',
      paragraphs: [
        'Spring training (February through March) concentrates events at the Sports Complex, while summer events cluster after dark, as with the July 4 All-American Festival, which runs in the evening. Lake Pleasant adds wind and lightning exposure on open shoreline during monsoon season (June 15 through September 30).',
        'Sunset runs from about 5:21 PM in early December to about 7:43 PM in late June, and the White Tank Mountains to the west can shorten daylight slightly at the edge of the valley. Peoria surfaces include Sports Complex lawns and concourses, Old Town pavers, and desert-edge dirt and gravel near the lake and newer developments.',
      ],
    },
    faqs: [
      { question: 'Do you travel out to Peoria and the West Valley?', answer: 'Yes. Peoria is at the northwest edge of our service area, so delivery distance is part of your quote. Share your exact event address when you ask for availability.' },
      { question: 'Can you set up at Lake Pleasant?', answer: 'Lake Pleasant is a county park, so Maricopa County Parks and Recreation rules apply. If your event is approved there, we can review the site for access and power and plan around the wind.' },
      { question: 'Can you provide a stage for a Peoria Sports Complex or Old Town event?', answer: 'We supply stage and AV for outdoor events at sites like these once the venue approves your event. Contact the venue or city for permitting and tell us the layout and schedule.' },
      { question: 'Do you offer anything for school and church events in Peoria?', answer: 'Yes. Stage-only and stage-plus-sound options are popular for school programs and worship nights, and an AV package can add lighting and screens.' },
    ],
    nearby: ['glendale', 'phoenix', 'scottsdale', 'tempe'],
  },

  // ----------------------------------------------------------------- GLENDALE
  {
    slug: 'glendale',
    city: 'Glendale',
    stateCode: 'AZ',
    county: 'Maricopa County',
    pageTitle: 'Stage, LED Wall & AV Rental in Glendale, AZ | AV Valley',
    description:
      'Stage, LED wall, and AV rentals in Glendale, AZ for Murphy Park, Historic Downtown, Westgate, churches, and schools. Delivery and setup included.',
    hero: {
      title: 'Stage & AV Rental in Glendale, Arizona',
      subtitle: 'Mobile stages, LED walls, and AV packages for downtown festivals, city park events, the Westgate district, and West Valley congregations.',
      imageAlt: 'Outdoor stage with lights and LED display for a holiday event in Glendale, Arizona',
    },
    about: {
      heading: 'Historic Downtown and a Stadium District',
      paragraphs: [
        'Glendale was settled in 1892 and incorporated in 1910, growing out of the canal system that William John Murphy built in the 1880s. Its Historic Downtown, with Catlin Court and its antique shops, hosts walkable events like Glendale Glitters and the LiVE! concert series at Murphy Park, and the Glendale Civic Center holds the Chocolate Affaire each February.',
        'The other side of the city is the Westgate and State Farm Stadium district, which hosted Super Bowl XLIX in 2015 and brings large corporate and entertainment events. Sahuaro Ranch Historic Park, a fruit farm begun in 1886, adds a heritage setting for festivals. That combination gives Glendale both intimate historic-district stages and large production needs.',
      ],
    },
    venues: {
      heading: 'Glendale Event Sites Where Stages and AV Come Up',
      intro: 'These well-known Glendale locations host outdoor events. Confirm rules and availability with the city or property.',
      items: [
        { name: 'Murphy Park', note: 'Site of Glendale Glitters and the free LiVE! concert series in Historic Downtown.' },
        { name: 'Glendale Civic Center', note: 'Home of the Chocolate Affaire each Valentine’s weekend.' },
        { name: 'Sahuaro Ranch Historic Park', note: 'A heritage park linked to the Folk and Heritage Festival.' },
        { name: 'Glendale Heroes Regional Park', note: 'Regional park that has hosted community events.' },
        { name: 'Westgate / State Farm Stadium district', note: 'Entertainment district around State Farm Stadium, a draw for large events.' },
        { name: 'Church and school campuses', note: 'West Valley congregations and campuses with lots and fields for outdoor programs.' },
      ],
    },
    services: {
      heading: 'What We Rent for Glendale Events',
      intro: 'Delivery, setup, and teardown are included with every rental.',
      cards: [
        { title: 'Mobile Stage Rental', description: 'A 22′ × 20′ stage for downtown park concerts, holiday lighting events, and church lots.', href: '/mobile-stage-rental' },
        { title: 'LED Wall Rental', description: 'Screens for dusk-timed events like holiday lightings, where brightness at sunset matters.', href: '/led-wall-rental' },
        { title: 'Subrentals for AV Companies', description: 'Production companies can subrent stages, sound, lighting, and screens to supplement their own inventory for large Glendale events.', href: '/event-av-packages' },
      ],
    },
    planning: {
      heading: 'Glendale’s Special Event Application',
      paragraphs: [
        'Glendale requires its Special Event Application for any amplified sound, including a band, DJ, music, or announcers, regardless of event size or location. Events must comply with City Code Chapter 29.2 (Special Events), and the city says most plans need revisions, so submit early.',
      ],
      points: [
        'Park events under 500 attendees need a Special Use Permit at least 30 days before the event.',
        'A Special Event Liquor License is due 60 days before the event (45-day absolute minimum).',
        'Tent or stage permits and fire reviews can apply, and generator locations must be shown on the site plan.',
        'Parks and Recreation can be reached at 623-930-2820.',
        'Fees change, so confirm the current schedule with the city. We’ll provide stage and equipment details for your application.',
      ],
    },
    season: {
      heading: 'Glendale Weather and Event Timing',
      paragraphs: [
        'Glendale’s marquee events run in the cool season, with the Chocolate Affaire in February and Glendale Glitters in late November. Open West Valley land gives dust storms little buffer before they reach the stadium district during monsoon season (June 15 through September 30).',
        'Daylight shrinks to about 5:21 PM at sunset in early December and stretches to about 7:43 PM in late June. The Glendale Glitters lighting ceremony starts around 5:45 PM, close to dusk, which makes LED wall brightness at that hour worth planning around. Surfaces include Murphy Park turf and brick, Civic Center plazas, stadium-district asphalt, and the lawns at Sahuaro Ranch.',
      ],
    },
    faqs: [
      { question: 'Does Glendale require a permit if I only have a DJ or band?', answer: 'Yes. The city’s Special Event Application is required for any amplified sound, including a band, DJ, music, or announcers, regardless of event size or location. Confirm current rules with the city.' },
      { question: 'Can you provide a stage for a Historic Downtown or Murphy Park event?', answer: 'We supply staging and AV for outdoor park and downtown events once your event is approved. Share the location, schedule, and expected crowd when you request availability.' },
      { question: 'Do you work with other AV companies on large Glendale productions?', answer: 'Yes. We regularly provide B2B subrentals of stages, sound, lighting, and screens to production companies that need extra inventory.' },
      { question: 'Can you handle a church or school event in Glendale?', answer: 'Yes. Stage-only and stage-plus-sound packages are popular for church lots and school fields, and we can add lighting and screens.' },
    ],
    nearby: ['peoria', 'phoenix', 'scottsdale', 'tempe'],
  },
];

export function getServiceArea(slug: string): ServiceAreaContent | undefined {
  return serviceAreas.find((a) => a.slug === slug);
}
