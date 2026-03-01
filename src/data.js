// ─── data.js ─────────────────────────────────────────────────────────────────
// Edit ALL your personal content here.
// Components import from this file — you rarely need to touch anything else.
// ─────────────────────────────────────────────────────────────────────────────

// ── Identity ──────────────────────────────────────────────────────────────────
export const personal = {
  name:         'Qiqi Liang',
  role:         'QA Automation Engineer',
  eyebrow:      'Open to opportunities',

  email:        'qliang041@gmail.com',
  linkedinUrl:  'https://www.linkedin.com/in/qiqiliangmaggie/',                          // TODO: paste your LinkedIn URL
  linkedinLabel:'linkedin.com/in/qiqiliang',  // TODO: update if different
  githubUrl:    'https://github.com/qliang8',                          // TODO: paste your GitHub URL
  githubLabel:  'github.com/qiqiliang',       // TODO: update if different
  resumeUrl:    '#',                          // TODO: paste your hosted resume URL
}

// ── Hero Section ──────────────────────────────────────────────────────────────
export const heroRoles = ['Test Automation', 'API & Mobile Testing', 'CI/CD']

export const heroBio =
  'QA Automation Engineer with 3 years of experience designing and building scalable ' +
  'automation frameworks for API, web, and mobile applications. Passionate about ' +
  'delivering high software quality through automation, collaboration, and CI/CD integration.'

export const heroBadges = [
  { icon: '✅', text: '200+ Test Cases', pos: 'badge-tl' },
  { icon: '🤖', text: 'Automation',      pos: 'badge-tr' },
  { icon: '🚀', text: 'CI / CD',         pos: 'badge-bl' },
]

export const stats = [
  { num: '3+',  label: 'Years Experience'   },
  { num: '1k+', label: 'Defects Managed'    },
  { num: '200+', label: 'Test Cases Authored' },
  { num: '80%', label: 'Efficiency Gain'    },
]

// ── About Section ─────────────────────────────────────────────────────────────
export const aboutBio = [
  "I'm a QA Automation Engineer with 3 years of experience designing and building scalable automation frameworks for API, web, and mobile applications across payment technology and e-commerce domains.",
  "At PAX Technology, I built Java-based UI automation frameworks using Selenium, TestNG, and Maven — cutting regression execution time from 3 days to 1 day. I also developed end-to-end API test suites in Postman that improved test efficiency by 80% and expanded coverage by 30%.",
  "I'm equally comfortable on mobile, having tested payment apps across 10+ Android and iOS devices. I thrive in Agile environments, champion cross-functional collaboration, and love building processes and documentation that scale — including 20+ QA guides that accelerated team onboarding by 50%.",
]

export const tools = [
  'Java', 'Python', 'JavaScript', 'SQL',
  'Selenium', 'TestNG', 'Appium', 'Cypress', 'JUnit', 'Pytest',
  'Postman', 'Rest Assured', 'Robot Framework', 'Cucumber', 'Behave',
  'JMeter', 'Allure Reports', 'Jenkins', 'GitHub Actions',
  'Docker', 'Kubernetes', 'AWS', 'Maven', 'Git',
  'JIRA', 'Zephyr', 'Confluence',
]

export const proficiencies = [
  { name: 'UI Test Automation (Selenium/Cypress)', pct: 92 },
  { name: 'API Testing (Postman/Rest Assured)',    pct: 90 },
  { name: 'Mobile Testing (Android/iOS)',          pct: 85 },
  { name: 'CI/CD & DevOps',                       pct: 80 },
  { name: 'Performance Testing (JMeter)',          pct: 72 },
]

export const skills = [
  { icon: '🖥️', title: 'UI Automation',     tags: ['Selenium', 'Cypress', 'TestNG', 'POM', 'Maven'] },
  { icon: '🔌', title: 'API Testing',        tags: ['Postman', 'Rest Assured', 'Pytest', 'REST'] },
  { icon: '📱', title: 'Mobile Testing',     tags: ['Appium', 'Android', 'iOS', '10+ Devices'] },
  { icon: '🔄', title: 'CI/CD Integration', tags: ['Jenkins', 'GitHub Actions', 'Docker', 'AWS'] },
  { icon: '⚡', title: 'Performance',        tags: ['JMeter', 'Load Testing', 'Stress Testing'] },
  { icon: '📋', title: 'Test Management',   tags: ['JIRA', 'Zephyr', 'Confluence', 'Agile'] },
]

