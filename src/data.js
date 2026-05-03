// ─── data.js ─────────────────────────────────────────────────────────────────

// ── Identity ──────────────────────────────────────────────────────────────────
export const personal = {
  name:         'Qiqi Liang',
  role:         'QA Automation Engineer',
  eyebrow:      'Open to new opportunities — QA/SDET',
  email:        'qliang041@gmail.com',
  phone:        '(646) 204-9341',
  linkedinUrl:  'https://www.linkedin.com/in/qiqiliangmaggie/',
  linkedinLabel:'linkedin.com/in/qiqiliangmaggie',
  githubUrl:    'https://github.com/qliang8',
  githubLabel:  'github.com/qliang8',
  resumeUrl:    '/Qiqi Liang Resume.pdf',
}

// ── Hero ──────────────────────────────────────────────────────────────────────
export const heroTagline = 'I build automation frameworks\nthat help payment products ship faster.'

export const heroBio =
  'QA Automation Engineer with 3 years at PAX Technology building automation frameworks ' +
  'for payment products — Android POS terminals, web merchant portals, and AI-assisted reporting. ' +
  'CS and Information Systems background; equally comfortable designing test architecture ' +
  'and collaborating across dev, product, and sales to keep releases on track.'

export const heroRoles = ['UI · Mobile · API Automation', 'AI-Powered QA', 'Python & Java', 'CI/CD']

export const stats = [
  { num: '2+',  label: 'Years at PAX'            },
  { num: '30+', label: 'Critical Defects Caught'  },
  { num: '200+',label: 'Test Cases Authored'       },
  { num: '99%', label: 'Onboarding Success Rate'  },
]

export const heroStats = [
  { num: '2+',  label: 'years exp'  },
  { num: '3',   label: 'products'   },
  { num: '200+',label: 'test cases' },
]

// ── About ─────────────────────────────────────────────────────────────────────
export const aboutBio = [
  "I'm a QA Automation Engineer with 3 years at PAX Technology, where I build automation frameworks for payment applications — from Android POS terminals to web merchant portals and AI-assisted reporting.",
  "My background spans both Computer Science and Information Systems, which means I'm as comfortable designing test architecture as I am collaborating across dev, product, and sales to keep releases on track.",
  "I'm looking for a QA or SDET role where I can keep pushing automation further — especially at the intersection of mobile testing, API validation, and AI-powered tooling.",
]

export const aboutHighlights = [
  { num: '2+',  label: 'Years Experience'         },
  { num: '30+', label: 'Defects Caught'            },
  { num: '200+',label: 'Test Cases'                },
  { num: '99%', label: 'Onboarding Rate'           },
]

export const education = [
  {
    school:  'New York University',
    location:'New York, NY',
    degree:  'M.S. Information Systems',
    period:  'Sep 2020 – Dec 2022',
  },
  {
    school:  'Binghamton University',
    location:'Binghamton, NY',
    degree:  'B.S. Computer Science',
    period:  'Aug 2016 – May 2020',
  },
]

// ── Skills ────────────────────────────────────────────────────────────────────
export const skillCategories = [
  {
    name: 'Programming Languages',
    subtitle: 'Daily development use',
    tags: [
      { name: 'Java',       level: 'core',     tip: 'Automation framework main language' },
      { name: 'Python',     level: 'core',     tip: 'Mobile automation scripts' },
      { name: 'Bash',       level: 'core',     tip: 'ADB and environment config scripts' },
      { name: 'SQL',        level: 'core',     tip: 'Data validation and queries' },
      { name: 'JavaScript', level: 'familiar', tip: 'Cypress / Playwright testing' },
      { name: 'TypeScript', level: 'familiar', tip: 'Type-safe test code' },
      { name: 'Kotlin',     level: 'familiar', tip: 'Android app understanding' },
      { name: 'HTML',       level: 'familiar' },
      { name: 'CSS',        level: 'familiar' },
    ],
  },
  {
    name: 'Mobile & Web Testing',
    subtitle: 'End-to-end automation',
    tags: [
      { name: 'Appium',         level: 'core',     tip: 'Android POS mobile automation' },
      { name: 'Selenium',       level: 'core',     tip: 'Web UI automation framework' },
      { name: 'ADB',            level: 'core',     tip: 'Device control and memory monitoring' },
      { name: 'Pytest',         level: 'core',     tip: 'Python test framework' },
      { name: 'TestNG',         level: 'core',     tip: 'Java test suite management' },
      { name: 'Playwright',     level: 'familiar', tip: 'Modern web automation' },
      { name: 'Cypress',        level: 'familiar' },
      { name: 'Robot Framework',level: 'familiar' },
      { name: 'JUnit',          level: 'familiar' },
      { name: 'Cucumber',       level: 'familiar' },
    ],
  },
  {
    name: 'API & Performance Testing',
    subtitle: 'Interface validation and load',
    tags: [
      { name: 'REST Assured', level: 'core',     tip: 'Java API automation testing' },
      { name: 'Postman',      level: 'core',     tip: 'API debugging and manual validation' },
      { name: 'JMeter',       level: 'core',     tip: 'Load and performance testing' },
      { name: 'Maven',        level: 'familiar', tip: 'Java project build management' },
      { name: 'Gradle',       level: 'familiar' },
    ],
  },
  {
    name: 'DevOps & Tools',
    subtitle: 'CI/CD and team collaboration',
    tags: [
      { name: 'Git',            level: 'core',     tip: 'Version control daily use' },
      { name: 'JIRA',           level: 'core',     tip: 'Bug tracking and project management' },
      { name: 'Confluence',     level: 'core',     tip: 'Test documentation and knowledge base' },
      { name: 'Zephyr',         level: 'core',     tip: 'Test case management' },
      { name: 'Claude Code',    level: 'core',     tip: 'AI-driven test automation' },
      { name: 'Jenkins',        level: 'familiar' },
      { name: 'GitHub Actions', level: 'familiar' },
      { name: 'Docker',         level: 'familiar' },
      { name: 'AWS',            level: 'familiar' },
      { name: 'Kubernetes',     level: 'familiar' },
    ],
  },
]

