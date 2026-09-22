export interface Solution {
  slug: string;
  nav: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  lede: string;
  problem: string[];
  change: string[];
  mission: { time: string; step: string }[];
  deliverables: string[];
  limits: string[];
  faqs: { q: string; a: string }[];
}

export const solutions: Solution[] = [
  {
    slug: 'industrial-inspection',
    nav: 'Industrial inspection',
    title: 'Thermal inspection for plants, solar farms and infrastructure',
    seoTitle: 'Drone Thermal Inspection for Plants & Solar Farms',
    description:
      'Thermal drone inspection for solar farms, chemical plants and refineries. Find hot joints and failing components without shutting the site down.',
    eyebrow: 'Solution',
    lede: 'Electrical faults announce themselves as heat long before they announce themselves as failures. A thermal aircraft finds them while the plant keeps running.',
    problem: [
      'Most plant inspection is still done on foot with a handheld camera. That works, and it is slow. A technician walks a route, climbs where they have to, and covers what they can reach in a shift. On a large solar array or a refinery, reaching everything is measured in days.',
      'Some of it cannot be reached safely at all. Roof-mounted arrays, stack structures, live switchyards and pipe racks either need scaffolding, a shutdown, or a permit that takes longer to obtain than the inspection takes to perform.',
      'So inspection becomes periodic rather than routine. Between rounds, a degrading connection carries on degrading. The first anyone hears about it is a trip, a fire, or a string that has been producing nothing for a month.',
    ],
    change: [
      'A thermal camera flown over the same ground covers it in a fraction of the time and reaches what a person cannot. An entire solar block can be surveyed in a single sortie without anyone stepping between the rows.',
      'Because the survey is quick, it can be repeated. That is the real change: not one better inspection, but the same inspection often enough to catch a trend. A joint that was two degrees above its neighbours last month and eight this month is a different problem from a joint you have measured once.',
      'Nothing has to be switched off. Thermal inspection is passive and works best on live equipment, because a component under load is the one that reveals itself.',
    ],
    mission: [
      { time: 'Before', step: 'Site survey and airspace check. We confirm the zone classification, agree launch points, and plan a flight pattern that gives consistent altitude and overlap.' },
      { time: '00:00', step: 'Pre-flight checks, thermal payload confirmed, aircraft launched from an agreed point clear of structures.' },
      { time: '00:02', step: 'Aircraft flies the planned grid at fixed altitude. Consistent height matters: comparing temperatures between sorties only works if the geometry is the same each time.' },
      { time: 'Ongoing', step: 'The operator watches the live thermal feed and marks anomalies as they appear, so obvious faults are known before the aircraft lands.' },
      { time: 'End', step: 'Aircraft returns and lands. Battery swap if the site needs more than one sortie to cover.' },
      { time: 'After', step: 'Imagery is reviewed off the aircraft, anomalies are located against the site plan, and you receive a written report.' },
    ],
    deliverables: [
      'Thermal imagery from the survey, with the capture time for each pass',
      'An anomaly list: what was found, where it is on the site plan, and how much hotter it ran than comparable equipment nearby',
      'A coverage log showing which areas were surveyed and which were not',
      'A plain-language summary you can hand to a maintenance planner',
    ],
    limits: [
      'It does not tell you why a component is hot. It tells you that it is, and where. Diagnosis is still yours.',
      'It cannot see inside sealed enclosures or through cladding. What it measures is surface temperature.',
      'It is not a substitute for statutory inspection or for a thermographer\'s certified report where your insurer requires one.',
      'It does not work well in heavy rain, and readings taken in direct strong sun need care because reflected solar load can mimic a fault.',
      'It will not survey what it cannot legally overfly. Airspace and site restrictions come first.',
    ],
    faqs: [
      { q: 'Do we have to shut down the plant for a thermal drone inspection?', a: 'No. Thermal inspection is passive and works better on live equipment, because components under load are the ones that reveal faults. The site keeps running.' },
      { q: 'How is a thermal drone inspection different from a handheld thermal camera?', a: 'The sensor does the same job. The difference is access and speed: an aircraft reaches roofs, stacks and live switchyards without scaffolding or a permit, and covers a large site in one sortie rather than several shifts.' },
      { q: 'What can thermal imaging actually find at a solar farm?', a: 'Temperature differences that indicate a problem: bypassed or short-circuited strings, failed diodes, cell-level hot spots, and loose or corroded connections at the combiner. A panel producing nothing usually looks different from its neighbours long before anyone notices the yield.' },
      { q: 'How often should a site be surveyed?', a: 'That depends on the plant, but the value comes from repetition rather than from any single survey. Comparing the same area over time turns a temperature reading into a trend, which is what actually predicts a failure.' },
    ],
  },

  {
    slug: 'perimeter-security',
    nav: 'Perimeter security',
    title: 'Night perimeter observation for large sites',
    seoTitle: 'Night Perimeter Security Drones for Large Sites',
    description:
      'Thermal drone observation for long perimeters at night — industrial estates, warehousing, ports and yards. Cover ground that fixed cameras and foot patrols miss.',
    eyebrow: 'Solution',
    lede: 'A long boundary is expensive to watch and easy to cross. Thermal observation covers ground that fixed posts cannot see and patrols cannot reach in time.',
    problem: [
      'Fixed cameras watch the place they are pointed. Every camera added to a perimeter adds a power run, a data run and a blind spot somewhere else. On a boundary measured in kilometres, complete fixed coverage is rarely affordable, so most sites accept gaps and hope.',
      'At night the gaps get wider. Ordinary cameras need light. Lighting the whole boundary costs money to install and money to run, annoys the neighbours, and tells anyone approaching exactly where the lit ground ends.',
      'Foot patrols fill some of the gap, but a patrol is in one place at a time and its route is learnable. By the time a guard reaches the far corner of a yard, whatever prompted the alarm has had several minutes to be somewhere else.',
    ],
    change: [
      'A thermal aircraft sees people because they are warm, not because they are lit. No perimeter lighting is required, and darkness stops being an advantage for anyone crossing the fence.',
      'One aircraft covers the whole boundary rather than a fixed arc. A response can be sent to a confirmed sighting instead of to an alarm that might be a cat, a branch or a false trigger — which is where most of a guard force\'s night is actually spent.',
      'It also works in the conditions that defeat fixed cameras: haze, light fog and glare from site lighting affect a thermal sensor far less than a visible-light one.',
    ],
    mission: [
      { time: 'Before', step: 'Boundary walk and airspace check. We agree launch points, the patrol pattern, and what the operator should do when something is seen.' },
      { time: '00:00', step: 'Aircraft launched from an agreed point inside the boundary. Pre-flight checks completed and logged.' },
      { time: '00:02', step: 'Aircraft flies the perimeter pattern at an agreed altitude, operator watching the live thermal feed.' },
      { time: 'On contact', step: 'A warm signature inside or approaching the boundary is held in view while the operator reports it to your control room. The aircraft observes; your people decide and respond.' },
      { time: 'End', step: 'Aircraft returns and lands. Battery swap if another sortie is needed.' },
      { time: 'After', step: 'You receive the coverage log and any imagery worth keeping for an incident record.' },
    ],
    deliverables: [
      'A coverage log for each sortie: area flown, times, and conditions',
      'Thermal imagery of anything reported, timestamped for an incident file',
      'A written summary of what was seen and when it was passed to your control room',
    ],
    limits: [
      'It observes and reports. It does not intervene, challenge, detain or deter — your security team does that.',
      'It carries no lights, no sirens and no payload of any kind. It is a camera on an aircraft.',
      'It cannot see through walls, fences, foliage or vehicle bodywork. A person inside a building or under dense cover is not visible.',
      'It will not identify who someone is. Thermal shows a warm shape, not a face.',
      'It flies within visual line of sight and only where the airspace permits. A site under a red zone cannot be covered this way.',
      'It is not continuous. Sorties are limited by battery, so coverage is a patrol pattern, not a permanent watch.',
    ],
    faqs: [
      { q: 'Can a thermal drone see someone in complete darkness?', a: 'Yes. A thermal camera images heat that objects emit rather than light they reflect, so it does not need any illumination. A person is warmer than the ground around them and separates from the background without lighting.' },
      { q: 'Does a security drone replace our guards?', a: 'No, and anyone selling it that way is overselling. It gives the guards you have better information about where to go, so effort is spent on confirmed sightings instead of unexplained alarms.' },
      { q: 'Can it see through a fence or a wall?', a: 'No. Thermal imaging does not penetrate solid objects. It measures the surface temperature of whatever is in view, so anyone behind a wall, inside a vehicle or under dense foliage is not visible.' },
      { q: 'Do we need permission to fly over our own site at night?', a: 'You need the airspace to permit it and your pilots to hold a Remote Pilot Certificate, and the aircraft must be registered on DigitalSky. We check the zone classification for your location during the site survey. See the compliance page for what that involves.' },
    ],
  },

  {
    slug: 'emergency-response',
    nav: 'Emergency response',
    title: 'Thermal observation for fire services and disaster response',
    seoTitle: 'Thermal Drones for Fire & Search and Rescue',
    description:
      'Thermal drone observation for fire services, disaster response and search and rescue. See through smoke and darkness to locate people and identify hot spots.',
    eyebrow: 'Solution',
    lede: 'Smoke and darkness are exactly the conditions where decisions have to be made fastest and where the least is visible. A thermal aircraft gives an incident commander a view from above.',
    problem: [
      'An incident commander arriving at a fire is working from the outside of a situation that matters most on the inside. Where the seat of the fire is, whether it has reached a tank or a store, whether anyone is still in the structure — these are the questions that decide what happens next, and from ground level most of them cannot be answered.',
      'Smoke removes what visibility remained. A visible-light camera, on the ground or in the air, shows smoke.',
      'In a search, the same problem takes a different form. Ground teams cover a search area slowly and in darkness cover it more slowly still. A person who is unconscious or unable to call out is easy to walk past.',
    ],
    change: [
      'Thermal imaging penetrates smoke far better than visible light, because smoke particles scatter visible wavelengths much more strongly than the longer infrared ones a thermal sensor uses. A view that is opaque to the eye can still resolve structure and heat.',
      'From above, the shape of an incident becomes legible. Where the heat is concentrated, which direction it is spreading, and whether it is approaching something that must not be allowed to catch — all visible from a position nobody has to occupy.',
      'For search, a warm body against cool ground is one of the easiest things a thermal sensor can find. Ground where a team would spend an hour can be swept in a single pass, and the team sent where there is something to find.',
    ],
    mission: [
      { time: '00:00', step: 'Aircraft launched from a safe point upwind of the incident, clear of the working area and of any air ambulance approach.' },
      { time: '00:02', step: 'Aircraft climbs to an agreed altitude and holds. The operator gives the incident commander an overhead thermal view.' },
      { time: '00:05', step: 'Heat distribution assessed: where the fire is seated, where it is spreading, and what it is spreading towards.' },
      { time: 'Ongoing', step: 'Aircraft repositions as directed. In a search, it flies a sweep pattern over the assigned area while ground teams work.' },
      { time: 'On contact', step: 'Anything found is held in view and its location passed to the ground team. The aircraft keeps eyes on it while they move in.' },
      { time: 'End', step: 'Aircraft recovered. Imagery retained for the incident record and any subsequent investigation.' },
    ],
    deliverables: [
      'A live overhead thermal view for the incident commander during the incident',
      'Retained imagery and timings for the incident record',
      'A coverage log of any search area swept, so it is clear what was covered and what was not',
    ],
    limits: [
      'It is an observation aircraft. It carries no water, no retardant, no rescue equipment and nothing that can be dropped.',
      'It cannot see inside a building. Thermal imaging does not pass through walls or roofs — it shows the outside surface, which may be hot because of what is behind it.',
      'It cannot confirm that a warm shape is a living person. It shows heat, and heat has many sources.',
      'It does not replace a thermal imaging camera carried by a crew inside a structure. It is a view from outside and above.',
      'It cannot fly in the conditions a serious incident often creates: strong wind, heavy rain, or airspace closed for an air ambulance. Crewed aircraft always take priority.',
      'It needs a pilot on scene with the airspace cleared for it. It is not an instant asset unless it is already deployed.',
    ],
    faqs: [
      { q: 'How do thermal drones see through smoke?', a: 'Smoke particles scatter short visible wavelengths much more strongly than the longer infrared wavelengths a thermal sensor detects. Enough infrared passes through for the sensor to form an image where the eye sees only smoke. Very dense smoke still degrades it.' },
      { q: 'Can a thermal drone find someone in a collapsed building?', a: 'Only if part of them is exposed to the sky. Thermal imaging does not penetrate rubble, walls or roofing — it measures surface temperature. It is useful for searching open ground and for reading the outside of a structure, not for seeing into one.' },
      { q: 'Can it tell a person from an animal?', a: 'Often, from shape and movement, but not reliably and not at distance. It shows a warm shape. Confirming what that shape is remains a job for the ground team.' },
      { q: 'Can we use it while an air ambulance is operating?', a: 'No. Crewed aircraft take absolute priority. If a helicopter is working the incident, the drone stays on the ground until the airspace is released.' },
    ],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
