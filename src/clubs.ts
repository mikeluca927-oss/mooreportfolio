export type Officer = { name: string; role: string }
export type Link = { label: string; href: string }
export type Club = {
  slug: string
  name: string
  short?: string
  category: Category
  tagline: string
  overview: string[]
  focus: string[]
  meets?: string
  join: string
  membership?: string
  joinLink?: Link
  joinByEmail?: boolean
  board: Officer[]
  boardSource: string
  primary: Link
  links: Link[]
  email?: string
  internal?: string
  logo?: string
  logoBg?: string
}

export const CATEGORIES = ['Programs', 'Investment funds', 'Finance clubs', 'Fraternities', 'Real estate', 'Consulting & business'] as const
export type Category = typeof CATEGORIES[number]

const gg = (key: string) => `https://garnetgate.sa.sc.edu/organization/${key}`
const GG = 'Garnet Gate officer list, Dec 2026'

export const CLUBS: Club[] = [
  /* ---------------- Programs ---------------- */
  {
    slug: 'finance-scholars', name: 'Carolina Finance Scholars', category: 'Programs',
    tagline: 'The Moore School’s selective track for high-trajectory finance careers.',
    overview: [
      'An application-only program of about 30 students a year, run by the finance faculty. Scholars take advanced sections of the core finance courses, a January boot camp and a series of one-credit practicums in banking, risk and portfolio analysis.',
      'Placements run roughly 60% banking, 20% consulting and 10% asset management. The full directory of scholars, alumni and firm-by-firm placements lives in this site’s Finance Scholars section.',
    ],
    focus: ['Investment banking', 'Consulting', 'Asset management'],
    join: 'Applicants plan to complete the finance major coursework. Applications are reviewed in the second half of fall. Check the program page for the FINA 363 prerequisite, materials and next posted deadline.',
    membership: 'Application required',
    joinLink: { label: 'Check application details', href: 'https://sc.edu/study/colleges_schools/moore/study/finance/finance_scholars.php' },
    board: [{ name: 'Eric Powers', role: 'Academic Chair of Finance' }, { name: 'Brandon Mendez', role: 'Program contact' }],
    boardSource: 'Moore School',
    primary: { label: 'Open Finance Scholars', href: '#/finance-scholars' },
    links: [{ label: 'Official program page', href: 'https://sc.edu/study/colleges_schools/moore/study/finance/finance_scholars.php' }, { label: 'LinkedIn group', href: 'https://www.linkedin.com/groups/17769002/' }],
    email: 'financescholars@moore.sc.edu',
    internal: '#/finance-scholars',
  },
  {
    slug: 'freshman-finance-academy', name: 'Freshman Finance Academy', short: 'FFA', category: 'Programs',
    tagline: 'CFIA’s application-only cohort that gets freshmen recruiting-ready.',
    overview: [
      'Built because finance recruiting keeps moving earlier, the Academy takes a cohort of ambitious freshmen and teaches the technical and networking skills that competitive internships demand. It is the only branch of CFIA that requires an application.',
      'Members earn the Bloomberg Market Concepts and Adventis FMC certifications, build three-statement, DCF and LBO models, get paired with alumni mentors, and finish by presenting a mock sell-side pitch to finance faculty.',
    ],
    focus: ['Financial modeling', 'Recruiting prep', 'Alumni mentorship'],
    join: 'First-year students apply through CFIA at the start of fall. Check the Academy page for recruitment details.',
    membership: 'First-year applicants',
    board: [
      { name: 'Kate Sniffen', role: 'Academy Co-Chair' },
      { name: 'Ryan Fronczak', role: 'Academy Co-Chair' },
      { name: 'Dalton Kahl', role: 'Academy Advisor' },
    ],
    boardSource: 'CFIA site, Fall 2026',
    primary: { label: 'Visit the Academy page', href: 'https://www.carolinafinanceandinvestment.com/freshman-finance-academy' },
    links: [{ label: 'CFIA website', href: 'https://www.carolinafinanceandinvestment.com/' }],
    email: 'carolinafinanceandinvestment@gmail.com',
  },
  {
    slug: 'smif', name: 'Student Managed Investment Fund', short: 'SMIF', category: 'Programs',
    tagline: 'A for-credit course where students run a $2M+ portfolio.',
    overview: [
      'Running since 1999, SMIF puts students in charge of real capital, now more than $2 million under management. Students research, pitch and manage positions as cross-functional teams in the Moore School trading lab, with Bloomberg terminals and institutional-grade tools.',
      'The fund is run through the finance department in partnership with the Business Partnership Foundation. Admission is by application, and Carolina Finance Scholars get preferred access.',
    ],
    focus: ['Portfolio management', 'Equity research', 'Real capital'],
    join: 'Admission to this for-credit fund is by application. Finance Scholars receive preferred access. Check the fund site for the next class and application window.',
    membership: 'Application required',
    board: [],
    boardSource: 'Faculty-led course; student leadership is not listed publicly',
    primary: { label: 'Visit SMIF', href: 'https://www.uofscsmif.com' },
    links: [{ label: 'Moore School feature', href: 'https://sc.edu/study/colleges_schools/moore/about/press_room/news_and_announcements/2024/financebpf.php' }],
  },

  /* ---------------- Investment funds ---------------- */
  {
    slug: 'carolina-fund', name: 'The Carolina Fund', category: 'Investment funds',
    tagline: 'Undergraduate value-investing fund organized by industry group.',
    overview: [
      'Founded in 2015, the Carolina Fund gives undergraduates a realistic buy-side experience: members screen, pitch and manage equities for a student-run portfolio, with an emphasis on value investing and estimating intrinsic value.',
      'Analysts work in industry groups led by group heads and pitch ideas to the full fund. Members come from many majors and class years.',
    ],
    focus: ['Value investing', 'Stock pitches', 'Industry groups'],
    meets: 'Mondays, 7:00 pm, Moore School',
    join: 'Undergraduates from a range of majors participate. Register on Garnet Gate to receive meeting and event announcements.',
    joinLink: { label: 'Register on Garnet Gate', href: gg('thefund') },
    board: [
      { name: 'Pranav Murugesan', role: 'President' },
      { name: 'Ethan Brodman', role: 'President' },
    ],
    boardSource: GG,
    primary: { label: 'Visit the Carolina Fund', href: 'https://carolinafund.wixsite.com/thecarolinafund' },
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/carolinafund' }, { label: 'Garnet Gate', href: gg('thefund') }],
    email: 'sofund@mailbox.sc.edu',
  },
  {
    slug: 'garnet-fund', name: 'Garnet Fund', category: 'Investment funds',
    tagline: 'A $110K long/short equity and alternatives fund, founded in 2026.',
    overview: [
      'Garnet Fund launched in 2026 with $110,000 under management and 40+ undergraduate members running a long/short equity and alternatives portfolio each fall. Its stated goal is $1 million in AUM within five years.',
      'Members work through a curriculum in modeling, valuation and portfolio management, cover sectors from consumer to derivatives, and compete in investment competitions. The fund plans to put part of its returns back into scholarships.',
    ],
    focus: ['Long/short equity', 'Alternatives', 'Sector coverage'],
    join: 'The fund lists spring 2027 as its next recruitment round. The first step is a résumé and a short essay about your interest in financial markets.',
    membership: 'Application required',
    joinLink: { label: 'View recruitment details', href: 'https://www.garnetfund.org/join' },
    board: [
      { name: 'Arav Patel', role: 'President' },
      { name: 'Chase McShane', role: 'Equities Portfolio Manager' },
      { name: 'Anthony Watson', role: 'Alternatives Portfolio Manager' },
      { name: 'Cooper Johnston', role: 'Risk Manager' },
      { name: 'Sophia McCoy', role: 'Head of Operations' },
      { name: 'Sahil Agarwal', role: 'Head of Technology' },
      { name: 'Ryan Conniff', role: 'Director of Internal Development' },
      { name: 'Darya Tchavdarova', role: 'Co-Education Chair' },
      { name: 'Jackson Davis', role: 'Co-Education Chair' },
      { name: 'Julia Judkins', role: 'Director of Outreach' },
      { name: 'Sven Nielsen', role: 'Recruitment Chair' },
      { name: 'Elise Dumpert', role: 'Marketing Chair' },
      { name: 'Noah Robbins', role: 'Treasury Chair' },
    ],
    boardSource: 'Garnet Fund site, Fall 2026',
    primary: { label: 'Visit Garnet Fund', href: 'https://www.garnetfund.org/' },
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/garnetfund/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/garnet-fund/' }, { label: 'Garnet Gate', href: gg('garnetfund') }],
    email: 'garnetinvestmentfund@gmail.com',
  },
  {
    slug: 'quant-fund', name: 'Quant Fund', category: 'Investment funds',
    tagline: 'Algorithmic trading and quantitative finance.',
    overview: [
      'Quant Fund members build their own algorithms to evaluate equities and options, then put them to work in hackathons, case studies and trading competitions.',
    ],
    focus: ['Algorithmic trading', 'Options', 'Python'],
    join: 'Interested in building trading algorithms? Email the club about experience requirements and the next meeting.',
    joinByEmail: true,
    board: [{ name: 'Anisha Dasari', role: 'President' }, { name: 'Arnav Mehta', role: 'President' }],
    boardSource: GG,
    primary: { label: 'Open on Garnet Gate', href: gg('quantfund') },
    links: [],
    email: 'carolinaquantfund@gmail.com',
  },
  {
    slug: 'tamid', name: 'TAMID Group', category: 'Investment funds',
    tagline: 'Consulting, fund management and internships with Israeli companies.',
    overview: [
      'The South Carolina chapter of TAMID, a national nonprofit that connects American students with the Israeli economy. The program has three parts: a semester-long investment education track, a donor-funded fund that invests in Israeli firms, and internships with Israeli companies.',
    ],
    focus: ['Fund management', 'Consulting', 'International'],
    join: 'Email the South Carolina chapter about eligibility and the next intake for its investment education track.',
    joinByEmail: true,
    board: [
      { name: 'Drew Schwartz', role: 'President' },
      { name: 'Liya Mor Yossef', role: 'President' },
      { name: 'Benji Rush', role: 'Vice President & Treasurer' },
      { name: 'Peri Arkin', role: 'Officer' },
      { name: 'Erik Palmeri', role: 'Officer' },
    ],
    boardSource: GG,
    primary: { label: 'Visit TAMID', href: 'https://tamidgroup.org/' },
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/sctamid/' }, { label: 'Garnet Gate', href: gg('tamidgroup') }],
    email: 'southcarolina@tamidgroup.org',
  },

  /* ---------------- Finance clubs ---------------- */
  {
    slug: 'cfia', name: 'Carolina Finance & Investment Association', short: 'CFIA', category: 'Finance clubs',
    tagline: 'The Moore School’s core finance club, open to all students.',
    overview: [
      'CFIA works with Moore School faculty and alumni to prepare students for finance careers. Weekly meetings bring in speakers from banks and funds, and the club runs modeling boot camps, résumé and interview workshops, and alumni networking.',
      'CFIA also runs the Freshman Finance Academy, its application-only cohort for first-year students.',
    ],
    focus: ['Guest speakers', 'Modeling boot camps', 'Recruiting prep'],
    meets: 'Wednesdays, 7:00 pm, Moore School',
    join: 'All students can join. Complete CFIA’s membership form to join the mailing list and receive meeting updates.',
    membership: 'Open membership',
    joinLink: { label: 'Join CFIA', href: 'https://www.carolinafinanceandinvestment.com/take-action' },
    board: [
      { name: 'Ben Smith', role: 'President' },
      { name: 'Darya Tchavdarova', role: 'VP of Operations' },
      { name: 'Thomas Patterson', role: 'VP of Education' },
      { name: 'Dalton Kahl', role: 'Freshman Finance Academy Advisor' },
      { name: 'Ethan Brodman', role: 'Director of Recruitment' },
      { name: 'Julia Judkins', role: 'Director of Marketing' },
      { name: 'Gray Barnett', role: 'Director of Outreach' },
      { name: 'Kate Sniffen', role: 'Academy Co-Chair' },
      { name: 'Ryan Fronczak', role: 'Academy Co-Chair' },
    ],
    boardSource: 'CFIA site, Fall 2026',
    primary: { label: 'Visit CFIA', href: 'https://www.carolinafinanceandinvestment.com/' },
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/cfia_dmsb' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/carolina-finance-and-investment-association/' }, { label: 'Garnet Gate', href: gg('carolinafinanceandinvestmentassociation') }],
    email: 'carolinafinanceandinvestment@gmail.com',
  },
  {
    slug: 'cif', name: 'Carolina Investment Foundation', short: 'CIF', category: 'Finance clubs',
    tagline: 'Markets discussion, speakers and a student investing competition.',
    overview: [
      'CIF is a student-led finance club that hosts speakers from across the industry, shares market insights, and runs a student investment competition. Weekly meetings give members a place to build and debate their own investment strategies.',
    ],
    focus: ['Markets', 'Investing competition', 'Guest speakers'],
    meets: 'Wednesdays, 7:00–8:00 pm',
    join: 'Membership has no dues. Join on Garnet Gate, then use the club’s GroupMe for weekly updates.',
    membership: 'No dues',
    board: [
      { name: 'Tyler Munsey', role: 'President' },
      { name: 'Panos Zavos', role: 'Vice President' },
      { name: 'Emerson Matthews', role: 'Director of Finance' },
      { name: 'Ella Boorom', role: 'Director of Recruitment' },
      { name: 'Nolan Natale', role: 'Director of Recruitment' },
      { name: 'Brooke Childs', role: 'Director of Marketing' },
      { name: 'Lipika Paruchuri', role: 'Director of Member Development' },
      { name: 'Anwitha Kandula', role: 'Director of External Relations' },
    ],
    boardSource: GG,
    primary: { label: 'Open on Garnet Gate', href: gg('investment') },
    links: [{ label: 'GroupMe', href: 'https://groupme.com/join_group/109363509/CZjOIvKz' }],
    email: 'tmunsey@email.sc.edu',
  },
  {
    slug: 'gaig', name: 'Gamecock Alternative Investments Group', short: 'GAIG', category: 'Finance clubs',
    tagline: 'Private equity, credit, venture and other alternatives.',
    overview: [
      'GAIG introduces students to alternative investments, including private equity, venture capital, private credit, commodities and real estate, alongside public markets.',
      'Members go through a modeling and investing curriculum, write equity research, pitch stocks, and network with alumni. No prior investing experience is required.',
    ],
    focus: ['Private equity', 'Private credit', 'Venture capital'],
    join: 'Students can get started without investing experience. Ask the officers when the next modeling and investing cohort meets.',
    membership: 'No experience required',
    joinByEmail: true,
    board: [
      { name: 'Lorenzo Cardarelli', role: 'President' },
      { name: 'Drew Valle', role: 'Internal Chair' },
      { name: 'Gabriella Broughton', role: 'External Chair' },
    ],
    boardSource: GG,
    primary: { label: 'Follow GAIG', href: 'https://www.instagram.com/gamecockaig/' },
    links: [{ label: 'Garnet Gate', href: gg('gaig') }],
    email: 'sogaig@mailbox.sc.edu',
  },
  {
    slug: 'cows', name: 'Cocks of Wall Street', category: 'Finance clubs',
    tagline: 'A trading community for forex, options, futures and crypto.',
    overview: [
      'A club for students who actively trade. Each market (forex, options, futures, crypto) has a student division head who presents on that market and helps members build strategies. All experience levels are welcome, and key information is shared online so members can follow along remotely.',
    ],
    focus: ['Day trading', 'Options & futures', 'Crypto'],
    join: 'All trading experience levels are welcome. Join the GroupMe for meeting announcements and online discussions.',
    membership: 'All experience levels',
    board: [
      { name: 'Siddh Patel', role: 'President' },
      { name: 'Valentin Di Stefano', role: 'Vice President' },
      { name: 'Aaron McKenzie', role: 'Secretary' },
    ],
    boardSource: GG,
    primary: { label: 'Join the GroupMe', href: 'https://groupme.com/join_group/104661066/5cT61vvV' },
    links: [{ label: 'Garnet Gate', href: gg('cows') }],
  },
  {
    slug: 'gwmc', name: 'Gamecock Wealth Management Club', short: 'GWMC', category: 'Finance clubs',
    tagline: 'Practitioner-led case studies in wealth management.',
    overview: [
      'GWMC runs monthly case sessions led by working advisors. Each meeting works through a live scenario (portfolio construction, client planning, risk management or investment strategy) the way an advisory team would.',
      'Open to all USC students interested in wealth management or client-facing advisory work.',
    ],
    focus: ['Wealth management', 'Client planning', 'Case studies'],
    join: 'All USC students interested in advisory work are welcome. Check Garnet Gate for the next monthly case session.',
    membership: 'Open membership',
    board: [{ name: 'Joe Saurman', role: 'President' }],
    boardSource: GG,
    primary: { label: 'Open on Garnet Gate', href: gg('gamecock_wealth_management_club') },
    links: [],
  },
  {
    slug: 'carolina-finance-outreach', name: 'Carolina Finance Outreach', category: 'Finance clubs',
    tagline: 'Members teach personal finance in Columbia schools.',
    overview: [
      'Carolina Finance Outreach partners with local middle schools, high schools and nonprofits to lead personal finance workshops. Members also get speakers, networking events and career panels.',
    ],
    focus: ['Financial literacy', 'Community service', 'Career panels'],
    join: 'Join the club’s GroupMe to ask about the next workshop and how to volunteer to teach.',
    joinLink: { label: 'Join the GroupMe', href: 'https://groupme.com/join_group/112053419/uhUKHrm8' },
    board: [
      { name: 'Ariella Robinson', role: 'President' },
      { name: 'Socrates Clinton', role: 'Vice President' },
      { name: 'Anton Vasilevich', role: 'Treasurer' },
      { name: 'Yokheved Zimmerman', role: 'Officer' },
      { name: 'Joe Gessig', role: 'Officer' },
      { name: 'Matea Payer', role: 'Officer' },
      { name: 'Andrew Swenson', role: 'Officer' },
    ],
    boardSource: GG,
    primary: { label: 'Open on Garnet Gate', href: gg('carolinafinanceoutreach') },
    links: [{ label: 'GroupMe', href: 'https://groupme.com/join_group/112053419/uhUKHrm8' }],
    email: 'socfo@mailbox.sc.edu',
  },
  {
    slug: 'carolina-wealth-initiative', name: 'Carolina Wealth Initiative', category: 'Finance clubs',
    tagline: 'Closing the financial health gap through teaching.',
    overview: [
      'The Carolina Wealth Initiative brings personal finance education to local schools and nonprofits through workshops, guest speakers and in-person teaching.',
    ],
    focus: ['Financial literacy', 'Workshops', 'Outreach'],
    join: 'Email the organizers to ask who can volunteer and when the next school or community workshop takes place.',
    joinByEmail: true,
    board: [
      { name: 'Tyler Gossett', role: 'President' },
      { name: 'Harshil Shah', role: 'President' },
      { name: 'Alexa Garrido', role: 'Secretary' },
      { name: 'Nihal Biju', role: 'Treasurer' },
      { name: 'Emily Richards', role: 'Officer' },
    ],
    boardSource: GG,
    primary: { label: 'Open on Garnet Gate', href: gg('carolinawealthinitiative') },
    links: [],
    email: 'carolinawealthinitative@gmail.com',
  },
  {
    slug: 'ges', name: 'Gamecock Economics Society', short: 'GES', category: 'Finance clubs',
    tagline: 'Economic theory, policy and current events, discussion-style.',
    overview: [
      'GES is open to all full-time students and majors. Members discuss economic theory and current issues, mostly in seminar-style conversation, covering both the policy side and the business side of economics.',
    ],
    focus: ['Economics', 'Policy', 'Discussion'],
    join: 'Full-time students in any major can participate. Join the GroupMe to find the next discussion.',
    membership: 'All majors',
    joinLink: { label: 'Join the GroupMe', href: 'https://groupme.com/join_group/117913359/Usy8gs2J' },
    board: [
      { name: 'Morgan Joye', role: 'President' },
      { name: 'Evan Lutes', role: 'Treasurer' },
      { name: 'Grady Respess', role: 'Officer' },
    ],
    boardSource: GG,
    primary: { label: 'Follow GES', href: 'https://www.instagram.com/gamecock.economics/' },
    links: [{ label: 'GroupMe', href: 'https://groupme.com/join_group/117913359/Usy8gs2J' }, { label: 'Garnet Gate', href: gg('gamecockeconomicssociety') }],
  },

  /* ---------------- Real estate ---------------- */
  {
    slug: 'score', name: 'South Carolina Organization of Real Estate', short: 'SCORE', category: 'Real estate',
    tagline: 'The Moore School’s real estate club.',
    overview: [
      'SCORE connects students with real estate professionals and Moore School alumni through recruiter tours, case competitions, professional development and industry news. Students from every major are welcome, and there are no dues.',
    ],
    focus: ['Commercial real estate', 'Case competitions', 'Recruiter tours'],
    join: 'Students from any major can join without dues. Use the GroupMe to find the next tour, competition or meeting.',
    membership: 'All majors',
    board: [
      { name: 'Johnny Beard', role: 'President' },
      { name: 'Alex Robinson', role: 'Vice President' },
      { name: 'Lauren Kusterer', role: 'VP of Operations' },
      { name: 'Anna Race', role: 'Secretary' },
      { name: 'Lucas Sutherland', role: 'Ambassador' },
      { name: 'Dillon McKnight', role: 'Ambassador' },
    ],
    boardSource: GG,
    primary: { label: 'Join the GroupMe', href: 'https://groupme.com/join_group/98500178/1GQWe0iT' },
    links: [{ label: 'Garnet Gate', href: gg('score') }],
    email: 'score.uofsc@gmail.com',
  },
  {
    slug: 'rho-epsilon-iota', name: 'Rho Epsilon Iota', short: 'REI', category: 'Fraternities',
    tagline: 'The national professional real estate fraternity.',
    overview: [
      'REI bills itself as the country’s first professional real estate fraternity. The chapter offers speaker events, mentorship, workshops and introductions to real estate professionals across the industry.',
    ],
    focus: ['Real estate', 'Mentorship', 'Professional fraternity'],
    join: 'Ask the South Carolina chapter which students are eligible and when its next recruitment events take place.',
    joinByEmail: true,
    board: [
      { name: 'Anthony Hanes', role: 'President' },
      { name: 'Danny Grajzl', role: 'Vice President' },
      { name: 'Cooper Laitman', role: 'Secretary' },
    ],
    boardSource: GG,
    primary: { label: 'Visit REI', href: 'https://www.rhoepsiloniota.org/about' },
    links: [{ label: 'Garnet Gate', href: gg('rhoepsiloniota') }],
    email: 'rhoepsiloniotasc@gmail.com',
  },
  {
    slug: 'residential-real-estate', name: 'Residential Real Estate Club', category: 'Real estate',
    tagline: 'Careers in residential sales, brokerage and licensing.',
    overview: [
      'An introduction to the residential side of real estate: buying and selling homes, licensing, personal branding, and what agents and brokers do day to day. Open to all majors.',
    ],
    focus: ['Residential real estate', 'Licensing', 'Brokerage'],
    join: 'Students from any major are welcome. Check the Garnet Gate listing for events and membership contacts.',
    membership: 'All majors',
    board: [{ name: 'Elizabeth Jackson', role: 'President' }],
    boardSource: GG,
    primary: { label: 'Open on Garnet Gate', href: gg('residentialrealestateclub') },
    links: [],
  },
  {
    slug: 'gamma-iota-sigma', name: 'Gamma Iota Sigma', short: 'ΓΙΣ', category: 'Fraternities',
    tagline: 'Insurance, risk management and actuarial science fraternity.',
    overview: [
      'The Lambda chapter of the international insurance, risk management and actuarial fraternity. Chapter meetings, off-campus networking and conferences connect members with insurers and brokers, with the goal of placing every member in an internship or full-time role.',
    ],
    focus: ['Insurance', 'Risk management', 'Actuarial'],
    join: 'Email the Lambda chapter about membership requirements and its next meeting for students interested in insurance or risk management.',
    joinByEmail: true,
    board: [
      { name: 'Brigit Vinnacombe', role: 'President' },
      { name: 'Elena Scourtis', role: 'President' },
      { name: 'Owen Becker', role: 'Treasurer' },
      { name: 'Jaron Parker', role: 'Secretary' },
      { name: 'Annaliese Callahan', role: 'Employment & Scholarship Chair' },
      { name: 'Olivia Falvo', role: 'Marketing Chair' },
      { name: 'Alex Chagi', role: 'Recruitment Chair' },
    ],
    boardSource: GG,
    primary: { label: 'Follow ΓΙΣ', href: 'https://www.instagram.com/usc_gis/' },
    links: [{ label: 'Garnet Gate', href: gg('gis') }],
    email: 'usclambdagis@gmail.com',
  },

  /* ---------------- Consulting & business ---------------- */
  {
    slug: 'gamecock-consulting', name: 'Gamecock Consulting Club', short: 'GCC', category: 'Consulting & business',
    tagline: 'The main undergraduate pipeline into management consulting.',
    overview: [
      'GCC prepares students for consulting recruiting with behavioral and case interview prep, speakers and info sessions with firms, and client projects. Its teams have won the Wharton undergraduate case competition and an international case competition in Norway.',
    ],
    focus: ['Case interviews', 'Client projects', 'Case competitions'],
    join: 'GCC recruits by application. Check its recruitment page for the next application window and coffee chats.',
    membership: 'Application required',
    joinLink: { label: 'View GCC recruitment', href: 'https://www.gamecockconsulting.org/join' },
    board: [
      { name: 'Hanah Ciccarelli', role: 'President' },
      { name: 'Dustin King', role: 'Vice President' },
      { name: 'Elena Wassil', role: 'VP of Recruitment' },
      { name: 'Owen Brennan', role: 'VP of Recruitment' },
      { name: 'Aidan Ponasik', role: 'Treasurer' },
      { name: 'Claudia La Orden', role: 'Treasurer' },
      { name: 'Annabelle Yip', role: 'Treasurer' },
    ],
    boardSource: GG,
    primary: { label: 'Visit GCC', href: 'https://www.gamecockconsulting.org/' },
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/gamecockconsulting/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/gamecock-consulting-club' }, { label: 'Garnet Gate', href: gg('gamecockconsulting') }],
    email: 'gamecockconsulting@gmail.com',
  },
  {
    email: 'southcarolina@180dc.org',
    slug: '180dc', name: '180 Degrees Consulting', short: '180DC', category: 'Consulting & business',
    tagline: 'Pro bono consulting for nonprofits and social enterprises.',
    overview: [
      'The USC branch of the global student consultancy. Teams take on pro bono projects for nonprofits and socially driven businesses, building consulting skills on real client problems.',
    ],
    focus: ['Pro bono consulting', 'Nonprofits', 'Social impact'],
    join: 'The South Carolina branch brings together students across disciplines. Ask about the next recruitment cycle for student consultants.',
    joinByEmail: true,
    board: [
      { name: 'Harrison Cevasco', role: 'President' },
      { name: 'Hudson Garraux', role: 'Treasurer' },
      { name: 'Mark Beatriz', role: 'Vice President' },
      { name: 'Daniel Lin', role: 'Vice President' },
      { name: 'Jacob Serbin', role: 'Vice President' },
      { name: 'Kylie Park', role: 'Vice President' },
      { name: 'Shrinil Patel', role: 'Vice President' },
    ],
    boardSource: GG,
    primary: { label: 'Visit 180DC', href: 'https://www.linktr.ee/uofsc180dc' },
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/uofsc180dc/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/uofsc180dc/' }, { label: 'Garnet Gate', href: gg('180dc') }],
  },
  {
    slug: 'wibc', name: 'Women in Business Council', short: 'WIBC', category: 'Consulting & business',
    tagline: 'A professional network for women at USC.',
    overview: [
      'WIBC builds a networking community where USC women develop professional skills, meet employers and give back to the community. The Moore School’s Center for Financial Institutions has backed its finance programming.',
    ],
    focus: ['Networking', 'Professional development', 'Women in finance'],
    join: 'Email the council to ask about joining its network and attending the next professional development event.',
    joinByEmail: true,
    board: [
      { name: 'Ali Michaut', role: 'President' },
      { name: 'Sarah Grace Richardson', role: 'President' },
      { name: 'Ella Underwood', role: 'Vice President' },
      { name: 'Taylor Wolf', role: 'Chief Financial Officer' },
      { name: 'Shea Yeager', role: 'Chief Operations Officer' },
      { name: 'Casey Fitzgerald', role: 'Chief Marketing Officer' },
      { name: 'Jennifer Pantoni', role: 'Director of Outreach' },
      { name: 'Alexis Knapp', role: 'Director of Media' },
      { name: 'Lillian Ritch', role: 'Director of Recruitment & Retention' },
      { name: 'Frances Overton', role: 'Director of Membership' },
    ],
    boardSource: GG,
    primary: { label: 'Visit WIBC', href: 'http://uscwibc.com/' },
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/uscwibc/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/uofsc-women-in-business-council/' }, { label: 'Garnet Gate', href: gg('wibc') }],
    email: 'uscwibc@gmail.com',
  },
  {
    slug: 'alpha-kappa-psi', name: 'Alpha Kappa Psi', short: 'AKΨ', category: 'Fraternities',
    tagline: 'Professional business fraternity, 100+ brothers.',
    overview: [
      'USC’s chapter first arrived in 1958 and was rechartered in 2007. Open to all majors, it focuses on leadership, networking and professional skills, and its brothers place across banking, consulting and industry.',
    ],
    focus: ['Professional fraternity', 'Leadership', 'Networking'],
    join: 'Students from all majors can take part in rush. Check the chapter’s recruitment FAQ for the process and ask about the next round.',
    membership: 'All majors',
    joinLink: { label: 'Read the rush FAQ', href: 'https://www.akpsiuofsc.com/rush-faqs.html' },
    board: [
      { name: 'Grace Johnson', role: 'President' },
      { name: 'Quinn Lovette', role: 'VP of Professionalism' },
      { name: 'Charles Faletti', role: 'VP of Internal Affairs' },
      { name: 'Gavin Farbman', role: 'VP of External Affairs' },
      { name: 'Ashley Reynolds', role: 'Director of Finance' },
      { name: 'Nandini Wagle', role: 'Director of Membership' },
      { name: 'Sven Nielsen', role: 'Director of Alumni Relations' },
      { name: 'Arav Patel', role: 'Director of Risk Management' },
    ],
    boardSource: GG,
    primary: { label: 'Visit AKΨ', href: 'http://www.akpsiuofsc.com/' },
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/akpsigamecocks/' }, { label: 'Garnet Gate', href: gg('alphakappapsi') }],
    email: 'akpsipresident.by@gmail.com',
  },
  {
    slug: 'delta-sigma-pi', name: 'Delta Sigma Pi', short: 'ΔΣΠ', category: 'Fraternities',
    tagline: 'Co-ed professional business fraternity, founded at USC in 1929.',
    overview: [
      'The Beta Gamma chapter was founded on the Horseshoe in 1929. It is built on brotherhood, service and professionalism, with professional development, faculty and alumni connections, service projects and leadership roles.',
    ],
    focus: ['Professional fraternity', 'Service', 'Alumni network'],
    join: 'The chapter recruits business, economics and HRSM majors. Read the chapter FAQ for eligibility and rush details.',
    joinLink: { label: 'Read the chapter FAQ', href: 'https://www.uofscdsp.com/faq-688065.html' },
    board: [
      { name: 'Jackson Matthews', role: 'President' },
      { name: 'Jay Patel', role: 'Senior Vice President' },
      { name: 'Anna Barber', role: 'VP of Chapter Operations' },
      { name: 'Taylor Marie Reid', role: 'VP of Professional Activities' },
      { name: 'Clara Valentine', role: 'VP of Finance' },
      { name: 'William Seigler', role: 'VP of Community Service' },
      { name: 'Naeem Newton', role: 'Chancellor' },
    ],
    boardSource: GG,
    primary: { label: 'Visit ΔΣΠ', href: 'http://www.uofscdsp.com/' },
    links: [{ label: 'Garnet Gate', href: gg('dsp') }],
    email: 'chapteroperations.betagamma@gmail.com',
  },
  {
    slug: 'phi-chi-theta', name: 'Phi Chi Theta', short: 'ΦΧΘ', category: 'Fraternities',
    tagline: 'Business fraternity with close ties to Moore faculty.',
    overview: [
      'Phi Chi Theta teaches practical business skills through workshops and speakers, and puts weight on connecting members with Moore School faculty. Corporate visits and recruiting trips round out the year.',
    ],
    focus: ['Professional fraternity', 'Workshops', 'Corporate visits'],
    join: 'Contact the USC chapter to confirm eligible majors and ask about its next recruitment events.',
    joinByEmail: true,
    board: [
      { name: 'Hannah Keller', role: 'President' },
      { name: 'Casey Stone', role: 'VP, Internal' },
      { name: 'Rachel Ross', role: 'Fundraising Director' },
      { name: 'Jack Holland', role: 'Professional Development Officer' },
      { name: 'Sydney Musgrave', role: 'Alumni Officer' },
    ],
    boardSource: GG,
    primary: { label: 'Visit ΦΧΘ', href: 'https://pctgamecocks.org/' },
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/pctgamecocks/' }, { label: 'Garnet Gate', href: gg('phichitheta') }],
    email: 'uscphichitheta@gmail.com',
  },
  {
    slug: 'phi-gamma-nu', name: 'Phi Gamma Nu', short: 'ΦΓΝ', category: 'Fraternities',
    tagline: 'Professional fraternity built on real-world projects.',
    overview: [
      'Phi Gamma Nu takes members from all majors and has them apply classroom skills to real projects, with an emphasis on giving back to their communities and industries.',
    ],
    focus: ['Professional fraternity', 'Projects', 'Service'],
    join: 'Students from all majors can pursue membership. Use the USC chapter’s Garnet Gate listing to ask about local recruitment dates.',
    membership: 'All majors',
    joinLink: { label: 'Contact the USC chapter', href: gg('pgn') },
    board: [
      { name: 'Jesse Bishop', role: 'President' },
      { name: 'McKenna Kosofsky', role: 'Vice President' },
      { name: 'Kira Badhe', role: 'Vice President' },
      { name: 'Grace Leppard', role: 'Treasurer' },
      { name: 'Olivia Loreaux', role: 'Secretary' },
    ],
    boardSource: GG,
    primary: { label: 'Visit ΦΓΝ', href: 'https://www.pgnleaders.org/' },
    links: [{ label: 'Garnet Gate', href: gg('pgn') }],
  },
  {
    slug: 'sigma-omega-upsilon', name: 'Sigma Omega Upsilon', short: 'ΣΩΥ', category: 'Fraternities',
    tagline: 'USC’s international business fraternity.',
    overview: [
      'The first international business fraternity at USC. Sigma Omega Upsilon builds professional, social, cultural and philanthropic development around a global network, and pushes members to be open-minded and culturally aware.',
      'Brothers get professional development, recruiting support and a network that reaches across industries and countries.',
    ],
    focus: ['Professional fraternity', 'International business', 'Leadership'],
    meets: 'Tuesdays, 7:30 pm, Moore School',
    join: 'Students from any major can rush. Ask the USC chapter which upcoming events are open to prospective members.',
    membership: 'All majors',
    joinByEmail: true,
    board: [
      { name: 'Reagan Ward', role: 'Chief Executive Officer' },
      { name: 'Sophia Kistner', role: 'Chief Operating Officer' },
      { name: 'Nate Grabowski', role: 'Chief Financial Officer' },
      { name: 'Caden Cibellis', role: 'Chief Development Officer' },
      { name: 'Brooke Cole', role: 'Chief Communications Officer' },
      { name: 'Riley Boson', role: 'Chief Programming Officer' },
      { name: 'Erin Smith', role: 'Chief Human Resources Officer' },
    ],
    boardSource: GG,
    primary: { label: 'Visit ΣΩΥ', href: 'http://uscsou.com/' },
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/usc.sou/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/usc-sou' }, { label: 'Garnet Gate', href: gg('usc-sou') }],
    email: 'usc.sou@gmail.com',
  },
  {
    slug: 'beta-alpha-psi', name: 'Beta Alpha Psi', short: 'BAΨ', category: 'Consulting & business',
    tagline: 'Honor organization for accounting, finance and information systems.',
    overview: [
      'The Gamma Beta chapter, founded in 1965, recognizes academic and professional excellence in accounting, finance and information systems. It hosts Meet the Firms and regular meetings with firms from across the country.',
    ],
    focus: ['Accounting', 'Honor society', 'Meet the Firms'],
    join: 'The chapter has separate requirements for undergraduate accounting students and Master of Accountancy students. Check the coursework and GPA rules for your membership level.',
    membership: 'Application required',
    joinLink: { label: 'Check membership requirements', href: 'https://www.uscbetaalphapsi.com/newmembers' },
    board: [
      { name: 'Jake Buzanowski', role: 'President' },
      { name: 'Brett Markland', role: 'VP of Operations' },
      { name: 'Isabella Alvear', role: 'VP of Membership' },
      { name: 'Skylar Pargman', role: 'VP of Finance' },
      { name: 'Laura Self', role: 'Faculty Advisor' },
    ],
    boardSource: GG,
    primary: { label: 'Visit BAΨ', href: 'http://www.uscbetaalphapsi.com/' },
    links: [{ label: 'Garnet Gate', href: gg('betaalphapsi') }],
    email: 'sobapsi@mailbox.sc.edu',
  },
]

