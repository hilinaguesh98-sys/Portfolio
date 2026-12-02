import addisEatsHero from '../assets/addis-eats-hero.png'
import rentSpaceHero from '../assets/rent-space-hero.png'
import shaggerWheelsHero from '../assets/shagger-wheels-hero.png'
import siraHubHero from '../assets/sira-hub-hero.png'

const projects = [
  {
    name: 'Addis Eats',
    slug: 'addis-eats',
    description: 'A food ordering and delivery application.',
    details: 'A food ordering and delivery application built with Next.js.',
    purpose: 'Enable customers to order food for delivery.',
    technologies: ['Next.js'],
    githubUrl:
      'https://github.com/hilinaguesh98-sys/Addis_Eats_next.js_project.git',
    liveDemoUrl: 'https://addis-eats-next-js-project-gold.vercel.app/',
    heroImage: addisEatsHero,
  },
  {
    name: 'Rent Space',
    slug: 'rent-space',
    description: 'A platform connecting renters with landlords.',
    details: 'A platform connecting renters with landlords.',
    purpose: 'Connect renters with landlords.',
    technologies: ['React.js'],
    githubUrl: 'https://github.com/hilinaguesh98-sys/RentSpace.git',
    liveDemoUrl: 'https://rentspace-five.vercel.app/',
    heroImage: rentSpaceHero,
  },
  {
    name: 'Shagger Wheels',
    slug: 'shagger-wheels',
    description: 'Connects people who want to rent cars with car owners.',
    details:
      'A platform connecting people who want to rent cars with car owners.',
    purpose: 'Connect people looking to rent cars with car owners.',
    technologies: [],
    githubUrl: 'https://github.com/hilinaguesh98-sys/shagger-wheels.git',
    liveDemoUrl: 'https://shagger-wheels-8kza.vercel.app/',
    heroImage: shaggerWheelsHero,
  },
  {
    name: 'Sira Hub',
    slug: 'sira-hub',
    description:
      'Job and internship discovery for junior developers and people without prior experience.',
    details:
      'A job and internship discovery platform focused on junior developers and people without prior experience.',
    purpose:
      'Help junior developers and people without prior experience discover jobs and internships.',
    technologies: [],
    githubUrl: 'https://github.com/hilinaguesh98-sys/SiraHub-project.git',
    liveDemoUrl: 'https://sira-hub-project.vercel.app/',
    heroImage: siraHubHero,
  },
]

export default projects
