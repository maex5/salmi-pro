export interface Award {
  title: string;
  company: string;
  year: string;
  description: string;
  logo?: string;
  bgColor?: string;
  links?: { text: string; url: string }[];
  buzzwords?: string[];
}

export const awards: Award[] = [
  {
    title: 'Top 8 - Red Bull Tetris® National Final',
    company: 'Red Bull',
    year: '2025',
    description: 'Reached the top 8 in the Finnish national final of Red Bull Tetris.',
    bgColor: '#1f2937'
  },
  {
    title: 'Schibsted Sales Awards nomination 2019',
    company: 'Tori.fi / Schibsted',
    year: '2019',
    description: 'I planned and built a new type of advertising solution to support Tori, Tori users and Tori advertisers. The product was nominated for "Performance of the year" and presented to the whole Schibsted.',
    logo: '/tori.png',
    bgColor: '#ffffff',
    buzzwords: ['Ad Tech', 'Performance Marketing', 'Performance Optimization', 'Ad Monetization', 'Revenue Growth']
  },
  {
    title: '#3 - Third place in Hack the Construction Industry Productivity',
    company: 'Ultrahack',
    year: '2017',
    description: 'We made an app that digitally signs documents with the help of a QR-code reader and SignSpace. The track was organized by SignSpace, KIRA-digi and Tilaajavastuu. More info about Ultrahack.',
    logo: '/ultrahack.png',
    bgColor: '#000000',
    links: [
      { text: 'SignSpace', url: 'https://signspace.fi/' },
      { text: 'Tilaajavastuu', url: 'https://www.tilaajavastuu.fi/en/' },
      { text: 'Ultrahack', url: 'http://www.ultrahack.org/' }
    ],
    buzzwords: ['Digital Transformation', 'API Integration', 'UI/UX']
  },
  {
    title: '#1 - First place in Qvik speed coding challenge',
    company: 'Slush',
    year: '2016',
    description: 'An algorithm based puzzle where you had to use JS-commands to solve a maze.',
    logo: '/slush.png',
    bgColor: '#ffffff',
    links: [{ text: 'Qvik', url: 'http://qvik.fi' }],
    buzzwords: ['JavaScript', 'Automation', 'Technical Integration']
  },
  {
    title: 'Top 3 - Open track',
    company: 'Ultrahack',
    year: '2016',
    description: 'We developed further the fall detector (which won the Wellbeing Hackathon) and made an Alarm Center for the browser, phone and smartwatch. More info about Ultrahack.',
    logo: '/ultrahack.png',
    bgColor: '#000000',
    links: [
      { text: 'Ultrahack', url: 'http://www.ultrahack.org/' }
    ],
    buzzwords: ['JavaScript', 'React', 'Product Innovation', 'UI/UX', 'API Integration']
  },
  {
    title: 'Bonus prize - Finnish Patent and Registration Office (PRH)',
    company: 'Ultrahack',
    year: '2016',
    description: 'A bonus prize from PRH to help us get a patent for our fall detector.',
    logo: '/ultrahack.png',
    bgColor: '#000000',
    links: [{ text: 'PRH', url: 'https://www.prh.fi/en/' }],
    buzzwords: ['Product Innovation', 'Project Management']
  },
  {
    title: '#1 - First place',
    company: 'Wellbeing Hackathon',
    year: '2016',
    description: 'We made a Raspberry Pi + webcam solution that detects if an elderly person falls on the floor. More info about the Wellbeing Hackathon.',
    logo: '/hyvinvointi.png',
    bgColor: '#000000',
    links: [
      { text: 'Wellbeing Hackathon', url: 'http://hyvinvointihack.fi/ratkaisut-solutions-2016/' }
    ],
    buzzwords: ['AI Tools', 'JavaScript', 'Data Analytics', 'Product Innovation']
  }
];