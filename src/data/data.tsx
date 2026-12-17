import {ArrowDownTrayIcon, ArrowTopRightOnSquareIcon, BuildingOffice2Icon, FlagIcon, MapIcon, SparklesIcon} from '@heroicons/react/24/outline';
import {memo} from 'react';

import GithubIcon from '../components/Icon/GithubIcon';
import heroImage from '../images/dc-metro.jpg';
import portfolioCLRImage from '../images/portfolio/clr-intranet.png';
import porfolioImage1 from '../images/portfolio/portfolio-1.jpg';
import portfolioSiteImage from '../images/portfolio/scottharvey-dev.jpg';
import typedPortfolioImage_calculator from '../images/portfolio/thumbnails/bootcamp-calculator.thumbnail.png';
import typedPortfolioImage_carsV1 from '../images/portfolio/thumbnails/bootcamp-cars.v1.thumbnail.png';
import typedPortfolioImage_carsV2 from '../images/portfolio/thumbnails/bootcamp-cars.v2.1.thumbnail.png';
import typedPortfolioImage_connectFour from '../images/portfolio/thumbnails/bootcamp-connect-four.thumbnail.png';
import typedPortfolioImage_currencyMonte from '../images/portfolio/thumbnails/bootcamp-currency-converter-and-monte-game.2.thumbnail.png';
import typedPortfolioImage_currentWeather from '../images/portfolio/thumbnails/bootcamp-current-weather.1.thumbnail.png';
import typedPortfolioImage_guitarStore from '../images/portfolio/thumbnails/bootcamp-guitar-store.v2.thumbnail.png';
import typedPortfolioImage_restaurantPOS from '../images/portfolio/thumbnails/bootcamp-restaurant-POS.thumbnail.png';
import typedPortfolioImage_starWars from '../images/portfolio/thumbnails/bootcamp-star-wars.2.thumbnail.png';
import typedPortfolioImage_toDo from '../images/portfolio/thumbnails/bootcamp-to-do.thumbnail.png';
import clrDashboard from '../images/portfolio/thumbnails/clr-dashboard.thumbnail.png';
import clrEmployeeReport from '../images/portfolio/thumbnails/clr-employee.data.report.thumbnail.png';
import clrExpenseReports from '../images/portfolio/thumbnails/clr-expense.reports.home.thumbnail.png';
import clrCMSHr from '../images/portfolio/thumbnails/clr-intranetCMS.hr.thumbnail.png';
import clrCMSForm from '../images/portfolio/thumbnails/clr-intranetCMS.intranet.form.thumbnail.png';
import clrCMSSupervisor from '../images/portfolio/thumbnails/clr-intranetCMS.supervisor.resources.thumbnail.png';
import clrOrgChart from '../images/portfolio/thumbnails/clr-org.chart.thumbnail.png';
import clrScheduledTasks from '../images/portfolio/thumbnails/clr-scheduled.task.manager.thumbnail.png';
import clrStaffMeeting from '../images/portfolio/thumbnails/clr-staff.meeting.admin.home.thumbnail.png';
import clrTimesheets from '../images/portfolio/thumbnails/clr-timesheet.form.thumbnail.png';
import profilepic0 from '../images/profilepic.nepal.1.jpg';
import profilepic1 from '../images/profilepic.png';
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
  title: 'Scott Harvey - Engineering Portfolio',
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
  Skills: 'skills',
  Education: 'education',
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
      <p className="text-[clamp(11px,3.3vw,14px)] font-medium text-orange-200 [text-wrap:balance] [@media(min-width:800px)]:text-lg">
        AI-Native Development · Developer Productivity
        <span className="hidden [@media(min-width:800px)]:inline"> · </span>
        <span className="block [@media(min-width:800px)]:inline">Systems Modernization · Automation</span>
      </p>
      <p className="max-w-2xl text-base text-white sm:text-lg">
        I’ve spent over 20 years building software that automates everyday work.{' '}
        <span className="[@media(min-width:700px)]:block">Now I’m helping engineering teams automate how that software gets built.</span>
      </p>
    </>
  ),
  actions: [
    {
      href: `#${SectionId.Portfolio}`,
      text: 'Case Studies',
      primary: true,
    },
    {
      href: '/assets/resume.pdf',
      text: 'Resume',
      primary: false,
      Icon: ArrowDownTrayIcon,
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
    title: 'Mobile Fulfillment App for the Cannabis Industry',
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
      'I built this portfolio site with Next.js, TypeScript, and Tailwind CSS. ' +
      'Forked from the react-resume-template and fully customized with original ' +
      'content, structure, and styling. Deployed on AWS Amplify.',
    url: 'https://scottharvey.dev',
    image: portfolioSiteImage,
  },
  {
    title: 'CLR Intranet Case Study',
    description:
      'Over 11 years at the Council for Logistics Research, built and maintained an ' +
      'enterprise intranet from the ground up serving CLR and US Air Force clients. ' +
      'Automated timekeeping, purchase requisitions, expense reporting, performance ' +
      'reviews, and training requests, reducing manual workload ' +
      'organization-wide. Stack: ColdFusion, JavaScript, HTML, CSS, MS SQL Server.',
    url: 'https://portfolio.scottharvey.dev',
    image: portfolioCLRImage,
  },
];

