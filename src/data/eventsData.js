// Times are campus-local (Asia/Kolkata). Override status on any event to reopen it.
export const tracks = ['Technical', 'E-Games', 'Auxiliary']
export const timingNote = '* All event timings are tentative and may be changed by the organizers.'
export const festivalStart = '2026-12-09T09:00:00+05:30'
export const tba = '[TBA]'
export const contact = {
  address: 'Chaithanya Layout, 8th Phase, JP Nagar, Bengaluru, Karnataka 560076',
  maps: 'https://maps.app.goo.gl/Z3yGvG7ADymAb24ZA',
  email: 'robofiesta.rvitm@rvei.edu.in',
  phone: '8957593163',
  instagram: 'https://www.instagram.com/robofiesta.rvitm',
  linkedin: 'https://www.linkedin.com/in/tfc-rvitm',
  whatsapp: 'https://chat.whatsapp.com/Eui5CpYOjDxE13x1V1r9V0?s=cl&p=a&iam=2',
}

// Published student contacts in addition to the senior coordinator on each event.
const eventDesk = {
  'robo-race': [
    ['Pranjal', '9480601020'],
    ['Devansh', '8826538756'],
  ],
  'code-battle': [
    ['Lakshmipathy', '7411690905'],
    ['Nisarga', '9341755955'],
  ],
  'robo-sumo': [
    ['Amritha', '8861580043'],
    ['Rahul', '9483543002'],
  ],
  'bug-squash': [
    ['Aditi Rajesh', '9945693960'],
    ['Harsh', '9536947888'],
  ],
  ctf: [
    ['Aditi Rajesh', '9945693960'],
    ['Debanjana', '8123390662'],
  ],
  'tech-auction': [
    ['Rounit / Krish', '6204312884'],
    ['Shamith / Rishika', '9347367669'],
  ],
  'save-the-egg': [
    ['Lakshmipathy', '7411690905'],
    ['Nisarga / Amritha', '9341755955'],
  ],
  'waste-drift': [
    ['Sreemaan', '9148978544'],
    ['Saptami', '6361947835'],
  ],
  bgmi: [
    ['Vipul', '9754071375'],
    ['Kuldeep / Prajval', '8147551260'],
  ],
  'clash-royale': [
    ['Debanjana', '8123390662'],
    ['Suyash', '9431413306'],
  ],
  'free-fire': [
    ['Harsh', '9536947888'],
    ['Trinath', '9346211623'],
  ],
  fifa: [
    ['Rachana', '9606377485'],
    ['Rishu', '7260066571'],
  ],
  minecraft: [
    ['Vrishab', '8147546969'],
    ['Pranav / Komal', '8971676270'],
  ],
  chess: [
    ['Pranjal', '9480601020'],
    ['Ashish', '9009209510'],
  ],
  moneyball: [
    ['Rounit / Krish', '6204312884'],
    ['Shamith', '9347367669'],
  ],
  'ipl-auction': [
    ['Rohan D', '7226060982'],
    ['Suyash', '9431413306'],
  ],
  'treasure-hunt': [
    ['Sreeman / Anuj', '9148978544'],
    ['Saptami / Rohan D', '6361947835'],
  ],
}

