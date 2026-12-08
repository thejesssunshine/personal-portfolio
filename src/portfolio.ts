export const contact = { email: 'jyoti8066@gmail.com', phone: '+91-9340746885', linkedin: 'https://www.linkedin.com/in/jyoti-rani1' };

export const projects = [
  {
    slug: 'unified-plant-tpm', title: 'Unified Plant / TPM Portal', category: 'ENTERPRISE PLATFORM', system: 'PLANT VISIBILITY',
    intro: 'A centralized industrial management platform for approximately 28 departments across SMS-2 and SMS-3.',
    overview: 'The portal brings manufacturing, maintenance and operational reporting together. It replaces disconnected spreadsheet workflows with a shared view of plant information and automates the preparation of recurring reports.',
    stack: ['Python', 'Django', 'PostgreSQL', 'HTMX', 'Alpine.js', 'JavaScript'],
    features: [
      ['Plant-wide operations', 'Production, maintenance, quality, safety, ISO, delay and spare management in one platform.'],
      ['Operational improvement', 'TPM, OEE, FMEA, CAPA and KPI modules support performance tracking and corrective actions.'],
      ['Department workflows', 'Includes CMC and Dakshata alongside plant-specific reporting workflows.'],
      ['Excel and automated reporting', 'Processes Excel inputs and supports 8–10 automated reports. The reporting time target is 5–10 minutes, compared with a stated 3–5 hour manual baseline.'],
    ],
    metrics: [['~28', 'Departments in scope'], ['8–10', 'Automated reports'], ['5–10 min', 'Reporting time target']],
  },
  {
    slug: 'spm-planning', title: 'SPM Planning Portal', category: 'PRODUCTION PLANNING', system: 'MATERIAL ALLOCATION',
    intro: 'Production scheduling and material allocation for Plate, Rail and SPM workflows.',
    overview: 'The portal gives production planners a shared view of billet and slab inputs, material allocation and schedules for Plate, Rail and SPM. It connects the input requirements with the planned production runs.',
    stack: ['Python', 'SQL', 'Web development'],
    features: [
      ['Production scheduling', 'Plans Plate, Rail and SPM production around material combinations, customer requirements and operating constraints.'],
      ['Billet and slab inputs', 'Captures the material inputs needed for production plans.'],
      ['Material allocation', 'Connects material availability to scheduled runs. The project targeted 95% workflow automation and an 80% reduction in manual planning and data-processing effort.'],
      ['Planning dashboards', 'Supports production monitoring and line-level scheduling, with a planning accuracy target of 90%.'],
    ],
  },
  {
    slug: 'pgp-portal', title: 'PGP Portal', category: 'OPERATIONAL MONITORING', system: 'SHIFT MONITORING',
    intro: 'Shift-wise monitoring and KPI reporting for the Producer Gas Plant and Electric Arc Furnace.',
    overview: 'The PGP Portal organizes operating records for the Producer Gas Plant and Electric Arc Furnace. Shift-wise logging, historical records and KPI dashboards give operators and reviewers a common view of plant activity.',
    stack: ['Python', 'Flask', 'SQL', 'JavaScript'],
    features: [
      ['Shift logs', 'Digitizes PGP and EAF logs with structured data entry by shift. The project targeted 90% data accuracy.'],
      ['Role-based access', 'Uses RBAC to distinguish permissions for different user roles.'],
      ['Historical records and KPIs', 'Keeps past logs available for review and tracks operating parameters in KPI dashboards. The project targeted 95% automation of routine reporting.'],
      ['CSV exports and reporting', 'Automates log consolidation, CSV exports and operational reports, with a target of 75% less repetitive documentation.'],
    ],
  },
  {
    slug: 'plate-mill-yard', title: 'Plate Mill Yard Management', category: 'DIGITAL INVENTORY', system: 'SPATIAL INVENTORY',
    intro: 'A digital inventory and material tracking tool with interactive 2D and 3D views of CD and DE bays.',
    overview: 'This project translates the physical layout of a plate mill yard into a digital inventory. The spatial view connects material records with their locations in the CD and DE bays, so the inventory can be explored as a yard rather than as a spreadsheet alone.',
    stack: ['Python', 'Flask', 'JavaScript', 'HTML/CSS'],
    features: [
      ['Digital inventory', 'Organizes plate inventory into a searchable material record structure.'],
      ['CD and DE bays', 'Maps plate storage and stacking positions across CD and DE bays. The centralized workflow targeted 95% automation.'],
      ['Material tracking', 'Tracks plate locations and movements, with targets of 85% tracking accuracy and 80% less manual coordination.'],
      ['Interactive yard visualization', 'Offers both a plan view and an isometric view of the yard. The demo lets you filter by bay, rotate the 3D view and inspect example stacks.'],
    ],
  },
];

export const experience = [
  { company: 'Jindal Steel Ltd.', role: 'Trainee', dates: 'Dec 2025 – Present', text: 'Developed Python applications for production planning, operational monitoring and material management, targeting 95% workflow automation. Built SQL dashboards and automated reports with a target of reducing manual processing by 80%.' },
  { company: 'JSW Steel', role: 'Information Technology Engineering Trainee', dates: 'Dec 2021 – May 2022', text: 'Used Manufacturing Execution Systems (MES) to monitor manufacturing workflows, production records and material traceability. Supported digital production tracking and operational reporting.' },
  { company: 'Ardent Computech Pvt. Ltd.', role: 'Trainee', dates: 'Jun – Jul 2018', text: 'Developed a diabetes prediction model using logistic regression in R, including data preprocessing, exploratory analysis and predictive modeling.' },
];

export const skills = [
  { area: 'Languages & web', items: ['Python', 'SQL', 'JavaScript', 'HTML', 'CSS', 'R'] },
  { area: 'Frameworks & data', items: ['Flask', 'Django', 'Node.js', 'PostgreSQL', 'MySQL', 'Relational databases', 'Backend development', 'Role-based access control'] },
  { area: 'Industrial & tooling', items: ['MES', 'SAP ABAP', 'Microsoft Excel', 'Microsoft Office', 'Visual Studio Code', 'CSV', 'Git', 'Process automation', 'Data analytics', 'KPI dashboards', 'Inventory management', 'Reporting'] },
];

export const activities = [
  'Cloud Computing Workshop — five days, organized by Microsoft, Hyderabad, at O.P. Jindal University.',
  'Python Programming Workshop — three days, organized by the ACM Community at O.P. Jindal University.',
  'Head of Event Logistics & Operations Coordination — led planning, logistics and cross-team coordination for the annual college fest.',
  'Participated in the Industry-Academia Conclave at O.P. Jindal University, Raigarh.',
];
