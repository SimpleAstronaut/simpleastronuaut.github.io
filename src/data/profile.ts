/**
 * ============================================================================
 * Mengchen Liu — Personal Resume & Academic Portfolio Configuration
 * ============================================================================
 * Edit this single file to update both the Homepage (/) and Printable CV (/cv).
 * 修改本文件即可同步更新个人主页和可打印的 CV 页面。
 *
 * Tips:
 * 1. Replace placeholder text wrapped in [...] with your actual details.
 * 2. Put your portrait photo at `public/avatar.jpg` and set `avatar: '/avatar.jpg'`.
 * 3. Put your compiled PDF resume at `public/cv.pdf` and set `cvPdf: '/cv.pdf'`.
 */

export interface SocialLink {
  label: string;
  href: string;
  icon: 'email' | 'github' | 'scholar' | 'linkedin' | 'orcid' | 'rss';
}

export interface NewsItem {
  date: string;
  text: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  gpa?: string;
  advisor?: string;
  highlights: string[];
  coursework?: string[];
}

export interface PublicationItem {
  title: string;
  authors: string[]; // "Mengchen Liu" will be highlighted automatically
  venue: string;
  year: string;
  status?: string;
  summary: string;
  links?: {
    pdf?: string;
    code?: string;
    arxiv?: string;
    project?: string;
  };
  bibtex?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Industry' | 'Research' | 'Teaching';
  highlights: string[];
  tech?: string[];
}

export interface ProjectItem {
  title: string;
  period: string;
  category: string;
  summary: string;
  highlights: string[];
  tech: string[];
  github?: string;
  demo?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AwardItem {
  title: string;
  issuer: string;
  year: string;
  note?: string;
}

export const profile = {
  name: 'Mengchen Liu',
  chineseName: '刘梦辰', // 如果不是这两个字请修改 / Update or clear if preferred
  initials: 'ML',
  tagline: 'Software Engineering & Computing Systems · Prospective M.Sc. / M.Phil. Applicant',
  location: 'Beijing, China',
  statusBadge: 'Open to Global SWE Roles & 2026/2027 HK / Macau / Overseas Graduate Admissions',
  email: 'escscience@163.com',
  githubUsername: 'SimpleAstronaut',
  // Set to '/avatar.jpg' after placing your portrait image in public/avatar.jpg
  avatar: '' as string,
  // Set to '/cv.pdf' after placing your PDF resume in public/cv.pdf
  cvPdf: '' as string,

  siteTitle: 'Mengchen Liu — Resume, Research & Blog',
  siteDescription:
    'Personal academic homepage, curriculum vitae, and technical blog of Mengchen Liu. Focused on software engineering, computing systems, and applied AI.',

  bio: [
    'I am Mengchen Liu, a computer science and engineering student passionate about building reliable software systems and exploring research problems at the intersection of systems engineering and applied machine learning.',
    'I am currently preparing for international software engineering roles as well as postgraduate applications (M.Sc. / M.Phil.) to universities in Hong Kong, Macau, and overseas. On this site, I share my academic background, engineering projects, curriculum vitae, and technical notes.',
  ],

  quickFacts: [
    { label: 'Focus', value: 'Software Systems · Applied AI · Full-Stack Engineering' },
    { label: 'Targets', value: 'Global Tech Roles & HK / Macau / Overseas Grad Programs' },
    { label: 'Languages', value: 'English (Professional) · Mandarin (Native)' },
  ],

  researchInterests: [
    'Distributed & Cloud Systems',
    'Machine Learning Systems',
    'Embedded & Edge Computing',
    'Software Engineering & Tooling',
  ],

  socials: [
    {
      label: 'Email',
      href: 'mailto:escscience@163.com',
      icon: 'email',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/SimpleAstronaut',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com', // Replace with your LinkedIn profile URL
      icon: 'linkedin',
    },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com', // Replace with your Scholar profile URL
      icon: 'scholar',
    },
  ] as SocialLink[],

  news: [
    {
      date: '2026.12',
      text: 'Launched my personal academic homepage and Markdown technical blog on GitHub Pages.',
    },
    {
      date: '2026.10',
      text: 'Actively preparing applications for 2027 M.Sc. / M.Phil. programs (HK, Macau, Overseas) and international engineering internships.',
    },
    {
      date: '2026.06',
      text: '[Add milestone: e.g., Completed undergraduate research project / internship / English proficiency test.]',
    },
  ] as NewsItem[],

  education: [
    {
      institution: '[Your University Name — e.g., North China University of Technology]',
      location: 'Beijing, China',
      degree: 'B.Eng. in [Your Major — e.g., Computer Science and Technology]',
      period: 'Sep 2022 – Jun 2026 (Expected)',
      gpa: 'GPA: [X.XX / 4.00] (Top [XX]%)',
      highlights: [
        'Honors & Scholarships: [e.g., First-Class Academic Excellence Scholarship (2024, 2025)].',
        'Thesis / Capstone: [Brief one-line title of your graduation thesis or undergraduate research].',
      ],
      coursework: [
        'Data Structures & Algorithms',
        'Operating Systems',
        'Computer Networks',
        'Computer Architecture',
        'Database Systems',
        'Machine Learning',
      ],
    },
  ] as EducationItem[],