export const events = [
  {
    id: 'robo-race',
    name: 'Robo Race',
    track: 'Technical',
    discipline: 'Robotics',
    day: 1,
    start: '09:00',
    end: '13:00',
    maxTeam: 4,
    fee: 400,
    prize: 8000,
    description: 'Bring your own robotic car and find the fastest line through a winding obstacle course.',
    rules: [
      'Race with a robot built by your team.',
      'Navigate the marked course against the clock.',
      'Check the official rulebook for vehicle specifications and penalties.',
    ],
    coordinator: ['Vansh', '7082169415'],
    rulebook: '/rulebooks/robo-race.pdf',
  },
  {
    id: 'code-battle',
    name: 'Code Battle',
    track: 'Technical',
    discipline: 'Coding',
    day: 1,
    start: '11:00',
    end: '13:00',
    maxTeam: 2,
    fee: 100,
    prize: 3500,
    description:
      'Choose your problems carefully. Accurate solutions and smart time management decide this timed coding contest.',
    rules: [
      'Choose from problems of increasing difficulty.',
      'Submit correct solutions within the contest window.',
    ],
    coordinator: ['Celina', '8088297462'],
  },
  {
    id: 'robo-sumo',
    name: 'Robo Sumo',
    track: 'Technical',
    discipline: 'Robotics',
    day: 1,
    start: '14:00',
    end: '16:00',
    maxTeam: 4,
    fee: 400,
    prize: 6000,
    description:
      'Two radio-controlled robots enter the ring. Outmanoeuvre your opponent and hold your ground.',
    rules: [
      'Compete one-on-one using an RC robot.',
      'Push the opposing robot out of the ring to advance.',
      'Check the official rulebook for ring and robot specifications.',
    ],
    coordinator: ['Vansh', '7082169415'],
    rulebook: '/rulebooks/robo-sumo.pdf',
  },
  {
    id: 'build-your-web',
    name: 'Build Your Web',
    track: 'Technical',
    discipline: 'Web dev',
    day: 1,
    start: '11:00',
    end: '15:00',
    maxTeam: 4,
    fee: 300,
    prize: 5000,
    description: 'Turn a live brief into a responsive website in a four-hour web development challenge.',
    rules: [
      'Build during the four-hour event window.',
      'Enter individually or with a team of up to four.',
      'Challenge brief, permitted resources and judging criteria: [TBA].',
    ],
    coordinator: ['Aarya', '9620222861'],
  },
  {
    id: 'bug-squash',
    name: 'Bug Squash',
    track: 'Technical',
    discipline: 'Coding',
    day: 1,
    start: '14:00',
    end: '16:00',
    maxTeam: 2,
    fee: 100,
    prize: 3500,
    description: 'Trace the fault and repair the code across three increasingly tricky debugging rounds.',
    rules: [
      'Work through syntax errors, logical mistakes and complex bugs.',
      'Demonstrate an accurate fix before the round ends.',
    ],
    coordinator: ['Celina', '8088297462'],
  },
  {
    id: 'ctf',
    name: 'CTF',
    track: 'Technical',
    discipline: 'Cybersecurity',
    day: 2,
    start: '11:00',
    end: '13:00',
    maxTeam: 2,
    fee: 100,
    prize: 3000,
    description:
      'Follow a story told through digital clues. Solve puzzles and collect hidden flags before time runs out.',
    rules: [
      'Use only the challenges supplied by the event team.',
      'Submit the flags you discover to earn points.',
    ],
    coordinator: ['Vansh', '7082169415'],
  },
  {
    id: 'tech-auction',
    name: 'Tech Auction',
    track: 'Technical',
    discipline: 'Prototyping',
    day: 2,
    start: '09:00',
    end: '15:00',
    maxTeam: 4,
    fee: 200,
    prize: 4000,
    description:
      'Qualify in a quiz, bid for technologies, then turn your purchases into a working prototype.',
    rules: [
      'Clear the technical quiz to enter the auction.',
      'Build with your purchases during the three-hour prototype round.',
      'Demonstrate the result to the judges.',
    ],
    coordinator: ['Vansh', '7082169415'],
  },
  {
    id: 'save-the-egg',
    name: 'Save the Egg',
    track: 'Technical',
    discipline: 'Engineering',
    day: 2,
    start: '09:00',
    end: '12:00',
    maxTeam: 2,
    fee: 100,
    prize: 2000,
    description: 'Design a protective structure that can keep a fragile egg intact through a drop test.',
    rules: [
      'Build a protective housing for the supplied egg.',
      'Submit the structure for the official drop test.',
    ],
    coordinator: ['Jai Swaroop', '9025271959'],
  },
  {
    id: 'waste-drift',
    name: 'Waste Drift',
    track: 'Technical',
    discipline: 'Engineering',
    day: 2,
    start: '13:00',
    end: '15:00',
    maxTeam: 2,
    fee: 100,
    prize: 2000,
    description: 'Turn reclaimed materials and a balloon into a car that rolls farther than its rivals.',
    rules: [
      'Use the assigned base material and finish the build in one hour.',
      'Propel the car with a balloon; motors and batteries are not allowed.',
      'The farther-travelling car advances in each knockout race.',
    ],
    coordinator: ['Jai Swaroop', '9025271959'],
  },
  {
    id: 'bgmi',
    name: 'BGMI',
    track: 'E-Games',
    discipline: 'Esports',
    day: 1,
    start: '09:00',
    end: '16:00',
    maxTeam: 4,
    fee: 200,
    prize: 4000,
    description: 'Coordinate your squad in competitive matches, on campus or online.',
    rules: [
      'Earn points for placements and eliminations.',
      'Qualify through the group stage to reach the finals.',
    ],
    coordinator: ['Jayesh', '8197725051'],
  },
  {
    id: 'valorant',
    name: 'Valorant',
    track: 'E-Games',
    discipline: 'Esports',
    day: 1,
    start: '09:00',
    end: '17:00',
    maxTeam: 5,
    fee: 250,
    prize: 5000,
    description: 'Enter the Valorant arena with your squad for a day of tactical team play.',
    rules: ['Register a roster within the listed team size.', 'Map pool and tournament format: [TBA].'],
    coordinator: ['Chirag', '8810333909'],
  },
  {
    id: 'clash-royale',
    name: 'Clash Royale',
    track: 'E-Games',
    discipline: 'Strategy',
    day: 1,
    start: '11:00',
    end: '13:00',
    maxTeam: 1,
    fee: 50,
    prize: 2000,
    description: 'Build a deck and time each play in a series of one-on-one knockout battles.',
    rules: ['Play friendly battles with equal card levels.', 'Win your knockout match to advance.'],
    coordinator: ['Saumil Dixit', '8957593163'],
  },
  {
    id: 'free-fire',
    name: 'Free Fire',
    track: 'E-Games',
    discipline: 'Esports',
    day: 2,
    start: '09:00',
    end: '16:00',
    maxTeam: 4,
    fee: 200,
    prize: 4000,
    description: 'Take your squad through group matches and finals, online or on campus.',
    rules: ['Play with your registered squad.', 'Match placements and eliminations contribute to the score.'],
    coordinator: ['Saumil', '8957593163'],
  },
  {
    id: 'fifa',
    name: 'FIFA',
    track: 'E-Games',
    discipline: 'Sports',
    day: 2,
    start: '11:00',
    end: '14:00',
    maxTeam: 1,
    fee: 50,
    prize: 2000,
    description: 'Choose your club and play for a place in the knockouts in a campus console tournament.',
    rules: [
      'Play one-on-one with an official team.',
      'Advance from the league stage to the knockout bracket.',
    ],
    coordinator: ['Saumil', '8957593163'],
  },
  {
    id: 'minecraft',
    name: 'Minecraft',
    track: 'E-Games',
    discipline: 'Duels',
    day: 2,
    start: '09:00',
    end: '12:00',
    maxTeam: 1,
    fee: 50,
    prize: 2000,
    description: 'Meet your opponent in a Java Edition duel, either remotely or on campus.',
    rules: ['Compete one-on-one in Minecraft Java Edition.', 'Win a best-of-three duel to progress.'],
    coordinator: ['Saumil', '8957593163'],
  },
  {
    id: 'chess',
    name: 'Chess',
    track: 'E-Games',
    discipline: 'Strategy',
    day: 2,
    start: '12:00',
    end: '14:00',
    maxTeam: 1,
    fee: 50,
    prize: 2000,
    description: 'Play rapid chess on Lichess using campus lab computers. Each player has ten minutes.',
    rules: ['Play individually on the provided lab machines.', 'Round pairings are based on score.'],
    coordinator: ['Saumil', '8957593163'],
  },
  {
    id: 'moneyball',
    name: 'Football Auction (Moneyball)',
    track: 'Auxiliary',
    discipline: 'Auction',
    day: 1,
    start: '11:00',
    end: '16:00',
    maxTeam: 4,
    fee: 200,
    prize: 6000,
    description: 'Bid for footballers, pick a formation and watch your squad compete in simulated matches.',
    rules: [
      'Qualify through the quiz before bidding for players.',
      'Select a formation for the EA SPORTS FC simulation.',
      'Use the transfer market before the knockout stage.',
    ],
    coordinator: ['Saumil', '8957593163'],
  },
  {
    id: 'ipl-auction',
    name: 'IPL Auction',
    track: 'Auxiliary',
    discipline: 'Auction',
    day: 2,
    start: '09:00',
    end: '15:00',
    maxTeam: 5,
    fee: 300,
    prize: 5000,
    description: 'Read the auction room and assemble a balanced cricket squad within your budget.',
    rules: [
      'Bid for players within the assigned budget.',
      'Balance player roles when assembling your final squad.',
    ],
    coordinator: ['Rohan KB', '7619115586'],
  },
  {
    id: 'treasure-hunt',
    name: 'Treasure Hunt',
    track: 'Auxiliary',
    discipline: 'Puzzles',
    day: 1,
    start: '12:00',
    end: '17:00',
    maxTeam: 3,
    fee: 100,
    prize: 2500,
    description: 'Follow a trail of riddles across campus and piece together the route to the treasure.',
    rules: ['Work together to solve the clues in sequence.', 'Follow each discovery to the next checkpoint.'],
    coordinator: ['Jai Swaroop', '9025271959'],
  },
].map((event) => ({ minTeam: 1, status: 'Sold Out', venue: tba, desk: eventDesk[event.id] || [], ...event }))