/* Club logos as published on Garnet Gate (hotlinked; replace with files in public/clubs/ to self-host). */
const CDN = 'https://se-images.campuslabs.com/clink/images/'
const LOGO_IDS: Record<string, string> = {
 "sigma-omega-upsilon": "4969eff7-274a-4b90-9031-586f7c10736d4f1b97bc-06d3-4f72-8d0a-707f5360f7ba.jpg",
 "180dc": "868b7627-03ab-4faf-b6bb-fcd6dbdf6eb22c2155a3-d6dc-4e6a-8751-e33e1b1b5cc4.PNG",
 "alpha-kappa-psi": "55e847e7-61fa-461b-ba4f-bbcc4b18c6449ef0aeb7-929b-4e94-8577-95f699292a48.png",
 "beta-alpha-psi": "9aca3dab-5b78-4e5f-855e-4aa44292b33bb87af697-08e3-4e58-8315-52ac6db4c1af.png",
 "cfia": "6c18f89f-ec11-47c6-a8dd-ce36fb6b94568278f11e-12a3-4f06-9827-75747ffa86a6.png",
 "freshman-finance-academy": "6c18f89f-ec11-47c6-a8dd-ce36fb6b94568278f11e-12a3-4f06-9827-75747ffa86a6.png",
 "carolina-finance-outreach": "5bffa19c-92ad-4e99-b1a8-e97ab4a8add9cd4246e2-4bdf-4753-854f-9abd18ccd773.png",
 "carolina-wealth-initiative": "6e713fbe-b513-42c6-9a37-2c57c948d3e9af0f5fb1-a195-4c72-94f8-087f722137e6.png",
 "cows": "2ac3aff6-3eed-4fe7-afcf-bc6ddbce131191611f95-74ed-486f-9eba-f3313d263a4f.png",
 "delta-sigma-pi": "fee58001-7f04-46db-9c85-eaf321f6e894da278208-784c-4bf7-acec-ca34ff7e7a1a.jpg",
 "gaig": "cbd9be8b-0eaa-4fb7-887c-13111493e19141211acc-cf0b-4a4d-90e0-a91819122bd8.png",
 "gwmc": "ce4a2591-c9fb-4b78-b3ee-6160db2bd70c163a9f2f-e726-4972-b02a-f6f3b8f658ab.png",
 "gamecock-consulting": "c10e4aca-9f0d-4017-8e59-5849f05fe15012b10aac-4099-4c36-99a8-03f0f0b5d777.png",
 "ges": "890aa2a6-30e2-417e-8838-9ee336ae39c5a61f9295-1009-48be-b27c-d4956b450097.png",
 "garnet-fund": "c2df39e5-bbf2-4f9e-87b6-34a8f126440a6c364e19-1a7e-4c3b-88e9-b66c3af15f74.jpg",
 "gamma-iota-sigma": "3012c3d8-c7cc-4938-933a-1ba3eece3321339f36ac-d17d-44c4-8a3c-03eaf1303996.jpg",
 "cif": "cc0c2cd0-4acc-4a73-bc39-8bfd48641fd9719287e2-4857-4a58-88a6-551b5b07c0f0.jpeg",
 "phi-gamma-nu": "0d2bf3b0-34a6-4423-8861-303c24a7ebba47bff49b-3b00-438a-a1c8-00c4f5bfc8dd.png",
 "phi-chi-theta": "53050249-93a2-483a-a691-4aea08342d5feb221293-d885-4cef-b6c6-7c77d6974568.png",
 "quant-fund": "b66d639b-fefc-42e1-803e-711f7a25768a82a8c75b-fcc4-4a1b-80b1-222f6db446fe.JPEG",
 "residential-real-estate": "087f4b8c-7e1c-46b6-9d59-5d5e2e6ca294e732719f-48ae-4727-badd-dd53c83bd21e.jpg",
 "rho-epsilon-iota": "6732a869-af36-4896-a5b4-d390547da2dbb1d8b59b-de4b-423a-864a-13610c978176.png",
 "score": "7b49e60a-4775-4af5-bea0-259929b64cacbf4589b7-1da5-44ef-93f5-e2d018dc65fa.png",
 "tamid": "70d0fbca-0d22-4e7c-a7a4-4f6ca3af5ae5cb242d62-5501-4053-be89-fc6aadc13c6a.png",
 "carolina-fund": "8b40d76a-072f-4ff4-9669-499dffccf2566ed5bacc-5ac8-4c72-8bfd-ffa21abcba8a.png",
 "wibc": "c3264f20-2ae9-4134-9fb5-b901e1d70892f83b1df4-c0d6-4ab3-b949-955debfc7114.PNG"
}
const LOCAL: Record<string, string> = { 'finance-scholars': 'clubs/finance-scholars.jpg', smif: 'clubs/smif.jpg' }
// Garnet Gate's square crop cuts off logos that are not square, so use the original file for those
const UNCROPPED = new Set(['sigma-omega-upsilon', 'carolina-fund', 'gwmc', 'delta-sigma-pi', 'rho-epsilon-iota', 'gamecock-consulting'])
for (const c of CLUBS) c.logo = LOCAL[c.slug] ?? (LOGO_IDS[c.slug] ? CDN + LOGO_IDS[c.slug] + (UNCROPPED.has(c.slug) ? '?preset=original' : '?preset=large-sq') : undefined)

/* Background colour of each logo image, sampled from its edges, so a logo can sit
   inside a padded tile with no visible seam. */
const LOGO_BG: Record<string, string> = {
  'finance-scholars': '#000', smif: '#000', 'garnet-fund': '#000', 'quant-fund': '#000', 'phi-gamma-nu': '#000',
  cows: 'rgb(5,3,4)', gaig: 'rgb(102,21,20)', 'carolina-wealth-initiative': 'rgb(67,15,19)', ges: 'rgb(144,31,33)',
  'alpha-kappa-psi': 'rgb(6,31,62)', 'delta-sigma-pi': 'rgb(47,20,13)', 'phi-chi-theta': 'rgb(183,183,183)',
}
for (const c of CLUBS) c.logoBg = LOGO_BG[c.slug] ?? '#fff'