  publications: [
    {
      title: '[Sample Entry — Replace with Your Paper / Preprint / Technical Report Title]',
      authors: ['Mengchen Liu', 'Co-Author Name', 'Advisor Name'],
      venue: 'Technical Report / Manuscript in Preparation',
      year: '2026',
      status: 'Template',
      summary:
        'Replace this entry in src/data/profile.ts with your actual publication, workshop paper, patent, or undergraduate thesis summary. Clicking BibTeX lets professors copy your citation in one click.',
      links: {
        code: 'https://github.com/SimpleAstronaut',
      },
      bibtex: `@misc{liu2026sample,
  author = {Liu, Mengchen and Co-Author, Name},
  title  = {Sample Paper or Technical Report Title},
  year   = {2026},
  note   = {Manuscript in preparation}
}`,
    },
  ] as PublicationItem[],

  experience: [
    {
      role: '[Software Engineering Intern — Replace with Your Internship / Lab Role]',
      organization: '[Company or Research Laboratory Name]',
      location: '[City, Country / Remote]',
      period: '[MMM YYYY] – [MMM YYYY]',
      type: 'Industry',
      highlights: [
        'Designed and implemented [core module/service] using [Tech Stack], improving [latency/throughput/reliability metric] by [XX]%.',
        'Collaborated with cross-functional engineers through code reviews, automated CI/CD testing, and technical design docs.',
        'Delivered production-ready documentation and observability dashboards to reduce debugging turnaround time.',
      ],
      tech: ['TypeScript', 'Python', 'C/C++', 'Docker', 'Git'],
    },
    {
      role: '[Undergraduate Research Assistant — Replace with Your Lab Experience]',
      organization: '[Lab Name, Department]',
      location: 'Beijing, China',
      period: '[MMM YYYY] – Present',
      type: 'Research',
      highlights: [
        'Conducted literature reviews and reproducible benchmark experiments on [specific research topic].',
        'Built an end-to-end evaluation pipeline in Python/PyTorch to measure accuracy, memory footprint, and runtime efficiency.',
      ],
      tech: ['Python', 'PyTorch', 'Linux', 'LaTeX'],
    },
  ] as ExperienceItem[],

  projects: [
    {
      title: '[Featured Engineering Project — e.g., Distributed Task Scheduler]',
      period: '2026',
      category: 'Systems & Backend',
      summary:
        'Replace with your strongest GitHub project. Focus on concrete system architecture, trade-offs, and measurable results.',
      highlights: [
        'Architected modular API and worker runtime with fault-tolerant retries and clean observability.',
        'Wrote unit and integration test suites with automated GitHub Actions verification.',
      ],
      tech: ['Go / Rust / TypeScript', 'PostgreSQL', 'Docker', 'REST API'],
      github: 'https://github.com/SimpleAstronaut',
    },
    {
      title: '[Featured Research / AI Project — e.g., Efficient Inference Toolkit]',
      period: '2025 – 2026',
      category: 'Applied AI & Research',
      summary:
        'Replace with an academic or open-source project demonstrating analytical depth, experimentation, and reproducible code.',
      highlights: [
        'Evaluated baseline vs. proposed methods across public benchmarks with clear ablation studies.',
        'Packaged reproducible training and evaluation scripts with thorough English documentation.',
      ],
      tech: ['Python', 'PyTorch', 'NumPy', 'Markdown'],
      github: 'https://github.com/SimpleAstronaut',
    },
  ] as ProjectItem[],

  skills: [
    {
      category: 'Programming Languages',
      items: ['Python', 'C / C++', 'TypeScript / JavaScript', 'SQL', 'Shell / Bash'],
    },
    {
      category: 'Engineering & Systems',
      items: ['Linux', 'Git & GitHub Actions', 'Docker', 'Node.js', 'REST / Web Services'],
    },
    {
      category: 'Research & Academic Tools',
      items: ['PyTorch', 'LaTeX', 'Markdown / KaTeX', 'Data Analysis & Visualization'],
    },
    {
      category: 'Languages & Standardized Tests',
      items: [
        'English (Working Proficiency — Add IELTS / TOEFL score)',
        'Mandarin Chinese (Native)',
        'GRE (Optional — Add score if applicable)',
      ],
    },
  ] as SkillGroup[],

  awards: [
    {
      title: '[Academic Scholarship / Competition Award]',
      issuer: '[University / Organization]',
      year: '2025',
      note: 'Update in src/data/profile.ts with your honors, ACM/MCM/MCM-ICM, or Dean’s List awards.',
    },
    {
      title: '[English Proficiency — e.g., IELTS 7.5 / TOEFL 105]',
      issuer: '[British Council / ETS]',
      year: '2026',
      note: 'Especially valuable for Hong Kong, Macau, and overseas university applications.',
    },
  ] as AwardItem[],
};
