import {ArrowDownTrayIcon, ArrowTopRightOnSquareIcon, BuildingOffice2Icon, FlagIcon, MapIcon, SparklesIcon} from '@heroicons/react/24/outline';
import {memo} from 'react';

import GithubIcon from '../components/Icon/GithubIcon';
import heroImage from '../images/dc-metro.webp';
import portfolioCLRImage from '../images/portfolio/clr-intranet.png';
import porfolioImage1 from '../images/portfolio/portfolio-1.jpg';
import portfolioSiteImage from '../images/portfolio/scottharvey-dev.jpg';
import typedPortfolioImage2 from '../images/portfolio/thumbnails/bootcamp-cars.v2.1.thumbnail.png';
import typedPortfolioImage3 from '../images/portfolio/thumbnails/bootcamp-currency-converter-and-monte-game.2.thumbnail.png';
import typedPortfolioImage4 from '../images/portfolio/thumbnails/bootcamp-current-weather.1.thumbnail.png';
import typedPortfolioImage1 from '../images/portfolio/thumbnails/bootcamp-to-do.thumbnail.png';
import profilepic0 from '../images/profilepic.nepal.1.webp';
import profilepic1 from '../images/profilepic.webp';
import testimonialImage from '../images/testimonial.webp';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TestimonialSection,
  TimelineItem,
  TypedPortfolioItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Scott Harvey - Senior Software Engineer',
  description:
    'Washington, DC senior software engineer with 20+ years in full-stack development, now focused on AI-native development, developer productivity and systems modernization.',
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Experience: 'experience',
  Education: 'education',
  Skills: 'skills',
  Stats: 'stats',
  Testimonials: 'testimonials',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: `I'm Scott Harvey.`,
  description: (
    <>
      <p className="text-xl font-semibold text-white sm:text-2xl">Senior Software Engineer</p>
      <p className="text-sm font-medium text-orange-200 [text-wrap:balance] [@media(min-width:800px)]:text-lg">
        AI-Native Development<span className="[@media(max-width:359px)]:hidden"> · </span>
        <span className="[@media(max-width:359px)]:block">Developer Productivity</span>
        <span className="hidden [@media(min-width:800px)]:inline"> · </span>
        <span className="block [@media(min-width:800px)]:inline">Systems Modernization<span className="[@media(max-width:359px)]:hidden"> · </span>
          <span className="[@media(max-width:359px)]:block">Automation</span></span>
      </p>
      <p className="max-w-2xl text-base text-white sm:text-lg">
        I’ve spent over 20 years building software that automates everyday work.{' '}
        <span className="[@media(min-width:700px)]:block">Now I’m helping engineering teams automate how that software gets built.</span>
      </p>
    </>
  ),
  actions: [
    {
      href: '/assets/resume.pdf',
      text: 'Resume',
      primary: true,
      Icon: ArrowDownTrayIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImage0Src: profilepic0,
  profileImage1Src: profilepic1,
  description: `I’m a full-stack engineer based in Washington, DC. I’ve always enjoyed finding ways to
  automate repetitive tasks and make people’s jobs a little easier.
  <br /><br />These days, that includes my own. After more than two decades in software development, I find
  myself just as interested in improving how software gets built as I am in building the software itself.
  Exploring the possibilities of AI has reinvigorated my enthusiasm for the craft.
  <br /><br />Outside of work, I enjoy cooking, playing guitar, and traveling with my partner. I’ve been
  fortunate enough to visit about 30 countries across six continents, most recently Greece!`,
  aboutItems: [
    {label: 'Location', text: 'Washington, DC', Icon: MapIcon, href: 'https://maps.app.goo.gl/AC666547e7RVKBNx9'},
    {label: 'Nationality', text: 'USA', Icon: FlagIcon, href: 'https://maps.app.goo.gl/dxWKyQukyviLakEb6'},
    {label: 'Interests', text: 'Compassion, Music, Cooking', Icon: SparklesIcon, href: ''},
    {
      label: 'Employment',
      text: 'A Multi-State Cannabis Operator',
      Icon: BuildingOffice2Icon,
      href: '',
    },
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'AI-native development',
    description: 'Claude Code skills, agent coordination, custom Model Context Protocol (MCP) servers, and code review.',
  },
  {
    name: 'Developer productivity',
    description: 'Workflow automation, reusable migration guides, automated review, and continuous integration checks.',
  },
  {
    name: 'Systems modernization',
    description: 'Incremental framework upgrades, API integration, data modeling, and staged releases.',
  },
  {
    name: 'Quality and reliability',
    description: 'Root cause analysis, independent data validation, production monitoring, and release verification.',
  },
  {
    name: 'Technical leadership',
    description: 'Mentoring developers, setting engineering standards, and helping teams adopt AI tools.',
  },
  {
    name: 'Full-stack engineering',
    description: 'TypeScript, Vue, React, React Native, C#/.NET, SQL Server, PostgreSQL, Oracle, and AWS.',
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    // TODO: replace porfolioImage1 with wireframe screenshot once created
    // Wireframe instructions: see handoff document
    title: 'Cannabis Industry — Mobile Fulfillment App',
    description:
      'React Native mobile application for an internal cannabis industry operations team. ' +
      'Supports inventory management, delivery logistics, and pack-and-pull fulfillment ' +
      'workflows. Contributed to an existing production codebase. ' +
      'UI shown as wireframes to protect employer confidentiality.',
    url: 'https://scottharvey.dev',
    image: porfolioImage1,
  },
  {
    title: 'scottharvey.dev',
    description:
      'This portfolio site — built with Next.js, TypeScript, and Tailwind CSS. ' +
      'Forked from the react-resume-template and fully customized with original ' +
      'content, structure, and styling. Deployed on AWS Amplify.',
    url: 'https://scottharvey.dev',
    image: portfolioSiteImage,
  },
  {
    title: 'CLR Intranet — Case Study',
    description:
      'Over 11 years at the Council for Logistics Research, built and maintained an ' +
      'enterprise intranet from the ground up serving CLR and US Air Force clients. ' +
      'Automated timekeeping, purchase requisitions, expense reporting, performance ' +
      'reviews, and training requests — dramatically reducing manual workload ' +
      'organization-wide. Stack: ColdFusion, JavaScript, HTML, CSS, MS SQL Server.',
    url: 'https://portfolio.scottharvey.dev',
    image: portfolioCLRImage,
  },
];

/**
 * Typed Portfolio section — drives portfolio.scottharvey.dev
 */
export const typedPortfolioItems: TypedPortfolioItem = {
  bootcampProjects: [
    {
      title: 'To-do List v2 (with Login)',
      overlayText:
        "The React app 'To-Do v1' with a RESTful Express API back-end. Express uses Mongoose to interface with MongoDB in order to save to-do items.",
      image: typedPortfolioImage1,
      demo: '',
      GitHub: 'https://github.com/dh4u/bootcamp-to-do/tree/v2',
      assignment: 'Build upon the previous to-do application by adding a login and writing the to-do items to MongoDB.',
      solution:
        "Added an Express back-end to 'To-Do v1'. Express serves as a RESTful API and uses Mongoose to interface with MongoDB in order to save to-do items.",
      features: [
        {feature: 'Provides / uses internal RESTful API'},
        {feature: 'Database storage'},
        {feature: 'Authentication (local storage)'},
        {feature: 'Session Mgmt (local storage)'},
      ],
      technology: 'MERN (MongoDB (Mongoose), Express, React, NodeJS), React Bootstrap, and React Simple Storage',
    },
    {
      title: 'Cars v2',
      overlayText:
        'A React app with a RESTful Express API for a simplified version of an inventory tracker for an automobile dealership.',
      image: typedPortfolioImage2,
      demo: '',
      GitHub: 'https://github.com/dh4u/bootcamp-cars',
      assignment: 'Create a full stack web application that uses a MongoDB collection to store cars in an inventory.',
      solution:
        'Built an Express RESTful API as the back-end for a React front-end. The API uses Mongoose to interface with MongoDB for storing car inventory.',
      features: [
        {feature: 'Provides / uses internal RESTful API'},
        {feature: 'Database storage'},
        {feature: 'List / Drilldown interface'},
        {feature: 'Bulk Editing'},
      ],
      technology: 'MERN (MongoDB (Mongoose), Express, React, NodeJS) and React Bootstrap',
    },
    {
      title: 'Currency Converter / Three Card Monte',
      overlayText:
        'A React app that allows the user to choose between a currency converter and a Three-card Monte game.',
      image: typedPortfolioImage3,
      demo: '',
      GitHub: 'https://github.com/dh4u/bootcamp-currency-converter-and-monte-game',
      assignment:
        'Create an app that allows the user to choose between a currency converter and a Three-card Monte game.',
      solution: 'Used create-react-app to bootstrap a React app. Exchange rates are fetched from apilayer.com.',
      features: [
        {feature: 'Uses RESTful API'},
        {feature: 'Custom feedback for winning / losing streaks'},
        {feature: 'Bootstrap-React Animation'},
        {feature: 'Routing'},
        {feature: 'State Management'},
        {feature: 'Events'},
      ],
      technology: 'React and React Bootstrap',
    },
    {
      title: 'Current Weather',
      overlayText: "A React app that displays the current weather in the city of the user's choice.",
      image: typedPortfolioImage4,
      demo: 'https://dh4u-bootcamp-current-weather.herokuapp.com',
      GitHub: 'https://github.com/dh4u/bootcamp-current-weather',
      assignment: 'Create a React app that will display the weather in a city of the user\u2019s choice.',
      solution: 'Used create-react-app to bootstrap a React app that displays weather from OpenWeatherMap API.',
      features: [
        {feature: 'Uses APIs to autosuggest cities and get weather'},
        {feature: 'State Management'},
        {feature: 'Events'},
      ],
      technology: 'React and React Bootstrap',
    },
  ],
  paidProjects: [],
};

/**
 * Resume section
 */
export const education: TimelineItem[] = [
  {
    date: 'July 2020',
    location: 'HyperionDev',
    url: 'https://www.hyperiondev.com/',
    title: 'Full Stack Web Developer Certificate',
  },
  {
    date: '2008',
    location: 'Adobe Inc.',
    url: '',
    title: 'Adobe Certified Expert in ColdFusion',
  },
  {
    date: 'Summer 2007',
    location: 'Corcoran College of Art and Design',
    url: '',
    title: 'Introduction to Graphic Design',
  },
  {
    date: '2005',
    location: 'Project Management Institute',
    url: '',
    title: 'Hands-on IT Project Management',
  },
  {
    date: '1992 – 1995',
    location: 'Coursework toward a degree',
    url: '',
    title: 'Carnegie Mellon University',
  },
];

const ProjectLink = memo(function ProjectLink({href, name}: {href: string; name: string}) {
  return (
    <a
      className="text-neutral-700 underline-offset-4 hover:underline hover:decoration-orange-500 focus-visible:underline"
      href={href}
      rel="noopener noreferrer"
      target="_blank">
      {name}.
      <ArrowTopRightOnSquareIcon aria-hidden="true" className="ml-1 inline-block h-4 w-4 align-text-top text-orange-500" />
    </a>
  );
});

export const experience: TimelineItem[] = [
  {
    date: 'July 2021 – Present',
    location: 'A Multi-State Cannabis Operator',
    url: '',
    title: 'Senior Software Engineer',
    content: (
      <div className="space-y-4 text-left">
        <p>
          When people ask me what I do for a living, I like to tell them I sell weed. The reactions never get old.
        </p>
        <p>
          I build web and mobile applications for cultivation, inventory, fulfillment, and delivery using TypeScript,
          Vue, React Native, C#/.NET, and PostgreSQL.
        </p>
        <p>
          Claude Code has fundamentally changed how I develop software. I use it from the first conversations about
          what we need to build through the first 36 hours after a deployment.
        </p>
        <ul className="list-disc space-y-3 pl-5 marker:text-orange-500">
          <li>
            <strong>Cultivation planning.</strong> I led front-end development of an in-house planner that eliminated the need for per-facility licensing fees. The cultivation team uses it to plan growing cycles, track growth phases, manage canopy space, and compare harvest yields across cultivars. One facility uses it today, and the cultivation manager wants to expand to a second.
          </li>
          <li>
            <strong>AI-native development.</strong> I worked with the cultivation team to turn their planning spreadsheet into a specification. Claude Code generated the entire front end under my direction, and I reviewed the changes for accuracy and consistency before opening the pull request.
          </li>
          <li>
            <strong>Systems modernization.</strong> I led the Vue 3 migration of eight application modules and a shared library. Seven of the eight modules now use a reusable data grid I developed. A teammate used the migration skill I wrote to modernize another module.
          </li>
          <li>
            <strong>Developer productivity.</strong> I built reusable Claude Code skills for daily standups, Vue migrations, and pull requests. My standup workflow cross-references GitHub activity with Jira tickets to summarize what shipped and update the corresponding tickets. I’ve shared the standup and migration skills with teammates.
          </li>
          <li>
            <strong>AI reporting.</strong> I redesigned a reporting system so tested tools calculate the figures and determine chart formats, while the language model explains the results. I established a standard for verifying key totals against independent SQL queries.
          </li>
          <li>
            <strong>AI integration.</strong> I built a read-only Model Context Protocol (MCP) server that connects Claude to an existing GraphQL API. I limited the available queries to the operational questions we needed to answer.
          </li>
          <li>
            <strong>Automated testing and code review.</strong> I use Claude Code to write unit and integration tests, review code, and compare application behavior before and after changes in the browser.
          </li>
          <li>
            <strong>Production monitoring.</strong> I built a post-deployment workflow that uses Claude Code to run smoke tests, monitor Sentry for regressions over 36 hours, and summarize the results.
          </li>
        </ul>
      </div>
    ),
  },
  {
    date: '2019 – 2021',
    location: 'Multiple clients',
    url: '',
    title: 'Freelance Web & Database Developer',
    content: (
      <div className="space-y-5">
        <div className="space-y-2">
          <h4 className="flex items-center gap-x-2">
            <a className="link min-w-0 text-sm font-medium italic" href="https://ethicode.org/" rel="noopener noreferrer" target="_blank">
              Ethicode
            </a>
            <span aria-hidden="true">•</span>
            <span className="shrink-0 text-sm font-normal">2020 – 2021</span>
          </h4>
          <ul className="list-disc space-y-3 pl-5 marker:text-orange-500">
            <li>
              <strong>
                <ProjectLink href="https://foodprintcalculator.com/" name="FOOD·E" />
              </strong>{' '}
              I built features for a meal impact calculator using Next.js and MongoDB, including tools to edit and
              remove ingredients.
            </li>
            <li>
              <strong>
                <ProjectLink href="https://www.ethicode.org" name="Ethicode website" />
              </strong>{' '}
              I migrated the site from Vue to Next.js and maintained it after the move.
            </li>
          </ul>
        </div>
        <div className="space-y-2">
          <h4 className="flex items-center gap-x-2">
            <a className="link min-w-0 text-sm font-medium italic" href="https://goodbeast.com/" rel="noopener noreferrer" target="_blank">
              Autonomy Coop (now Goodbeast)
            </a>
            <span aria-hidden="true">•</span>
            <span className="shrink-0 text-sm font-normal">2020 – 2021</span>
          </h4>
          <ul className="list-disc space-y-3 pl-5 marker:text-orange-500">
            <li>
              <strong>
                <ProjectLink href="https://www.crankyuncle.com" name="Cranky Uncle" />
              </strong>{' '}
              I built interactive quiz components for the mobile app using Vue, HTML, and CSS.
            </li>
            <li>
              <strong>
                <ProjectLink href="https://rogueorigin.com/" name="Rogue Origin" />
              </strong>{' '}
              I developed responsive web pages and marketing emails.
            </li>
            <li>
              <strong>
                <ProjectLink href="https://www.socialsolutions.biz/" name="Social Solutions" />
              </strong>{' '}
              I maintained the website and fixed bugs.
            </li>
          </ul>
        </div>
        <div className="space-y-2">
          <h4 className="flex items-center gap-x-2">
            <a className="link min-w-0 text-sm font-medium italic" href="https://www.agencyq.com/" rel="noopener noreferrer" target="_blank">
              Agency Q
            </a>
            <span aria-hidden="true">•</span>
            <span className="shrink-0 text-sm font-normal">2019 – 2020</span>
          </h4>
          <ul className="list-disc space-y-3 pl-5 marker:text-orange-500">
            <li>
              <strong>
                <ProjectLink href="https://www.agencyq.com/" name="agencyQ.com" />
              </strong>{' '}
              I built responsive HubSpot CMS modules with JavaScript, HTML, and CSS.
            </li>
            <li>
              <strong>Email campaigns.</strong> I created HTML email templates in Salesforce Pardot.
            </li>
          </ul>
        </div>
        <div className="space-y-2">
          <h4 className="flex items-center gap-x-2">
            <a className="link min-w-0 text-sm font-medium italic" href="https://www.nobletechinc.com/" rel="noopener noreferrer" target="_blank">
              Nobel Technologies, Inc
            </a>
            <span aria-hidden="true">•</span>
            <span className="shrink-0 text-sm font-normal">2019 – 2020</span>
          </h4>
          <ul className="list-disc space-y-3 pl-5 marker:text-orange-500">
            <li>
              <strong>
                <ProjectLink href="https://www.workersrights.org/" name="Workers Rights Consortium" />
              </strong>{' '}
              I managed SQL Server backups, loaded and validated data, and wrote reports.
            </li>
            <li>
              <strong>Database development.</strong> I helped design data models, write stored procedures, and support
              application interfaces.
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    date: '2016 – 2018',
    location: 'Association of American Medical Colleges',
    url: '',
    title: 'Senior Software Engineer',
    content: (
      <ul className="list-disc space-y-3 pl-5 marker:text-orange-500">
        <li>
          <strong>Medical education surveys.</strong> I used ColdFusion, JavaScript, and Oracle to develop survey and
          reporting tools for medical schools, faculty, and students, including GME Track and the Faculty Salary Survey.
        </li>
        <li>
          <strong>Custom reporting.</strong> I created reports tailored to individual clients’ needs.
        </li>
      </ul>
    ),
  },
  {
    date: '2015 – 2016',
    location: 'STSI (now Pluribus Digital)',
    url: 'https://pluribusdigital.com/',
    title: 'Senior Software Developer',
    content: (
      <ul className="list-disc space-y-3 pl-5 marker:text-orange-500">
        <li>
          <strong>Federal background investigations.</strong> I maintained the EPA’s Personnel Security System using
          ColdFusion, JavaScript, and Oracle. I analyzed, tested, and deployed more than 40 production changes.
        </li>
      </ul>
    ),
  },
  {
    date: '2003 – 2014',
    location: 'Council for Logistics Research',
    url: '',
    title: 'Senior Web Developer',
    content: (
      <ul className="list-disc space-y-3 pl-5 marker:text-orange-500">
        <li>
          <strong>Enterprise intranet.</strong> Over 11 years at CLR, I built and maintained The Eye, an intranet that
          brought purchasing, expense reporting, and time tracking together using ColdFusion, JavaScript, and SQL Server.
        </li>
        <li>
          <strong>Government contracting.</strong> I designed and built a custom electronic timekeeping system that
          replaced daily paper timesheets and received sign-off from a Defense Contract Audit Agency auditor.
        </li>
        <li>
          <strong>Technical leadership.</strong> I managed and mentored junior developers and established coding
          standards for the team.
        </li>
      </ul>
    ),
  },
];

/**
 * Testimonial section
 */
export const testimonial: TestimonialSection = {
  imageSrc: testimonialImage,
  testimonials: [
    {
      name: 'John Doe',
      text: 'Use this as an opportunity to promote what it is like to work with you. High value testimonials include ones from current or past co-workers, managers, or from happy clients.',
      image: 'https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/169.jpg',
    },
    {
      name: 'Jane Doe',
      text: 'Here you should write some nice things that someone has said about you. Encourage them to be specific and include important details (notes about a project you were on together, impressive quality produced, etc).',
      image: 'https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/14.jpg',
    },
    {
      name: 'Someone else',
      text: 'Add several of these, and keep them as fresh as possible, but be sure to focus on quality testimonials with strong highlights of your skills/work ethic.',
      image: 'https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/69.jpg',
    },
  ],
};

/**
 * Contact section
 */
export const contact: ContactSection = {
  headerText: 'Let’s talk',
  description: (
    <>
      <span className="block">Have a project or opportunity in mind?</span>
      <span className="block">Curious about AI-assisted development?</span>
    </>
  ),
  items: [
    {
      type: ContactType.Email,
      text: 'scott.harvey@outlook.com',
      href: 'mailto:scott.harvey@outlook.com',
    },
    {
      type: ContactType.Location,
      text: 'Washington, DC USA',
      href: 'https://www.google.com/maps/place/Washington,+DC/@38.8937545,-77.014576,12z',
    },
    {
      type: ContactType.Github,
      text: 'dh4u',
      href: 'https://github.com/dh4u',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [{label: 'GitHub', Icon: GithubIcon, href: 'https://github.com/dh4u'}];