/**
 * Typed Portfolio section for portfolio.scottharvey.dev
 */

export const caseStudies = [
  {
    category: 'AI-native development',
    title: 'From a spreadsheet to production with Claude Code',
    summary: 'Our cultivation team gave us the spreadsheet they used to plan growing cycles. Today, one facility uses the tools we built into our portal, and the cultivation manager wants to bring them to a second.',
    highlights: [
      {title: 'Human-led, AI-built', caption: 'I led the development. Claude Code wrote the code.'},
      {
        title: '~8 minutes',
        caption: (
          <>
            From screenshot to<br />
            working feature demo
          </>
        ),
      },
      {title: '36 hours', caption: 'Automated regression monitoring with Sentry'},
    ],
    sections: [
      ['The business problem', 'Our cultivation team was trying out a commercial platform. Given the cost per facility, the manager had concerns about how quickly they could get support. Our team was asked to bring the planning work they did in a spreadsheet into our existing portal.'],
      ['The requirements', 'I started by walking Claude through the spreadsheet. We made a list of questions, some of which only the people using it could answer. I took those questions back to cultivation, brought their answers into the conversation, and repeated the process until we had a specification.'],
      ['Building the planner', 'My manager built the back end. I directed the front-end work and used Claude Code to generate all of the Vue and TypeScript code for the planner’s UI. Before implementation, I ran a premortem skill against the specification and had Claude address the risks I thought were worth fixing.'],
      ['The live demo', 'During a meeting, the cultivation manager shared his screen and explained how a feature worked. I took a screenshot, gave it to Claude along with his explanation, and asked it to add that feature to our working planner demo. About eight minutes later, I was demoing it to him. We were still in the same meeting.'],
      ['Checking the work', 'I use Claude Code to write unit and integration tests and compare old and new behavior in the browser. For the planner, I ran a code review skill and had Claude address the findings that mattered. I then checked the changes myself for accuracy and consistency before using a skill I wrote to have Claude open the pull request.'],
      ['After deployment', 'I ask Claude to smoke test the deployment and monitor Sentry for regressions. It checks every 15 minutes for four hours, every 30 minutes for the next four, and hourly through hour 36, then summarizes what it found.'],
      ['The outcome', 'The team now plans growing cycles, tracks growth phases, manages canopy space, and compares harvest yields across cultivars in the portal. Building these tools in-house has eliminated the need to purchase the commercial suite and pay recurring licensing fees at each facility. We’re building software around the way our cultivation team actually works, and they have a direct say in how it evolves.'],
    ],
    technology: 'Claude Code · Vue · TypeScript · C#/.NET · Sentry',
  },
  {
    category: 'Systems modernization',
    title: 'Turning a Vue migration into a reusable workflow',
    summary: 'How I used the largest module in a legacy application to work out a migration process for the rest.',
    challenge:
      'We needed to move from Vue 2 to Vue 3 while continuing to ship features. A module could compile successfully and still behave differently for someone using it. I needed a way to catch those differences before moving on.',
    approach:
      'I started with the largest module and recorded how it behaved. I turned the migration steps into a nine-phase Claude Code skill, pairing build checks with visual comparisons and testing which screens people could reach in different roles.',
    detail: {
      label: 'Shared foundation',
      text: 'The migration exposed how often we were building the same features. I developed a reusable data grid that standardized filtering, exports and saved layouts. I also centralized the checks that determine which pages users can open and which menu items they see.',
    },
    result:
      'I migrated eight feature modules and their shared library. Seven of the eight modules use the same grid, so I can fix a filtering issue in one place. I packaged the migration skill as an internal plugin for the team.',
    lesson:
      'Each migration taught me something I could build back into the Claude Code skill. When I found a problem, I added its symptoms, root cause and fix to the skill, along with a check for the same issue in future migrations.',
    technology: 'Claude Code · Vue 3 · Vite · Pinia',
  },
  {
    category: 'Developer productivity',
    title: 'From a daily prompt to two Claude Code commands',
    summary: (
      <>
        “Summarize what I did yesterday and move Jira tickets accordingly.”{' '}
        <span className="inline-block whitespace-nowrap text-orange-300">
          → <code>/standup [day]</code>
        </span>
      </>
    ),
    challenge:
      'I used to piece together my standup notes from commits, pull requests, Jira tickets, and a running list I kept in a text editor. Repeating that routine across several projects every morning made it a natural candidate for automation.',
    approach:
      'My original prompt relied on open pull requests, and one recap missed four merges to the production branch. I revised the workflow to gather my commits and pull requests for the day, check which branches contained each change, and match the work to Jira tickets. I later packaged that workflow as a Claude Code command, /standup [day].',
    result:
      'The command updates Jira and prepares my standup notes, leading with what shipped and crediting reviewers. Each ticket move cites a commit or pull request. On Fridays, I run /standup-fri [day] to do the same work and sweep all my in-progress tickets for anything the daily checks missed.',
    lesson:
      'A daily check can miss a ticket that hasn’t had any recent activity. Starting the Friday sweep from the Jira board gives me a second way to catch work that’s fallen through the cracks.',
    technology: 'Claude Code · GitHub · Jira',
  },
  {
    category: 'AI engineering',
    title: 'Making AI-generated reports more consistent',
    summary: 'I moved the calculations into tested tools and gave the language model the job of explaining the results.',
    challenge:
      'Running the same report twice could produce different charts. Sometimes a section disappeared or the model supplied a plausible figure I couldn’t trace to the data. Readers had no easy way to tell which numbers they could trust.',
    detail: {
      label: 'Report delivery',
      text: 'I first worked on how reports reached the browser. I led the change to stream each section as it became available, so people could start reading while the rest of the report was still being generated.',
    },
    approach:
      'I later redesigned the reporting system so the model chooses from a set of tools for each report. Those tools query the data, calculate the figures and specify how to display them. I defined the required sections and wrote a testing standard that checks key totals against independent SQL queries.',
    result:
      'With the same inputs and underlying data, the tools return consistent figures and chart formats. I ran both versions against production data and confirmed that the numbers matched exactly in the sections I checked. I rolled out the changes one section at a time, keeping the previous version available for rollback.',
    lesson:
      'The wording can still vary, and the model can still misinterpret a trend. Separating calculation from commentary lets me test the numbers independently and review whether the explanation makes sense.',
    technology: 'AI tool calling · SQL · Server-sent events · Feature flags',
  },
  {
    category: 'AI integration',
    title: 'Connecting Claude to a third-party API',
    summary: 'A request for a chatbot led me to build a small set of read-only tools inside an interface people already knew.',
    challenge:
      'A colleague wanted to ask questions about operational data in plain English. We already had access to the data through an API. Did we need to build and maintain a separate chat application, too?',
    approach:
      'I built a Model Context Protocol (MCP) server that connects Claude to the existing GraphQL API. I started with the questions we wanted to answer and exposed only the queries they required. The tools can read records but can’t change them.',
    result:
      'I use the server to ask questions directly in Claude. I checked the inputs against the API schema and tested the tools manually with my own queries. The same server works with both the desktop app and the command line.',
    lesson:
      'Choosing which questions to support was the most important design decision. A narrow set of tools makes access easier to review, and each new kind of question gives me a reason to revisit what the assistant needs to see.',
    technology: 'Model Context Protocol · GraphQL · Claude',
  },
  {
    category: 'Business process automation',
    title: 'Building The Eye from the ground up',
    summary:
      'Over 11 years at the Council for Logistics Research, I developed an enterprise application that centralized business data, automated administrative workflows, and supported government contracting compliance.',
    challenge: (
      <>
        When I joined CLR, we each had to fill out a paper timesheet every day and leave it on our desk for
        potential spot audits by the Defense Contract Audit Agency (DCAA).
        <span className="mt-3 block">
          Each department also maintained its own collection of spreadsheets. Each spreadsheet served a purpose,
          but keeping information consistent across the organization was a challenge.
        </span>
      </>
    ),
    approach:
      'I worked directly with employees, supervisors, and administrative staff to understand their processes and identify opportunities for automation. I built The Eye around a central database so departments could share information while retaining their own workflows and access controls. As the application grew, I managed and mentored junior developers and established coding standards for the team.',
    result: (
      <>
        A DCAA auditor signed off on the electronic timekeeping system I built to replace our daily paper timesheets.
        <span className="mt-3 block">
          The Eye grew to support expense reporting, purchase orders and requisitions, employee performance reviews,
          training requests, document management, internal communications, and organizational reporting.
        </span>
      </>
    ),
    lesson: (
      <>
        Throughout my career, I’ve encountered what I like to call a <em>fiefdom of spreadsheets</em>. Every department
        has its own collection of spreadsheets, each with its own version of the truth. Individually, they often
        serve their purpose quite well. Collectively, they can make it remarkably difficult to get a consistent
        picture of the organization.
        <span className="mt-3 block">
          Some of my most rewarding projects have involved bringing those processes together, establishing a shared
          source of information, and giving people time back to focus on their actual jobs.
        </span>
      </>
    ),
    gallery: 'paidProjects' as const,
    technology: 'ColdFusion · JavaScript · HTML · CSS · SQL Server',
  },
];

