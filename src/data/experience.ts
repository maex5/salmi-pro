export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  technologies?: string[];
  logo: string;
  bgColor?: string;
}

// Technology color groups
const techColors = {
  // Ad Tech & Marketing
  adTech: ['Ad Tech', 'Programmatic', 'Header Bidding', 'Prebid.js', 'Ad Operations', 'Performance Marketing', 'Data Analytics', 'Revenue Growth', 'SEO', 'Digital Marketing'],
  // Development
  development: ['JavaScript', 'React', 'HTML5', 'CSS3', 'jQuery', 'Ruby on Rails', 'Web Development', 'UI/UX', 'Performance Optimization'],
  // Tools & Platforms
  tools: ['Drupal', 'Git', 'Jira', 'Scrum', 'ChatGPT', 'Copilot', 'Automation', 'Adobe Photoshop', 'Adobe After Effects'],
  // Business & Strategy
  business: ['Strategic Planning', 'Digital Transformation', 'Business Development', 'Market Strategy', 'Customer Service', 'Sales', 'Office Administration'],
  // Industry Specific
  industry: ['Automotive Industry', 'Construction', 'Photography', 'Video Editing']
};

export const experiences: ExperienceItem[] = [
  {
    title: 'Yield Manager',
    company: 'Vend (formerly Schibsted Marketplaces)',
    period: 'Jul 2026 - Present',
    description: `Vend's first Yield Manager. I grow revenue from existing advertising inventory across the Nordic marketplaces FINN, Blocket, Bytbil, Tori, Oikotie, DBA and Bilbasen.

- Find setup faults that cost revenue and get them fixed: sizes missing from the header bidding wrapper, app rendering bugs, SSPs that stopped bidding
- Benchmark our header bidding setup against other European marketplaces: identity signals, bidder roster, floors and ads.txt
- Floor prices, placement, format and package decisions, each tested against a baseline and a control, with a revert condition
- Built an AI yield workspace with agents and MCP connections to Google Ad Manager, Relevant Yield and Snowflake. Colleagues across Vend Advertising use it to answer their own yield questions`,
    technologies: ['Yield', 'GAM', 'Prebid.js', 'Header Bidding', 'SSP', 'Relevant Yield', 'A/B Testing', 'AI Agents', 'MCP', 'Claude Code', 'Snowflake'],
    logo: '/schibsted_logo.png',
    bgColor: '#ffffff'
  },
  {
    title: 'Board Member',
    company: 'Vend (formerly Schibsted Marketplaces)',
    period: 'May 2025 - Present',
    description: 'Employee-elected deputy board member.',
    technologies: ['Strategic Planning', 'Stakeholder Management'],
    logo: '/schibsted_logo.png',
    bgColor: '#ffffff'
  },
  {
    title: 'Advertising Technology Manager',
    company: 'Vend (formerly Schibsted Marketplaces)',
    period: 'May 2025 - Jul 2026',
    description: `Ad Tech Manager for Vend's Nordic marketplaces: FINN, Blocket, Bytbil, Tori, Oikotie, DBA and Bilbasen.

- Helped lead the move of four markets from Xandr Monetize to one Google Ad Manager and Prebid header bidding stack
- Rolled out and ran Google Ad Manager, Prebid.js, Relevant Yield, Adnami and AdSense for Search across markets
- Worked with product, commercial and engineering teams in four countries, and mentored teams on platform adoption`,
    technologies: ['Ad Tech', 'GAM', 'Prebid.js', 'Xandr', 'Relevant Yield', 'Adnami', 'AFS', 'Cross-functional Teams', 'Mentoring'],
    logo: '/schibsted_logo.png',
    bgColor: '#ffffff'
  },
  {
    title: 'Advertising Technology Manager',
    company: 'Schibsted Suomi',
    period: 'Oct 2020 - May 2025',
    description: `Advertising Technology Manager for Schibsted Marketplaces Finland: Tori, Oikotie, Rakentaja, Sähkövertailu and Puutarhanet. The ad stack covered data, programmatic and direct campaigns.

- Grew the role from Finland to a Nordic scope across FINN, Blocket, DBA and Bilbasen
- Ran Google Ad Manager, Xandr, AdSense for Search, Relevant Yield and Adnami
- Started the move from Xandr Monetize to Google Ad Manager and Prebid, with Finland first
- Worked with leadership on ad stack strategy and vendor choices, and used AI tools and automation to cut manual work`,
    technologies: ['Ad Tech', 'Programmatic', 'GAM', 'Xandr', 'AFS', 'Relevant Yield', 'Adnami', 'Automation', 'Technical Leadership'],
    logo: '/schibsted_logo.png',
    bgColor: '#ffffff'
  },
  {
    title: 'Board Member',
    company: 'MIX Nordic Oy',
    period: 'Dec 2018 - Present',
    description: 'Helping MIX Nordic with technology and automation to grow and become an important player in the Finnish car importing field.',
    technologies: ['Strategic Planning', 'Digital Transformation', 'Business Development', 'Market Strategy', 'Team Leadership', 'Project Management', 'Stakeholder Management'],
    logo: '/mixnordic.png',
    bgColor: '#222222'
  },
  {
    title: 'Ad Tech Specialist',
    company: 'Tori.fi, Schibsted Media Group',
    period: 'Apr 2019 - Oct 2020',
    description: 'Software developer on Tori.fi, Finland\'s biggest online marketplace, responsible for everything advertising: new and better-performing ad solutions, programmatic, data, UX, performance analysis, GDPR, integrations, and client, agency and sales meetings. Also Scrum master.',
    technologies: ['Ad Tech', 'Ad Operations', 'Performance Marketing', 'Data Analytics', 'Revenue Growth', 'Project Management', 'Scrum', 'Cross-functional Teams', 'Stakeholder Management'],
    logo: '/tori.png',
    bgColor: '#ffffff'
  },
  {
    title: 'Frontend Developer',
    company: 'Tori.fi, Schibsted Media Group',
    period: 'Feb 2017 - Mar 2019',
    description: 'Developed and optimized web applications using modern web technologies.',
    technologies: ['JavaScript', 'React', 'Web Development', 'Performance Optimization', 'UI/UX', 'Scrum'],
    logo: '/tori.png',
    bgColor: '#ffffff'
  },
  {
    title: 'Social Media Marketing Coordinator',
    company: 'Madisson Beauty Oy',
    period: 'Nov 2015 - Nov 2017',
    description: 'Administrating webpages and Facebook. Made company website with Drupal.',
    technologies: ['Digital Marketing', 'Social Media', 'SEO', 'Drupal', 'UI/UX', 'Adobe Photoshop', 'Project Management'],
    logo: '/mb.png',
    bgColor: '#d664d2'
  },
  {
    title: 'Car sales assistant / Audi Center Airport',
    company: 'VV-Auto Group Oy',
    period: 'Jun 2011 - May 2016',
    description: 'Customer service, sales and marketing.',
    technologies: ['Sales', 'Customer Service', 'Photography', 'Automotive Industry'],
    logo: '/audi.jpg',
    bgColor: '#ffffff'
  },
  {
    title: 'Software Developer Internship',
    company: 'Agoedu',
    period: 'Jan 2015 - Jun 2015',
    description: 'Developing an internal web system with Ruby on Rails. Made first version of the company website with Drupal. Video editing with Adobe After Effects.',
    technologies: ['Ruby on Rails', 'HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Drupal', 'Video Editing'],
    logo: '/agoedu.png',
    bgColor: '#00B4FE'
  },
  {
    title: 'Boat salesman/promoter',
    company: 'Astrum vene- ja autotalo',
    period: 'Feb 2013',
    description: 'Promoting different boat models. Making offers and trade offers.',
    technologies: ['Sales', 'Customer Service'],
    logo: '/astrum.png',
    bgColor: '#595959'
  },
  {
    title: 'Promoter',
    company: 'Dezoo',
    period: 'Jun 2012',
    description: 'Promoting the newest Seat models all around Finland.',
    technologies: ['Sales', 'Promotion', 'Automotive Industry'],
    logo: '/dezoo.png',
    bgColor: '#000000'
  },
  {
    title: 'Promoter',
    company: 'Dezoo',
    period: 'Dec 2011',
    description: 'Promoting Seat models.',
    technologies: ['Sales', 'Promotion', 'Automotive Industry'],
    logo: '/dezoo.png',
    bgColor: '#000000'
  },
  {
    title: 'Construction Worker',
    company: 'KMA Company',
    period: 'May 2011 - Aug 2011',
    description: 'Summerjob at a construction site.',
    technologies: ['Construction'],
    logo: '/kmac.png',
    bgColor: '#000000'
  },
  {
    title: 'Office Assistant',
    company: 'SEAT Finland / VV-Auto Group Oy',
    period: 'Jun 2007 - Aug 2010',
    description: 'Summerjob.',
    technologies: ['Office Administration', 'IT Support'],
    logo: '/seat.jpg',
    bgColor: '#ffffff'
  }
];