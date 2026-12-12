import { Project, SkillCategory, Experience, ApproachStep } from '../types';

export const PERSONAL_INFO = {
  name: 'Prem Nanda',
  initials: 'PN',
  title: 'AI-Enhanced MERN Stack Developer',
  headline: 'Building digital experiences with clean code and intelligent development.',
  location: 'Ahmedabad, Gujarat, India',
  portfolioUrl: 'https://premnanda.vercel.app/',
  email: 'premnanda532@gmail.com',
  github: 'https://github.com/Prem024',
  linkedin: 'https://www.linkedin.com/in/prem-nanda/',
  contactApi: '/api/contact',
  resumeUrl: '/Prem_Nanda_Resume.pdf',
  availability: 'Available for freelance opportunities',
  status: 'Currently working as a developer',
  summary: `I am a MERN Stack Developer specializing in building scalable web applications, responsive interfaces, REST APIs, backend systems, and database-driven applications. I use modern AI development tools to improve development speed, code quality, and productivity. My focus is on building practical, user-friendly applications with clean architecture and reliable backend systems.`,
  aboutText: `I'm a developer who enjoys turning complex problems into practical digital solutions. I enjoy working across the MERN stack, exploring modern development technologies, and building applications that solve real-world problems.

I believe good software is not just about writing code. It's about creating reliable systems, solving problems efficiently, and delivering meaningful user experiences.`,
  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Vidhyasagar Infotech',
      location: 'Ahmedabad, Gujarat',
    },
    {
      degree: 'MERN Stack Development Course',
      institution: 'Professional Certification',
      location: 'Ahmedabad, Gujarat',
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'trk-finance',
    number: '01',
    name: 'TRK Finance',
    category: 'Finance Management & Loan CRM',
    organization: 'Azentra Technologies',
    tagline: 'End-to-end loan lifecycle, dynamic EMI scheduling & financial ledger engine',
    shortDescription:
      'TRK Finance is a full-stack loan management platform that handles the complete loan lifecycle, including loan creation, EMI scheduling, payments, renewals, extensions, top-ups, redemptions, investor settlements, accounting, and financial reporting. The platform includes dynamic financial calculations, automated email/background workflows, role-based dashboards, and PDF/CSV reporting.',
    detailedDescription:
      'Developed at Azentra Technologies, TRK Finance is an enterprise-scale loan management system designed to eliminate financial discrepancies and automate complex credit operations. It features high-precision financial calculation engines for loan origination, interest schedules, fee structures, and transactional ledgers. Background daemons powered by Node-Cron, Puppeteer, and Nodemailer handle automated payment reminder emails, loan redemption notices, and dynamic PDF/CSV financial audit reports.',
    keyFeatures: [
      'Complete loan lifecycle workflows: creation, EMI schedules, renewals, extensions, top-ups & redemptions',
      'Financial calculation engines for interest rates, penalty fees, and payment reconciliation',
      'Automated PDF/CSV reporting and financial audit exports using Puppeteer',
      'Scheduled payment reminder emails and background job orchestration via Node-Cron',
      'Role-based administrative dashboards with dynamic multi-parameter filtering for loan officers',
      'Redis caching layer ensuring sub-second response times on hot financial summary queries',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Sequelize',
      'Redis',
      'Puppeteer',
      'Node-Cron',
      'Nodemailer',
    ],
    architectureHighlights: [
      'ACID-compliant transactions in PostgreSQL ensuring zero balance discrepancy across ledgers',
      'Redis cache layer for hot loan portfolio metrics and frequent recovery lookups',
      'Headless Puppeteer PDF generation service for monthly loan statements',
      'Role-Based Access Control (RBAC) securing loan approval limits and financial disclosures',
    ],
    isEnterprise: true,
    previewType: 'finance',
    architectureViews: [
      {
        title: 'Dashboard',
        screenshotUrl: '/screenshots/trk-finance-dashboard.png',
        description:
          'Developed a centralized dashboard to provide a complete overview of loan management and financial performance.',
        highlights: [
          'Displayed key financial metrics such as total loan disbursements, EMI collections, outstanding balances, recovery amounts, and profit.',
          'Implemented dynamic dashboard cards that fetch and display real-time data from the backend.',
          'Added financial summaries to help administrators monitor loan performance and track business activities.',
          'Designed a clean and responsive interface for easy navigation and quick access to important financial information.',
          'Integrated data-driven components to support efficient monitoring of loan operations and repayment activities.',
        ],
      },
      {
        title: 'EMI Details',
        screenshotUrl: '/screenshots/trk-finance-emi-details.png',
        description:
          'Developed a detailed EMI management interface to monitor customer repayment schedules and loan installment status.',
        highlights: [
          'Displayed EMI due dates, installment amounts, paid amounts, pending balances, and payment status.',
          'Implemented functionality to track paid, pending, overdue, and upcoming EMI installments.',
          'Integrated payment history to provide a clear overview of customer repayment activities.',
          'Added dynamic outstanding balance calculations based on EMI schedules and payment records.',
          'Designed the interface to help administrators identify overdue payments and manage customer recovery activities efficiently.',
        ],
      },
      {
        title: 'Accounting',
        screenshotUrl: '/screenshots/trk-finance-accounting.jpg',
        description:
          'Developed an accounting module to manage and monitor financial transactions related to loan operations.',
        highlights: [
          'Displayed loan disbursements, customer recoveries, arrangement fees, administration fees, commissions, and other financial entries.',
          'Implemented dynamic financial calculations to maintain accurate transaction summaries and outstanding balances.',
          'Integrated accounting data with loan applications and recovery records to provide consistent financial information.',
          'Enabled administrators to review financial transactions and monitor the movement of funds across loan accounts.',
          'Designed a structured accounting interface to support accurate financial tracking and reporting.',
        ],
      },
      {
        title: 'Profit & Loss Report',
        screenshotUrl: '/screenshots/trk-finance-reports.png',
        description:
          'Developed a financial reporting module to analyze the overall profitability of loan operations.',
        highlights: [
          'Displayed total revenue, expenses, fees, commissions, and profit based on financial transaction data.',
          'Implemented dynamic calculations to generate accurate financial summaries without hardcoded values.',
          'Integrated reporting logic with accounting records to maintain consistency between financial reports and transaction data.',
          'Provided a clear overview of business performance to help administrators evaluate revenue generation and profitability.',
          'Designed a structured report interface for easier financial analysis and decision-making.',
        ],
      },
      {
        title: 'Loan Renewal & Calculator',
        screenshotUrl: '/screenshots/trk-finance-renewals.png',
        description:
          'Developed a flexible loan renewal workflow with Extension, Top-up, and Top-up + Extension options.',
        highlights: [
          'Implemented Complete EMI and Without Complete EMI renewal processes.',
          'Added dynamic calculations for loan amounts, interest, fees, and EMI schedules.',
          'Developed proposal generation and approval workflows.',
          'Integrated renewal updates with loan details, EMI schedules, and accounting records.',
          'Built an admin-friendly interface to manage and track loan renewals.',
        ],
      },
    ],
  },
  {
    id: 'lead-management-system',
    number: '02',
    name: 'Lead Management System',
    category: 'Enterprise Document & Workflow Automation',
    organization: 'Azentra Technologies',
    tagline: 'Automated lead pipeline, Google Drive cloud integration & document underwriting',
    shortDescription:
      'A full-stack customer onboarding and document verification platform automating file collection, cloud storage organization, approval workflows, and scheduled reminder emails.',
    detailedDescription:
      'Engineered at Azentra Technologies to replace manual loan paperwork underwriting with an automated, secure digital verification system. Administrators create leads and issue secure, time-sensitive onboarding links. Applicants upload identity and financial documents directly into dedicated, programmatically created Google Drive folders. Background cron jobs track missing documentation and trigger alternate-day reminder notifications, while an administrative control panel manages document approvals, rejections, and audit trails.',
    keyFeatures: [
      'Lead onboarding with 24-hour expiring temporary password setup links',
      'Google Drive API integration automatically provisioning dedicated customer folders',
      'Multi-file upload pipeline with MIME-type validation and real-time status shifts',
      'Automated alternate-day reminder emails via Node-Cron for applicants with pending documents',
      'Admin verification portal with approval, rejection with comments, and re-upload workflows',
      'Detailed audit email logs with one-click resend capabilities and user activity logs',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MySQL / PostgreSQL',
      'Sequelize',
      'Redux Toolkit',
      'Socket.io',
      'Google Drive API',
      'Node-Cron',
      'Nodemailer',
    ],
    architectureHighlights: [
      'Streaming multipart file upload directly to Google Drive API without overloading server RAM',
      'Node-Cron background worker executing scheduled reminder sweeps and admin alerts',
      'Audit log trail recording timestamps, reviewers, and rejection rationales',
      'JWT authentication with RBAC separating Customer, Loan Officer, and Admin permissions',
    ],
    isEnterprise: true,
    previewType: 'loan-lead',
    architectureViews: [
      {
        title: 'Dashboard',
        screenshotUrl: '/screenshots/lead-management-dashboard.jpg',
        description:
          'Developed a centralized dashboard to give administrators an immediate overview of lead volume, document collection progress, and recent applicant activity.',
        highlights: [
          'Displayed key KPI summary cards tracking Total Lead, Document Uploaded, and Document Pending counts with Monthly and Total interval toggles.',
          'Implemented a global search bar supporting instant lookup by customer name, Case ID, or email address.',
          'Added a Recent Leads panel showing applicant initials, names, and current application statuses (Lead Generated, Document Pending).',
          'Built a Recent Activities feed displaying timestamped customer creation and document upload events alongside a View More navigation trigger.',
          'Included user profile details and a compact persistent sidebar for quick switching across leads, users, and system logs.',
        ],
      },
      {
        title: 'Lead Management',
        screenshotUrl: '/screenshots/lead-management-leads.jpg',
        description:
          'Developed a structured lead directory interface to search, onboard, and monitor mortgage, finance loan, and insurance applicants.',
        highlights: [
          'Displayed a searchable customer table showing contact information, Customer ID, email and phone details, application dates, and lead creators.',
          'Added color-coded Application Status badges (Lead Generated, Document Pending) and loan Type tags (Mortgage & Protection, Finance Loan, Insurance).',
          'Implemented per-lead Document Email Reminder ON/OFF toggle switches to control automated follow-up notifications.',
          'Integrated an Add Lead trigger alongside row-level view and delete actions for streamlined pipeline management.',
        ],
      },
      {
        title: 'Customer Details & Document Center',
        screenshotUrl: '/screenshots/lead-management-customer-details.jpg',
        description:
          'Developed a comprehensive customer profile and Document Center to inspect applicant records and manage submitted verification files.',
        highlights: [
          'Displayed a Personal Details summary card with company name, phone number, email address, Customer ID, application date, and creator attribution.',
          'Built a Document Center header featuring Uploaded/Pending status indicators, an Upload Documents button, a Select Action menu, and a Document Email Reminder toggle.',
          'Organized Applicant Documents into category cards (ID - Passport, ID - Driving Lic, Address Proof) with individual file previews and Approved, Rejected, and Uploaded status badges.',
          'Integrated inline View, Approve, and Reject controls on each document category for rapid underwriting review.',
        ],
      },
      {
        title: 'Document Verification & Comments',
        screenshotUrl: '/screenshots/lead-management-verification-comments.png',
        description:
          'Extended the customer review workspace with multi-category document verification and an internal reviewer comment thread.',
        highlights: [
          'Supported additional verification sections including Proof of Deposit and multi-format attachments with per-file View links, status badges, and category-level Approve / Reject actions.',
          'Implemented an Add New Comment composer allowing administrators and applicants to post follow-up requests and underwriting notes directly on the application.',
          'Displayed a timestamped Comments feed showing participant names, role badges ([Admin]), and specific review notes.',
        ],
      },
      {
        title: 'Activity Logs',
        screenshotUrl: '/screenshots/lead-management-activity-logs.png',
        description:
          'Developed an audit-ready Activity Logs module to track user actions across customer records, document uploads, and account status changes.',
        highlights: [
          'Implemented multi-criteria filtering by user, action type, and date range along with a quick Reset control and pagination.',
          'Displayed a User Activity table detailing actor name and email, color-coded Action badges (Create, Upload, Update, Status), Record Type, event details, and timestamps.',
          'Provided clear traceability for every lead creation, document submission, profile update, and user status change.',
        ],
      },
      {
        title: 'Email Logs',
        screenshotUrl: '/screenshots/lead-management-email-logs.jpg',
        description:
          'Developed an Email Logs monitoring view to audit automated and manual onboarding and reminder notifications.',
        highlights: [
          'Displayed recipient addresses, sender origins (System, Manual Script), email subjects, and delivery status badges (Sent).',
          'Categorized dispatches with Email Type tags including Lead Set Password and Pending Documents Reminder.',
          'Added an HTML Preview summary column alongside quick view and resend action icons and Sent At timestamps for troubleshooting delivery.',
        ],
      },
    ],
  },
  {
    id: 'grocery-stock-management',
    number: '03',
    name: 'Grocery Stock Management System',
    category: 'Full-Stack Inventory & Stock Automation',
    tagline: 'Automated stock adjustments, real-time analytics & supplier management',
    shortDescription:
      'A full-stack MERN inventory management application designed to automate stock quantity adjustments during transactions, provide real-time inventory analytics, and trigger low-stock alerts.',
    detailedDescription:
      'Built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with Tailwind CSS, this platform empowers warehouse and store managers to monitor live stock levels, log stock-in and stock-out transactions, and prevent inventory depletion. Developed RESTful APIs to automatically compute remaining quantities upon transaction completion, alongside a responsive dashboard powered by Redux Toolkit for real-time inventory tracking, low-stock threshold alerts, and full CRUD operations across products, categories, and suppliers.',
    keyFeatures: [
      'Automated stock adjustments upon stock-in and stock-out transaction confirmation',
      'Real-time inventory tracking dashboard with interactive metrics powered by Redux Toolkit',
      'Automated low-stock warning triggers alerting administrators before stock depletion',
      'Secure admin-only authentication and authorization using JSON Web Tokens (JWT)',
      'Full CRUD management for product catalogs, custom categories, and supplier records',
      'Responsive, mobile-friendly interface styled with Tailwind CSS',
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Redux Toolkit',
      'Tailwind CSS',
      'JWT',
    ],
    architectureHighlights: [
      'Atomic document updates in MongoDB ensuring accurate inventory counts during concurrent transactions',
      'Centralized global inventory state with Redux Toolkit preventing redundant network roundtrips',
      'Protected Express router middleware validating JWT tokens on all administrative mutations',
      'Compound indexing on product SKUs, supplier IDs, and category names',
    ],
    previewType: 'grocery-stock',
    githubUrl: 'https://github.com/Prem024/Grocery-Project',
    architectureViews: [
      {
        title: 'Dashboard',
        screenshotUrl: '/screenshots/grocery-stock-dashboard.png',
        description:
          'Developed a centralized dashboard to provide a complete overview of grocery stock levels and recent inventory activity.',
        highlights: [
          'Displayed key inventory metrics including total products, total categories, total suppliers, and low-stock item counts.',
          'Implemented a Low Stock Alerts panel showing product names, categories, minimum stock thresholds, current quantities, and warning badges.',
          'Added a Recent Transactions feed displaying timestamped stock movements with quantity changes and transaction types.',
          'Designed a clean dark-themed interface with a persistent sidebar for quick navigation across Products, Categories, Suppliers, Inventory, and Reports.',
          'Included user profile details and a sign-out control in the navigation layout for streamlined account access.',
        ],
      },
      {
        title: 'Product Catalog',
        screenshotUrl: '/screenshots/grocery-stock-products.jpg',
        description:
          'Developed a structured product catalog interface to browse, filter, and manage all grocery items registered in inventory.',
        highlights: [
          'Displayed summary cards tracking total products, active products, inactive items, and low-stock counts at a glance.',
          'Implemented a multi-criteria filter bar supporting product search, category, supplier, and stock status dropdowns alongside field-based sorting and sort-order toggling.',
          'Added a detailed inventory table showing product names, SKUs, color-coded category badges, suppliers, prices (₹), stock quantities with units, status indicators, and expiry dates.',
          'Integrated row-level edit and delete action buttons along with an Add Product trigger for fast catalog updates.',
        ],
      },
      {
        title: 'Add Product Modal',
        screenshotUrl: '/screenshots/grocery-stock-add-product.jpg',
        description:
          'Developed a clean modal form interface to register new grocery products into the inventory system.',
        highlights: [
          'Included structured input fields for product name, SKU (with auto-generation support when left empty), category, and supplier selection.',
          'Added pricing (₹), initial stock quantity, minimum stock threshold, measurement unit, expiry date picker, and optional description fields.',
          'Provided clear required-field indicators and Cancel / Create Product action buttons for smooth data entry.',
          'Designed the overlay modal to keep users in context over the product catalog while adding new items.',
        ],
      },
      {
        title: 'Categories',
        screenshotUrl: '/screenshots/grocery-stock-categories.png',
        description:
          'Developed a category management module to organize grocery products into clear, searchable groups.',
        highlights: [
          'Displayed a clean tabular view listing category names, descriptions, creation dates, and row-level actions.',
          'Implemented a dedicated Search categories input to quickly locate specific product groups.',
          'Added an Add Category button along with inline edit and delete controls for maintaining category records.',
          'Designed a minimal layout focused on quick scanning and effortless catalog organization.',
        ],
      },
      {
        title: 'Suppliers',
        screenshotUrl: '/screenshots/grocery-stock-suppliers.png',
        description:
          'Developed a supplier directory interface to store and manage vendor records for inventory sourcing.',
        highlights: [
          'Displayed supplier names, contact persons, email addresses, phone numbers, physical addresses, and added dates in a structured table.',
          'Implemented a Search suppliers bar to filter vendor entries quickly.',
          'Added an Add Supplier button and inline edit/delete action icons for updating or removing vendor details.',
          'Designed icon-assisted contact columns for clear readability across email and phone records.',
        ],
      },
      {
        title: 'Inventory',
        screenshotUrl: '/screenshots/grocery-stock-inventory.png',
        description:
          'Developed a stock movement ledger to record and monitor Stock In and Stock Out transactions.',
        highlights: [
          'Displayed summary cards showing the total transaction count and the currently active type filter.',
          'Implemented Stock In and Stock Out action buttons alongside a transaction-type dropdown filter (All Types).',
          'Added a transaction history table detailing movement type, product, signed quantity change (+50), notes, operator attribution, and date/time.',
          'Designed color-coded indicators to help administrators distinguish incoming and outgoing stock at a glance.',
        ],
      },
      {
        title: 'Reports',
        screenshotUrl: '/screenshots/grocery-stock-reports.png',
        description:
          'Developed a stock movement analytics and valuation view to track inventory health across time periods.',
        highlights: [
          'Implemented period switcher tabs (Daily, Weekly, and Monthly) to toggle reporting intervals.',
          'Displayed KPI summary cards for total products, low-stock count, period Stock In, and period Stock Out with transaction counts.',
          'Added a dedicated Total Stock Value card calculating overall inventory worth (₹77,745.00).',
          'Included an analytics container with a clear empty-state prompt when no movement data exists for the selected period.',
        ],
      },
    ],
  },
  {
    id: 'techtales',
    number: '04',
    name: 'TechTales',
    category: 'Full-Stack Content & Publishing Platform',
    tagline: 'Personalized author dashboard, dynamic slugs & engaging reader community',
    shortDescription:
      'A modern full-stack blogging platform built with React (Vite), Node.js, Express, and MongoDB, featuring secure JWT/bcrypt authentication, personalized author dashboards, and dynamic URL slug generation.',
    detailedDescription:
      'TechTales is a high-performance content publishing platform engineered for developer storytelling and community engagement. It provides authors with a personalized dashboard for creating, editing, and publishing technical articles with full CRUD functionality. Designed with SEO-friendly dynamic slug generation, an interactive nested commenting system, global state management via Redux Toolkit, and a responsive mobile-first UI crafted with Tailwind CSS.',
    keyFeatures: [
      'Secure user authentication with encrypted password storage using bcrypt and JWT',
      'Personalized author dashboard with complete article authoring and publishing CRUD',
      'SEO-optimized dynamic URL slug generation based on article titles',
      'Interactive reader commenting system fostering community discussion',
      'Global state management with Redux Toolkit for seamless client-side navigation',
      'Mobile-first responsive design built with Tailwind CSS and Vite build tooling',
    ],
    techStack: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Redux Toolkit',
      'Tailwind CSS',
      'JWT',
      'bcrypt',
    ],
    architectureHighlights: [
      'Clean separation of client and RESTful API services with modular Express controllers',
      'MongoDB schema design with populated references for author profiles and nested comments',
      'Optimized asset bundling and lightning-fast HMR powered by Vite',
      'Input sanitization and security middleware guarding against malicious content injection',
    ],
    previewType: 'techtales',
    githubUrl: 'https://github.com/Prem024/TechTales',
    demoUrl: 'https://tech-tales-five.vercel.app/',
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend Development',
    description: 'Responsive, accessible, and high-performance client applications.',
    skills: [
      { name: 'React.js', highlight: true },
      { name: 'JavaScript ES6+', highlight: true },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Redux Toolkit' },
      { name: 'Tailwind CSS', highlight: true },
      { name: 'Bootstrap 5' },
      { name: 'Responsive Design' },
      { name: 'Single Page Applications' },
    ],
  },
  {
    category: 'Backend Development',
    description: 'Robust REST APIs, business logic, authentication, and secure architectures.',
    skills: [
      { name: 'Node.js', highlight: true },
      { name: 'Express.js', highlight: true },
      { name: 'REST APIs', highlight: true },
      { name: 'Middleware Architecture' },
      { name: 'Authentication & Authorization', highlight: true },
      { name: 'bcrypt' },
      { name: 'Redis', highlight: true },
      { name: 'Rate Limiting' },
      { name: 'Nginx' },
    ],
  },
  {
    category: 'Database Systems',
    description: 'Relational and document storage with data modeling and query optimization.',
    skills: [
      { name: 'PostgreSQL', highlight: true },
      { name: 'MongoDB', highlight: true },
      { name: 'Sequelize ORM', highlight: true },
    ],
  },
  {
    category: 'Development Tools & AI',
    description: 'Modern development workflow and AI-assisted engineering tools.',
    skills: [
      { name: 'VS Code' },
      { name: 'Git & GitHub', highlight: true },
      { name: 'Postman', highlight: true },
      { name: 'Chrome DevTools' },
      { name: 'npm' },
      { name: 'Cursor', highlight: true },
      { name: 'Antigravity', highlight: true },
      { name: 'ChatGPT' },
      { name: 'Claude' },
    ],
  },
  {
    category: 'Deployment & DevOps',
    description: 'Cloud hosting, reverse proxying, and production environments.',
    skills: [
      { name: 'Vercel', highlight: true },
      { name: 'Render', highlight: true },
      { name: 'Nginx' },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Backend Software Engineer / MERN Stack Developer',
    company: 'Azentra Technologies',
    employmentType: 'Full-time',
    location: 'Ahmedabad, Gujarat, India',
    period: 'Present',
    summary:
      'Core developer focused on building and scaling backend systems, secure RESTful APIs, and full-stack web applications for enterprise CRM and financial workflow products.',
    responsibilities: [
      'Developing and maintaining full-stack web applications with high availability and reliability.',
      'Building robust RESTful APIs using Node.js and Express.js with clean modular architecture.',
      'Designing relational schemas and managing complex data migrations with PostgreSQL and Sequelize ORM.',
      'Implementing strict authentication and authorization systems utilizing JWT, bcrypt, and role-based permissions.',
      'Developing CRM and finance management modules including lead capture, customer tracking, and approval queues.',
      'Managing loan workflows, dynamic EMI schedules, and payment recovery logic with precision.',
      'Integrating third-party services and automated processes such as cloud storage and scheduled background tasks.',
      'Collaborating closely with frontend developers and cross-functional teams to ship production-ready features.',
    ],
    technologies: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Sequelize',
      'React.js',
      'Redis',
      'REST APIs',
    ],
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Understand',
    tagline: 'Requirements & Business Logic',
    description:
      'Deep dive into the core problem, user needs, domain constraints, and operational business logic before writing a single line of code.',
    deliverables: [
      'Requirements analysis',
      'Domain logic mapping',
      'Edge case identification',
    ],
  },
  {
    number: '02',
    title: 'Design',
    tagline: 'Architecture & Schema Planning',
    description:
      'Plan the technical blueprint: database schema, relational integrity, REST API contracts, security vectors, and intuitive user flows.',
    deliverables: [
      'ERD & database schema',
      'API contract design',
      'Component hierarchy',
    ],
  },
  {
    number: '03',
    title: 'Develop',
    tagline: 'Clean Code & Intelligent Engineering',
    description:
      'Build scalable frontend interfaces and reliable backend systems using modern MERN practices and AI-assisted development tools.',
    deliverables: [
      'Modular RESTful services',
      'Accessible UI components',
      'Optimized query layers',
    ],
  },
  {
    number: '04',
    title: 'Deliver',
    tagline: 'Optimization, Deployment & Scale',
    description:
      'Test rigorously, optimize response latency, deploy to resilient cloud infrastructure, and maintain continuous improvements.',
    deliverables: [
      'Security & validation checks',
      'Cloud CI/CD deployment',
      'Monitoring & iteration',
    ],
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];