// ── Projects ──────────────────────────────────────────────────────────────────
export const projects = [
  {
    type:    'Mobile · Android',
    title:   'Android POS Payment Automation',
    metrics: ['4→2 days cycle', '40→75 cases', '30+ defects caught'],
    bullets: [
      'Designed E2E automated suite with Python, Pytest, and Appium to validate payment flows across multiple transaction types, catching 30+ critical defects before production',
      'Expanded coverage from 40 to 75 test cases and cut testing cycle from 4 days to 2 days via parallel execution and flaky test elimination',
      'Integrated card payment simulators and ADB for automated physical card reading and end-to-end transaction validation across regression, stress, and edge case scenarios',
      'Built real-time PyHTML reporting with ADB-based device memory and CPU monitoring to identify performance regressions before release',
    ],
    tags: [
      { name: 'Python',  level: 'core' },
      { name: 'Pytest',  level: 'core' },
      { name: 'Appium',  level: 'core' },
      { name: 'ADB',     level: 'sec'  },
      { name: 'PyHTML',  level: 'sec'  },
    ],
  },
  {
    type:    'Web · API',
    title:   'Merchant Management Portal Automation',
    metrics: ['3→1 day regression', '99% onboarding', '+30% coverage'],
    bullets: [
      'Designed layered automation suite with Java, Selenium, REST Assured, and TestNG covering onboarding, access control, and device management',
      'Reduced regression testing from 3 days to 1 day and increased E2E coverage by 30%, enabling faster and more reliable release cycles',
      'Built data-driven API layer with parameterized positive, negative, and boundary scenarios verifying data integrity across Reseller and Merchant modules',
      'Built POM-based UI layer targeting high-risk flows — login, merchant creation, and terminal management — achieving 99% onboarding success rate',
    ],
    tags: [
      { name: 'Java',         level: 'core' },
      { name: 'Selenium',     level: 'core' },
      { name: 'REST Assured', level: 'core' },
      { name: 'TestNG',       level: 'sec'  },
      { name: 'Maven',        level: 'sec'  },
      { name: 'POM',          level: 'sec'  },
    ],
  },
  {
    type:    'AI · Automation',
    title:   'AI-Powered Test Report Automation',
    metrics: ['30→2 min report', '1hr+ per sprint', '100% adopted'],
    bullets: [
      'Developed AI-powered automation skill using Claude Sonnet 4.6 with Jira MCP to auto-generate structured test report templates in Confluence',
      'Reduced report creation from 30 minutes to under 2 minutes using structured system instructions, tool configuration, and output formatting rules',
      'Adopted as the QA team\'s standard reporting tool, saving 1+ hours per sprint by eliminating repetitive Jira data copy-paste',
    ],
    tags: [
      { name: 'Claude Sonnet', level: 'core' },
      { name: 'Jira MCP',      level: 'core' },
      { name: 'Confluence',    level: 'sec'  },
      { name: 'AI Automation', level: 'sec'  },
    ],
  },
]

// ── Experience ────────────────────────────────────────────────────────────────
export const experience = [
  {
    company:  'PAX Technology Inc.',
    subtitle: 'Payment solution provider',
    role:     'QA Engineer',
    period:   'Aug 2023 – Present',
    location: 'Jacksonville, FL',
    scope:    'Covering three product lines — Android POS terminals, a web-based merchant management portal, and an AI-powered reporting tool — across functional, regression, performance, and security testing.',
    bullets: [
      'Built automation frameworks across mobile (Python/Appium), web (Java/Selenium), and API (REST Assured) layers, identifying 30+ payment-critical defects before production across multiple release cycles',
      'Conducted multi-platform QA on 10+ Android devices, validating payment, settlement, and reporting modules against functional requirements and business rules',
      'Architected and maintained a test documentation framework with 200+ test plans and datasets in Zephyr and Jira, standardizing execution and improving reusability across project phases',
      'Mentored new QA team members with 10+ Confluence training guides; collaborated with dev, product, and sales teams to establish a cross-team notification process that prevented recurring automation breakages',
    ],
  },
]
