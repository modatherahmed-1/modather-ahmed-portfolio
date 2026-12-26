export interface NavItem {
  id: string;
  label: string;
}

export interface AboutCard {
  title: string;
  subtitle: string;
  description: string;
  iconName: 'graduation' | 'server' | 'sparkles';
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  summary: string;
  skills: string[];
  iconName: 'server' | 'database' | 'code' | 'layout' | 'container';
  colSpan: 'half' | 'third';
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  status: 'Completed' | 'In Development';
  tagline: string;
  description: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  variant: 'inventory' | 'taskflow';
}

export interface FocusItem {
  index: string;
  title: string;
  description: string;
  iconName: 'layers' | 'webhook' | 'database' | 'shield' | 'code' | 'compass';
}

export const PROFILE = {
  fullName: 'Modather Ahmed',
  firstName: 'MODATHER',
  lastName: 'AHMED',
  intro: "HELLO, I'M",
  title: 'Junior Backend Developer',
  status: 'Open to Internship Opportunities',
  location: 'Menoufia, Egypt',
  university: 'Faculty of Computers and Information – Menoufia University',
  field: 'Computer Science',
  level: 'Second Year Student',
  email: 'modatherahmed400@gmail.com',
  phone: '01556375853',
  githubUrl: 'https://github.com/modatherahmed-1',
  linkedinUrl: 'https://www.linkedin.com/in/modather-ahmed-6788b4413/',
  heroDescription:
    "I'm a Computer Science student passionate about backend development and building efficient, reliable web applications. I enjoy transforming ideas into functional systems using PHP, Laravel, and modern backend technologies.",
  aboutSubheading: 'Building the Logic Behind the Web.',
  aboutParagraphs: [
    "I'm Modather Ahmed, a Computer Science student at the Faculty of Computers and Information, Menoufia University. I'm focused on Backend Development, particularly PHP and Laravel.",
    'I enjoy designing database structures, developing RESTful APIs, implementing authentication and authorization systems, and building applications with organized and maintainable code.',
    "I'm continuously improving my technical skills through practical projects and hands-on learning.",
  ],
  educationDescription:
    'Studying Computer Science fundamentals while developing practical programming and software engineering skills through independent projects.',
  contactText:
    "Have an opportunity, a project idea, or just want to connect? I'd love to hear from you.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CARDS: AboutCard[] = [
  {
    title: 'Computer Science Student',
    subtitle: 'Year 02 · Menoufia University',
    description:
      'Building a solid foundation in algorithms, data structures, OOP, and software engineering principles.',
    iconName: 'graduation',
  },
  {
    title: 'Backend Development',
    subtitle: 'PHP · Laravel · MySQL',
    description:
      'Designing structured databases, RESTful APIs, authentication flows, and role-based access control.',
    iconName: 'server',
  },
  {
    title: 'Continuous Learning',
    subtitle: 'Hands-on Growth',
    description:
      'Strengthening problem-solving and clean code habits every day by building practical backend projects.',
    iconName: 'sparkles',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: 'BACKEND',
    code: '01 / SERVER & API',
    summary:
      'Architecting structured server-side logic, secure endpoints, and role-aware web applications.',
    skills: [
      'PHP',
      'Laravel',
      'RESTful APIs',
      'Laravel Sanctum',
      'Authentication & Authorization',
    ],
    iconName: 'server',
    colSpan: 'half',
  },
  {
    id: 'database',
    title: 'DATABASE',
    code: '02 / DATA LAYER',
    summary:
      'Modeling normalized relational schemas, clean migrations, and efficient Eloquent queries.',
    skills: [
      'MySQL',
      'Database Design',
      'Relationships',
      'Migrations',
      'Eloquent ORM',
    ],
    iconName: 'database',
    colSpan: 'half',
  },
  {
    id: 'programming',
    title: 'PROGRAMMING',
    code: '03 / FOUNDATIONS',
    summary:
      'Core programming languages and object-oriented thinking applied across coursework and projects.',
    skills: ['C++', 'Object-Oriented Programming'],
    iconName: 'code',
    colSpan: 'third',
  },
  {
    id: 'frontend',
    title: 'FRONTEND & STYLING',
    code: '04 / INTERFACE',
    summary:
      'Crafting clean, responsive user interfaces and utility-first layouts to pair with backend systems.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    iconName: 'layout',
    colSpan: 'third',
  },
  {
    id: 'devops-tools',
    title: 'DEVOPS & TOOLS',
    code: '05 / WORKFLOW',
    summary:
      'Containerization, version control, API testing, and everyday backend development tooling.',
    skills: ['Docker', 'Git', 'GitHub', 'Postman', 'VS Code'],
    iconName: 'container',
    colSpan: 'third',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'inventory-management-system',
    index: '01',
    name: 'Inventory Management System',
    status: 'Completed',
    tagline: 'Laravel Role-Based Inventory Application',
    description:
      'A Laravel-based inventory management application designed to organize inventory operations and manage users with different permissions.',
    features: [
      'Admin and Employee Roles',
      'Authentication and Authorization',
      'Role-Based Access Control',
      'Inventory Management',
      'Soft Deletes',
      'User Activation and Deactivation',
      'Database Relationships',
      'Arabic RTL Interface',
    ],
    techStack: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/modatherahmed-1/inventory-management-system',
    variant: 'inventory',
  },
  {
    id: 'taskflow-management-system',
    index: '02',
    name: 'TaskFlow Management System',
    status: 'In Development',
    tagline: 'Backend-Focused Task Management REST API',
    description:
      'A backend-focused task management REST API designed to manage tasks, employees, assignments, and subtasks.',
    features: [
      'RESTful API Architecture',
      'Laravel Sanctum Authentication',
      'Admin and Employee Roles',
      'Task Management',
      'Multiple Task Assignees',
      'Subtask Management',
      'Database Relationships',
      'Request Validation',
      'JSON API Responses',
    ],
    techStack: ['PHP', 'Laravel', 'MySQL', 'Laravel Sanctum'],
    githubUrl: 'https://github.com/modatherahmed-1/taskflow-management-system',
    variant: 'taskflow',
  },
];

export const FOCUS_ITEMS: FocusItem[] = [
  {
    index: '01',
    title: 'Advanced Laravel Development',
    description:
      'Deepening mastery of service layers, middleware, policies, validation, and expressive Eloquent patterns.',
    iconName: 'layers',
  },
  {
    index: '02',
    title: 'RESTful API Development',
    description:
      'Designing predictable endpoints, consistent JSON response contracts, and reliable token-based authentication.',
    iconName: 'webhook',
  },
  {
    index: '03',
    title: 'Database Architecture',
    description:
      'Structuring relational schemas, indexing thoughtfully, and maintaining integrity across complex relationships.',
    iconName: 'database',
  },
  {
    index: '04',
    title: 'Backend Security',
    description:
      'Practicing safe authorization boundaries, input validation, protected routes, and credential hygiene.',
    iconName: 'shield',
  },
  {
    index: '05',
    title: 'Clean Code',
    description:
      'Writing readable, modular, and maintainable PHP and Laravel code that scales clearly with new features.',
    iconName: 'code',
  },
  {
    index: '06',
    title: 'Software Engineering Fundamentals',
    description:
      'Applying computer science core concepts, version control discipline, and structured problem-solving.',
    iconName: 'compass',
  },
];