export const eventById = Object.fromEntries(events.map((event) => [event.id, event]))
export const featured = ['robo-race', 'build-your-web', 'robo-sumo', 'code-battle'].map((id) => eventById[id])
export const money = (amount) => (amount == null ? tba : `₹${amount.toLocaleString('en-IN')}`)
export const teamLabel = (event) => (event.maxTeam === 1 ? 'Solo' : `${event.minTeam}–${event.maxTeam}`)
export function clock(time) {
  const [hour, minute] = time.split(':').map(Number)
  return `${String(hour % 12 || 12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}
export const dayLabel = (day) => `Day ${day} · ${day + 8} Dec`
export const timing = (event) => `${event.day + 8} Dec · ${clock(event.start)}–${clock(event.end)} IST`
export function matchesEvent(event, query, includeTime = false) {
  const parts = [event.name, event.track, event.discipline, event.description]
  if (includeTime) {
    const day = query.match(/\bday\s*([12])\b/i)
    const date = query.match(/\b(?:dec(?:ember)?\s+0?(9|10)|0?(9|10)\s+dec(?:ember)?)\b/i)
    if (day && Number(day[1]) !== event.day) return false
    if (date && Number(date[1] || date[2]) !== event.day + 8) return false
    if (day) query = query.replace(day[0], ' ')
    if (date) query = query.replace(date[0], ' ')
    const endpoints = [clock(event.start), clock(event.end)]
    for (const [match, hour, minute = '00', half] of query.matchAll(
      /\b(\d{1,2})(?::(\d{2}))?\s*([ap]m)\b/gi
    )) {
      if (!endpoints.includes(`${hour.padStart(2, '0')}:${minute} ${half.toUpperCase()}`)) return false
      query = query.replace(match, ' ')
    }
    query = query.replace(/\bdecember\b/gi, 'Dec')
    parts.push(dayLabel(event.day), timing(event), event.start, event.end, 'schedule')
  }
  const text = parts.join(' ').toLowerCase()
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) => text.includes(word))
}
