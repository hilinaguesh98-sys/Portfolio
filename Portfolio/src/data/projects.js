import addisEatsHero from '../assets/addis-eats-hero.png'
import rentSpaceHero from '../assets/rent-space-hero.png'
import shaggerWheelsHero from '../assets/shagger-wheels-hero.png'
import siraHubHero from '../assets/sira-hub-hero.png'

const projects = [
  {
    name: 'Addis Eats',
    slug: 'addis-eats',
    description:
      'A food-delivery platform for discovering local dishes, managing orders, and tracking deliveries, with kitchen tools and analytics for restaurant staff.',
    details:
      'Addis Eats helps customers explore local dishes, save favorite meals, manage orders, and follow deliveries. Restaurant staff get a dedicated kitchen management system and an analytics dashboard for orders and revenue.',
    purpose:
      'Make local food delivery easier for customers while giving restaurant staff tools to manage orders and monitor performance.',
    features: [
      'Browse, search, and explore dishes by category.',
      'Save favorite meals, manage a cart, and place orders through checkout with server-side validation.',
      'View, sort, filter, and export order history as CSV.',
      'Follow order status changes through real-time updates.',
      'Give restaurant staff a protected kitchen interface for updating order statuses.',
      'Show staff revenue by neighborhood and seven-day order summaries.',
    ],
    technicalHighlights:
      'Role-based customer and staff access, protected routes, server-side order validation, and customer-specific order records. Dashboard data is presented with accessible HTML tables and charts.',
    developmentNote:
      'Orders currently use temporary in-memory storage rather than a persistent database. This is a functional demonstration, not yet a production-ready ordering system.',
    technologies: [
      'JavaScript',
      'Next.js App Router',
      'React',
      'HTTP-only session cookies',
      'Server-Sent Events',
      'OpenStreetMap',
      'CSV export',
    ],
    githubUrl:
      'https://github.com/hilinaguesh98-sys/Addis_Eats_next.js_project.git',
    liveDemoUrl: 'https://addis-eats-next-js-project-gold.vercel.app/',
    heroImage: addisEatsHero,
  },
  {
    name: 'Rent Space',
    slug: 'rent-space',
    description:
      'A rental-home platform for finding properties in Addis Ababa, saving favorites, and contacting landlords about viewings.',
    details:
      'RentSpace helps renters discover homes, explore detailed listings, save favorites, and contact landlords to arrange viewings. Landlords can manage their listings and review inquiries, while administrators manage property approvals.',
    purpose:
      'Make it easier to find rental homes in Addis Ababa and connect renters with landlords.',
    features: [
      'Browse properties and search by location, title, or description.',
      'Filter listings by neighborhood and property type.',
      'View listing images, rent, rooms, descriptions, and landlord information.',
      'Save properties as favorites.',
      'Send landlords contact details and viewing inquiries.',
      'Let landlords manage listings and review renter inquiries.',
      'Provide renter and landlord accounts, plus an admin dashboard to review, feature, and manage listings.',
      'Switch between light and dark themes.',
    ],
    technicalHighlights:
      'A centralized browser-storage system shares data across pages. Property cards link to detail pages and landlord profiles using URL parameters, while JavaScript renders listings and applies search and filters.',
    developmentNote:
      'RentSpace is a frontend prototype without a backend database or secure authentication. Accounts, listings, and inquiries are stored locally in the browser.',
    technologies: [
      'HTML5',
      'CSS3',
      'Vanilla JavaScript',
      'JSON',
      'LocalStorage',
      'SessionStorage',
    ],
    githubUrl: 'https://github.com/hilinaguesh98-sys/RentSpace.git',
    liveDemoUrl: 'https://rentspace-five.vercel.app/',
    heroImage: rentSpaceHero,
  },
  {
    name: 'Shagger Wheels',
    slug: 'shagger-wheels',
    description:
      'A peer-to-peer car rental marketplace for Addis Ababa, connecting renters with vehicle owners.',
    details:
      'Shagger Wheels connects people looking to rent cars with owners who want to make their vehicles available. Renters, owners, and administrators each have tools for managing listings, bookings, and rental activities.',
    purpose:
      'Support car rentals in Addis Ababa with separate experiences for renters, vehicle owners, and administrators.',
    features: [
      'Browse vehicles and filter by location, price, transmission, seats, and availability.',
      'Request trips, share contact information, and manage bookings.',
      'Create and manage vehicle listings as an owner.',
      'Review booking requests, availability, earnings, and reviews in the owner dashboard.',
      'Track booking progress through a map-based interface.',
      'Allow eligible renters to review completed bookings.',
      'Provide admin tools for listings, users, bookings, disputes, and reports.',
      'Export booking and management records as CSV.',
    ],
    technicalHighlights:
      'Role-based dashboards and permissions support renters, owners, and administrators. The application includes booking-overlap checks, booking status transitions, vehicle availability management, simulated trip tracking, and workflows for each role.',
    developmentNote:
      'The current version uses seeded demonstration data and temporary in-memory storage. Payments are simulated, and maps do not provide live GPS tracking.',
    technologies: [
      'Next.js 16',
      'React 19',
      'JavaScript',
      'CSS',
      'SWR',
      'Leaflet',
      'OpenStreetMap',
      'OSRM',
    ],
    githubUrl: 'https://github.com/hilinaguesh98-sys/shagger-wheels.git',
    liveDemoUrl: 'https://shagger-wheels-8kza.vercel.app/',
    heroImage: shaggerWheelsHero,
  },
  {
    name: 'Sira Hub',
    slug: 'sira-hub',
    description:
      'An Ethiopian student skill-to-opportunity platform connecting students, universities, and companies.',
    details:
      'SiraHub helps students demonstrate practical abilities through skill challenges, verified skills, and project portfolios, then discover internships and junior jobs. It connects students with companies and university career offices.',
    purpose:
      'Help students show what they can build, develop and verify skills, and find relevant career opportunities.',
    features: [
      'Build student profiles with education, skills, projects, certificates, and experience.',
      'Demonstrate skills through practical challenges created by companies.',
      'Showcase projects with descriptions, technologies, repositories, and live demos.',
      'Discover internships and junior jobs across remote, hybrid, and on-site roles.',
      'Match opportunities to verified student skills.',
      'Track applications through review, shortlist, interview, and decision stages.',
      'Give companies tools to publish opportunities, create challenges, and discover candidates.',
      'Give university career offices insight into applications, placements, popular skills, and skill gaps.',
      'Search across students, companies, projects, skills, and opportunities.',
    ],
    technicalHighlights:
      'The platform supports student, company, and university workflows with reusable dashboards, profiles, cards, modals, and progress components. Its skill journey moves from learning and practice through challenges, verified skills, portfolios, and job applications.',
    developmentNote:
      'SiraHub is designed to be API- and database-ready for future backend services, persistent storage, and authentication integration.',
    technologies: [
      'Next.js',
      'React',
      'JavaScript',
      'JSX',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/hilinaguesh98-sys/SiraHub-project.git',
    liveDemoUrl: 'https://sira-hub-project.vercel.app/',
    heroImage: siraHubHero,
  },
]

export default projects