// ── Projects Section ──────────────────────────────────────────────────────────
// statusClass options: 'status-active' | 'status-complete' | 'status-wip'
export const projects = [
  {
    icon: '🛒',
    status: 'Active', statusClass: 'status-active',
    title: 'E-Commerce UI Automation',
    desc: 'Designed and documented critical user flows including edge cases and negative test scenarios for an e-commerce website. Built and maintained automated test suites with Java, Selenium, TestNG, and Maven. Integrated GitHub Actions to implement a CI pipeline for automated test execution and reporting.',
    tags: ['Java', 'Selenium', 'TestNG', 'Maven', 'GitHub Actions', 'POM'],
    githubUrl: '#', // TODO: paste your demo/GitHub link
  },
  {
    icon: '💳',
    status: 'Active', statusClass: 'status-active',
    title: 'Merchant Portal Automation Framework',
    desc: 'Designed, built, and maintained a Java-based UI automation framework (POM, Selenium, TestNG, Maven) for PAX Technology\'s merchant management web portal. Reduced regression execution time from 3 days to 1 day, significantly increasing automation efficiency.',
    tags: ['Java', 'Selenium', 'TestNG', 'Maven', 'POM', 'Allure Reports'],
    githubUrl: '#',
  },
  {
    icon: '🔌',
    status: 'Active', statusClass: 'status-active',
    title: 'Payment API Test Suite',
    desc: 'Developed end-to-end API test suites in Postman for user onboarding, payment processing, and terminal management workflows at PAX Technology. Improved test efficiency by 80% and expanded coverage by 30% across critical payment endpoints.',
    tags: ['Postman', 'REST API', 'API Testing', 'Test Automation'],
    githubUrl: '#',
  },
  {
    icon: '📱',
    status: 'Active', statusClass: 'status-active',
    title: 'Mobile Payment App Testing',
    desc: 'Conducted functional, compatibility, UI/UX, performance, and security testing on the PAX payment mobile app across 10+ Android and iOS devices. Identified critical and major defects, ensuring stable and high-quality releases for end users.',
    tags: ['Appium', 'Android', 'iOS', 'Mobile Testing', 'Performance', 'Security'],
    githubUrl: '#',
  },
  {
    icon: '🏦',
    status: 'Complete', statusClass: 'status-complete',
    title: 'Android Terminal Validation Suite',
    desc: 'Executed regression, integration, and smoke testing on PAX Android payment terminals, validating configuration, payment flows, settlements, reporting, and messaging modules with full alignment to functional requirements and business rules.',
    tags: ['Android', 'Regression Testing', 'Integration Testing', 'Smoke Testing'],
    githubUrl: '#',
  },
  {
    icon: '📚',
    status: 'Complete', statusClass: 'status-complete',
    title: 'QA Process & Knowledge Base',
    desc: 'Led QA knowledge-sharing initiatives and produced 20+ testing and process guides in Confluence, accelerating team onboarding by 50% and improving overall process consistency by 20%. Managed 1,000+ defects and feature requests in JIRA, reducing average defect resolution time by 25%.',
    tags: ['JIRA', 'Zephyr', 'Confluence', 'Agile', 'Documentation'],
    githubUrl: '#',
  },
]

// ── Experience Section ────────────────────────────────────────────────────────
export const experience = [
  {
    company:  'PAX Technology Inc.',
    subtitle: 'Payment solution provider',
    role:     'QA Engineer',
    period:   'Aug 2023 – Present',
    location: 'Jacksonville, FL',
    bullets: [
      'Designed, built, and maintained a Java-based UI automation framework (POM, Selenium, TestNG, Maven) for the merchant management web portal, reducing regression execution time from 3 days to 1 day.',
      'Developed end-to-end API test suites in Postman for user onboarding, payment processing, and terminal management workflows, improving test efficiency by 80% and expanding coverage by 30%.',
      'Conducted functional, compatibility, UI/UX, performance, and security testing on the payment mobile app across 10+ Android and iOS devices, identifying critical and major defects.',
      'Executed regression, integration, and smoke testing on PAX Android payment terminals, validating configuration, payment flows, settlements, reporting, and messaging modules.',
      'Investigated real-time customer issues through detailed log analysis and root-cause investigation, coordinating hotfixes and validating resolutions to minimize customer impact.',
      'Authored and maintained 200+ test plans, test cases, and datasets in Zephyr, Word, and Excel, supporting both manual and automated test execution.',
      'Logged and managed 1,000+ defects and feature requests in JIRA, reducing average defect resolution time by 25%.',
      'Led QA knowledge-sharing initiatives and produced 20+ testing/process guides in Confluence, accelerating team onboarding by 50% and improving process consistency by 20%.',
    ],
  },
]

export const education = [
  {
    school:  'New York University',
    location:'New York, NY',
    degree:  'Master of Science in Information Systems',
    period:  'Sep 2020 – Dec 2022',
  },
  {
    school:  'Binghamton University',
    location:'Binghamton, NY',
    degree:  'Bachelor of Science in Computer Science',
    period:  'Aug 2016 – May 2020',
  },
]