export const typedPortfolioItems: TypedPortfolioItem = {
  bootcampProjects: [
    {
      title: 'To-do List v2 (with Login)',
      overlayText:
        "The React app 'To-Do v1' with a RESTful Express API back-end. Express uses Mongoose to interface with MongoDB in order to save to-do items.",
      image: typedPortfolioImage_toDo,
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
      image: typedPortfolioImage_carsV2,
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
      image: typedPortfolioImage_currencyMonte,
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
      image: typedPortfolioImage_currentWeather,
      demo: 'https://dh4u-bootcamp-current-weather.herokuapp.com',
      GitHub: 'https://github.com/dh4u/bootcamp-current-weather',
      assignment: "Create a React app that will display the weather in a city of the user's choice.",
      solution: 'Used create-react-app to bootstrap a React app that displays weather from OpenWeatherMap API.',
      features: [
        {feature: 'Uses APIs to autosuggest cities and get weather'},
        {feature: 'State Management'},
        {feature: 'Events'},
      ],
      technology: 'React and React Bootstrap',
    },
    {
      title: 'Connect Four',
      overlayText: 'A React game of Connect Four.',
      image: typedPortfolioImage_connectFour,
      demo: 'https://dh4u-bootcamp-connect-four.herokuapp.com',
      GitHub: 'https://github.com/dh4u/bootcamp-connect-four',
      assignment: 'Build a Connect Four game in React.',
      solution: 'Used create-react-app to build a two-player Connect Four game with win detection.',
      features: [
        {feature: 'State Management'},
        {feature: 'Events'},
      ],
      technology: 'React and React Bootstrap',
    },
    {
      title: 'To-do List v1',
      overlayText: 'A React to-do list.',
      image: typedPortfolioImage_toDo,
      demo: '',
      GitHub: 'https://github.com/dh4u/bootcamp-to-do',
      assignment: 'Build a to-do list app in React.',
      solution: 'Used create-react-app to build a to-do list with multiple user role types.',
      features: [
        {feature: 'Multiple user roles / types'},
        {feature: 'State Management'},
        {feature: 'Events'},
      ],
      technology: 'React and React Bootstrap',
    },
    {
      title: 'Using an API',
      overlayText:
        'Used NextJS to fetch data from the Star Wars API and React to create a list / drilldown style app for Star Wars characters.',
      image: typedPortfolioImage_starWars,
      demo: '',
      GitHub: 'https://github.com/dh4u/bootcamp-star-wars',
      assignment: 'Build an app that fetches and displays data from a public API.',
      solution: 'Used Next.js to fetch data server-side from the Star Wars API and display it in a list/drilldown UI.',
      features: [
        {feature: 'List / Drilldown interface'},
        {feature: 'Uses RESTful API'},
      ],
      technology: 'NextJS and React',
    },
    {
      title: 'Calculator',
      overlayText: 'A React calculator.',
      image: typedPortfolioImage_calculator,
      demo: '',
      GitHub: 'https://github.com/dh4u/bootcamp-calculator',
      assignment: 'Build a calculator in React.',
      solution: 'Used create-react-app to build a functional calculator.',
      features: [
        {feature: 'State Management'},
        {feature: 'Events'},
      ],
      technology: 'React and React Bootstrap',
    },
    {
      title: 'Guitarist Center v2',
      overlayText:
        'Used a previous project for an online guitar store and added a functional shopping cart with sessionStorage persistence.',
      image: typedPortfolioImage_guitarStore,
      demo: '',
      GitHub: 'https://github.com/dh4u/bootcamp-guitar-store/tree/v2',
      assignment: 'Add a functional shopping cart to the Guitarist Center v1 project.',
      solution: 'Extended the v1 guitar store with a shopping cart that persists via sessionStorage.',
      features: [
        {feature: 'Shopping Cart / Checkout'},
        {feature: 'sessionStorage'},
      ],
      technology: 'sessionStorage for shopping cart persistence, Bootstrap 4, HTML, and JavaScript',
    },
    {
      title: 'Guitarist Center v3',
      overlayText: 'A React guitar store with a shopping cart that persists via localStorage.',
      image: typedPortfolioImage_guitarStore,
      demo: 'https://dh4u-bootcamp-guitar-shop-v3.herokuapp.com',
      GitHub: 'https://github.com/dh4u/bootcamp-guitar-store/tree/v3',
      assignment: 'Rebuild the Guitarist Center in React.',
      solution: 'Rebuilt the guitar store in React with a localStorage-backed shopping cart.',
      features: [
        {feature: 'Shopping Cart / Checkout'},
        {feature: 'localStorage'},
        {feature: 'State Management'},
        {feature: 'Events'},
      ],
      technology: 'localStorage for shopping cart persistence, React, React Bootstrap, jQuery, and jQueryUI',
    },
    {
      title: 'Restaurant POS',
      overlayText: 'An ordering system for a restaurant.',
      image: typedPortfolioImage_restaurantPOS,
      demo: '',
      GitHub: 'https://github.com/dh4u/bootcamp-restaurant-POS',
      assignment: 'Build a point-of-sale ordering system for a restaurant.',
      solution: 'Built a restaurant POS interface using vanilla JavaScript and Bootstrap.',
      features: [
        {feature: 'sessionStorage'},
      ],
      technology: 'Bootstrap 4, HTML, and JavaScript',
    },
    {
      title: 'Cars v1',
      overlayText:
        'A simple page that shows various car models and displays the description of the selected model.',
      image: typedPortfolioImage_carsV1,
      demo: '',
      GitHub: 'https://github.com/dh4u/bootcamp-cars/tree/v1',
      assignment: 'Build a page that displays car models and their details.',
      solution: 'Built a vanilla JS/Bootstrap page with a list of cars and a detail view.',
      features: [],
      technology: 'Bootstrap 4, HTML, and JavaScript',
    },
  ],
  paidProjects: [
    {
      title: 'Dashboard',
      image: clrDashboard,
      demo: '',
      GitHub: '',
      description: 'The Eye’s home page shows announcements, weather, timesheets, and quick links.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
    {
      title: 'Timesheets',
      image: clrTimesheets,
      demo: '',
      GitHub: '',
      description: 'Weekly timesheet entry, submission, and approval workflow replacing a manual paper process.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
    {
      title: 'Expense Reports',
      image: clrExpenseReports,
      demo: '',
      GitHub: '',
      description: 'Expense report submission, receipt upload, and multi-level approval workflow.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
    {
      title: 'HR Documents',
      image: clrCMSHr,
      demo: '',
      GitHub: '',
      description: 'HR staff can upload, organize, and publish policies and documents for employees.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
    {
      title: 'Supervisor Resources',
      image: clrCMSSupervisor,
      demo: '',
      GitHub: '',
      description: 'Supervisors have access to performance review templates, HR forms, and guides.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
    {
      title: 'Intranet Content Management',
      image: clrCMSForm,
      demo: '',
      GitHub: '',
      description: 'Custom CMS enabling staff to create, categorize, format, and publish announcements to the intranet.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
    {
      title: 'Employee Data Reports',
      image: clrEmployeeReport,
      demo: '',
      GitHub: '',
      description: 'Ad-hoc employee data reporting and analytics for HR and management.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
    {
      title: 'Org Chart',
      image: clrOrgChart,
      demo: '',
      GitHub: '',
      description: 'Auto-generated interactive organizational chart built from employee data.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
    {
      title: 'Scheduled Task Manager',
      image: clrScheduledTasks,
      demo: '',
      GitHub: '',
      description: 'Admin tool for scheduling and monitoring automated background tasks across the intranet.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
    {
      title: 'Staff Meeting Admin',
      image: clrStaffMeeting,
      demo: '',
      GitHub: '',
      description: 'Staff meeting scheduling, agenda management, and minute distribution.',
      features: [],
      technology: 'ColdFusion, JavaScript, HTML, CSS, MS SQL Server',
    },
  ],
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
    date: '1992\u20131995',
    location: 'Coursework toward a degree',
    url: '',
    title: 'Carnegie Mellon University',
  },
];

const ProjectLink = memo(function ProjectLink({href, name}: {href: string; name: string}) {
  return (
    <a
      className="text-neutral-700 underline-offset-4 hover:underline hover:decoration-orange-500"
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
    date: 'July 2021 - Present',
    location: 'A Multi-State Cannabis Operator',
    url: '',
    title: 'Senior Software Engineer',
    content: (
      <div className="space-y-4 text-left">
        <p>
          When people ask me what I do for a living, I like to tell them I sell weed. The reactions never get old.
        </p>
        <p>
          In reality, I build the web and mobile applications that support cultivation, inventory, fulfillment, and
          delivery across a multi-state cannabis operation, using TypeScript, Vue, React Native, C#/.NET, and PostgreSQL.
        </p>
        <p>
          Claude Code has fundamentally changed how I develop software. I use it from the first conversations about
          what we need to build through the first 36 hours after a deployment.
        </p>
        <ul className="list-disc space-y-3 pl-5 marker:text-orange-500">
          <li>
            <strong>AI-native development.</strong> I worked with our cultivation team and Claude Code to turn a planning spreadsheet into a specification. Claude Code generated the entire front end under my direction. I review the changes for accuracy and consistency before Claude opens a pull request.
          </li>
          <li>
            <strong>Cultivation planning and tracking.</strong> The tools help teams plan growing cycles, track growth phases, manage canopy space, and compare harvest yields across cultivars. One facility uses them today, and the cultivation manager wants to expand to a second.
          </li>
          <li>
            <strong>Developer productivity.</strong> I’ve built reusable Claude Code skills for daily standups, Vue migrations, and opening pull requests. I’ve shared the standup and migration skills with teammates.
          </li>
          <li>
            <strong>Systems modernization.</strong> I led the Vue 3 migration of eight application modules and their shared foundation library. A teammate used my migration skill to modernize a module he works on.
          </li>
          <li>
            <strong>Automated testing and code review.</strong> I use Claude Code to write unit and integration tests, review code, and walk through the same tasks in old and new versions in a browser to catch regressions. I also established a standard for validating analytics against independent SQL queries.
          </li>
          <li>
            <strong>Production monitoring.</strong> After each deployment, I ask Claude to run smoke tests, check Sentry for regressions at progressively longer intervals over 36 hours, and summarize the results.
          </li>
          <li>
            <strong>AI integrations.</strong> I designed a read-only MCP server that gives AI tools access to selected
            data while limiting what they can request.
          </li>
        </ul>
      </div>
    ),
  },
  {
    date: '2019 - 2021',
    location: 'Multiple clients',
    url: '',
    title: 'Freelance Web & Database Developer',
    content: (
      <div className="space-y-5">
        <div className="space-y-2">
          <h3 className="font-semibold">
            <a className="link" href="https://ethicode.org/" rel="noopener noreferrer" target="_blank">
              Ethicode
            </a>
            <span className="ml-2 inline-block text-sm font-normal">2020 - 2021</span>
          </h3>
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
          <h3 className="font-semibold">
            <a className="link" href="https://goodbeast.com/" rel="noopener noreferrer" target="_blank">
              Autonomy Coop (now Goodbeast)
            </a>
            <span className="ml-2 inline-block text-sm font-normal">2020 - 2021</span>
          </h3>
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
          <h3 className="font-semibold">
            <a className="link" href="https://www.agencyq.com/" rel="noopener noreferrer" target="_blank">
              Agency Q
            </a>
            <span className="ml-2 inline-block text-sm font-normal">2019 - 2020</span>
          </h3>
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
          <h3 className="font-semibold">
            <a className="link" href="https://www.nobletechinc.com/" rel="noopener noreferrer" target="_blank">
              Nobel Technologies, Inc
            </a>
            <span className="ml-2 inline-block text-sm font-normal">2019 - 2020</span>
          </h3>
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
    date: '2016 - 2018',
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
    date: '2015 - 2016',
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
    date: '2003 - 2014',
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
  headerText: 'Get in touch.',
  description: (
    <>
      <span className="block">Have a project or opportunity in mind?</span>
      <span className="block">Curious about AI-assisted development?</span>
      <span className="mt-2 block font-semibold text-orange-400">Let’s talk.</span>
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
export const socialLinks: Social[] = [{label: 'Github', Icon: GithubIcon, href: 'https://github.com/dh4u'}];
