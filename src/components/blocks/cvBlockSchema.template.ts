
import type { Template } from 'tinacms'

export const cvBlockSchema: Template = {
  name: 'cv',
  label: 'Curriculum Vitae',

  fields: [
    {
      type: 'string',
      label: 'Eyebrow',
      name: 'eyebrow',
    },
    {
      type: 'string',
      label: 'Section Title',
      name: 'sectionTitle',
    },
    {
      type: 'string',
      label: 'Section Description',
      name: 'sectionDescription',
      ui: {
        component: 'textarea',
      },
    },
    {
      type: 'object',
      label: 'Personal Information',
      name: 'personalInfo',
      fields: [
        { type: 'string', label: 'Full Name', name: 'name' },
        { type: 'string', label: 'Professional Role', name: 'role' },
        { type: 'string', label: 'Phone', name: 'phone' },
        { type: 'string', label: 'Email', name: 'email' },
        { type: 'string', label: 'GitHub URL', name: 'githubUrl' },
        { type: 'string', label: 'LinkedIn URL', name: 'linkedinUrl' },
        { type: 'string', label: 'Header Label', name: 'headerLabel' },
      ],
    },
    {
      type: 'object',
      label: 'Profile',
      name: 'profile',
      fields: [
        { type: 'string', label: 'Section Title', name: 'title' },
        { type: 'string', label: 'Section Number', name: 'number' },
        {
          type: 'string',
          label: 'Description',
          name: 'description',
          ui: {
            component: 'textarea',
          },
        },
      ],
    },
    {
      type: 'object',
      label: 'Technical Skills',
      name: 'skills',
      list: true,
      ui: {
        itemProps: (item) => ({
          label: item?.category || 'Skill Category',
        }),
      },
      fields: [
        { type: 'string', label: 'Category', name: 'category' },
        {
          type: 'string',
          label: 'Skills',
          name: 'items',
          ui: {
            component: 'textarea',
          },
        },
      ],
    },
    {
      type: 'object',
      label: 'Experience',
      name: 'experience',
      list: true,
      ui: {
        itemProps: (item) => ({
          label: item?.role || 'Experience',
        }),
      },
      fields: [
        { type: 'string', label: 'Role', name: 'role' },
        { type: 'string', label: 'Company', name: 'company' },
        { type: 'string', label: 'Period', name: 'period' },
        {
          type: 'string',
          label: 'Responsibilities',
          name: 'points',
          list: true,
        },
      ],
    },
    {
      type: 'object',
      label: 'Projects',
      name: 'projects',
      list: true,
      ui: {
        itemProps: (item) => ({
          label: item?.name || 'Project',
        }),
      },
      fields: [
        { type: 'string', label: 'Project Name', name: 'name' },
        { type: 'string', label: 'Subtitle', name: 'subtitle' },
        { type: 'number', label: 'Stars', name: 'stars' },
        { type: 'string', label: 'Technology Stack', name: 'stack' },
        {
          type: 'string',
          label: 'Project Description / Highlights',
          name: 'points',
          list: true,
        },
        { type: 'string', label: 'Project URL', name: 'link' },
      ],
    },
    {
      type: 'object',
      label: 'Education',
      name: 'education',
      fields: [
        { type: 'string', label: 'Section Title', name: 'title' },
        { type: 'string', label: 'Section Number', name: 'number' },
        { type: 'string', label: 'Degree', name: 'degree' },
        { type: 'string', label: 'Subject', name: 'subject' },
        { type: 'string', label: 'Institution', name: 'institution' },
        { type: 'string', label: 'Period', name: 'period' },
        { type: 'string', label: 'Additional Activity', name: 'activity' },
      ],
    },
    {
      type: 'object',
      label: 'CV Footer',
      name: 'footer',
      fields: [
        { type: 'string', label: 'Footer Quote', name: 'quote' },
        { type: 'string', label: 'Footer Caption', name: 'caption' },
      ],
    },
  ],

  ui: {
    defaultItem: {
      eyebrow: 'Professional Profile',
      sectionTitle: 'Curriculum Vitae',
      sectionDescription:
        'A journey through my experience, technical skills, open-source contributions and passion for building digital products.',

      personalInfo: {
        name: 'Milan Pramod',
        role: 'Full-Stack Engineer & Developer',
        phone: '+91 79027 08908',
        email: 'milanpramod99@gmail.com',
        githubUrl: 'https://github.com/shadowmkj',
        linkedinUrl: 'https://linkedin.com/in/milanpramod',
        headerLabel: 'SOFTWARE ENGINEERING',
      },

      profile: {
        title: 'Profile',
        number: '01',
        description:
          'Full-Stack Engineer and CS Undergraduate with 5+ years of software development experience building production-ready SaaS applications and high-concurrency systems. Proficient across Next.js, Node.js, and TypeScript, with active hands-on experience building low-level systems in Rust and AI applications using RAG architecture.',
      },

      skills: [
        {
          category: 'Languages',
          items: 'Rust, TypeScript, JavaScript, Go, Python, PHP, Dart',
        },
        {
          category: 'Frontend',
          items: 'React, Next.js, Tailwind CSS',
        },
        {
          category: 'Backend & Databases',
          items: 'Node.js, Express.js, Laravel',
        },
        {
          category: 'Tools & Core Concepts',
          items: 'Git, Docker, REST APIs, RAG, OAuth, JWT',
        },
      ],

      experience: [
        {
          role: 'Freelance Full Stack Developer',
          company: 'Independent',
          period: '2021 – Present',
          points: [
            'Architected and deployed end-to-end web applications for multiple clients, maintaining high uptime and optimizing core web vitals.',
            'Managed search engine presence, technical SEO, and content indexing for a specialized security equipment platform, improving search visibility and organic discovery.',
            'Engineered secure RESTful APIs and authentication systems handling concurrent multi-tenant database requests.',
            'Delivered production-ready SaaS applications with a focus on performance, scalability, and maintainable codebases.',
          ],
        },
      ],

      projects: [
        {
          name: 'leetrs',
          subtitle: 'Terminal LeetCode CLI & TUI Engine',
          stars: '93',
          stack: 'Rust, GraphQL',
          points: [
            'Built an interactive terminal-based LeetCode workspace with instant fuzzy search, difficulty/tag filtering, and native Neovim split integration.',
            'Implemented automated cross-browser cookie extraction across Chromium and Gecko browsers for zero-friction authentication.',
            'Developed an asynchronous test runner and solution submission pipeline providing real-time runtime and memory performance benchmarks.',
          ],
          link: 'https://github.com/shadowmkj/leetrs',
        },
        {
          name: 'Ratatui',
          subtitle: 'Terminal UI Library in Rust',
          stars: '23000',
          stack: 'Rust',
          points: [
            'Contributed to the core Ratatui library, adding Marker support (Braille, Octant, HalfBlock, Quadrant) to the Sparkline widget.',
            'Engineered 2-column pseudo-pixel rendering to double horizontal data density while maintaining 100% backward compatibility and test coverage.',
          ],
          link: 'https://github.com/ratatui/ratatui',
        },
        {
          name: 'Botify',
          subtitle: 'WhatsApp Messaging Automation Platform',
          stack: 'TypeScript, Node.js, BullMQ, Redis',
          points: [
            'Engineered a concurrent WhatsApp workflow automation engine to streamline business communication.',
            'Implemented event-driven message queues to process outbound and inbound messages reliably without rate-limit throttling.',
            'Designed the system architecture for high availability and scalability across multiple concurrent sessions.',
          ],
          link: 'https://github.com/shadowmkj',
        },
        {
          name: 'Restaurant Ordering & SaaS Platform',
          subtitle: 'Multi-tenant Restaurant Management',
          stack: 'VueJS, Laravel, Tailwind CSS',
          points: [
            'Architected a multi-tenant SaaS platform featuring isolated tenant data and dynamic routing.',
            'Developed a complete restaurant ordering solution including administration, business management features, and real-time order tracking.',
          ],
        },
        {
          name: 'SyllabiQ',
          subtitle: 'Academic Chat Assistant',
          stack: 'Python, RAG, Vector Database, LLMs',
          points: [
            'Built an AI-powered academic assistant leveraging RAG to provide contextual answers to syllabus-based questions.',
            'Optimized document chunking strategies and implemented a semantic retrieval pipeline for accurate long-form academic document parsing.',
          ],
        },
      ],

      education: {
        title: 'Education',
        number: '05',
        degree: 'Bachelor of Technology (B.Tech)',
        subject: 'Computer Science and Engineering',
        institution: 'Government College of Engineering Kannur',
        period: '2023 – 2027',
        activity: 'Vice Chair at WeCode GCEK',
      },

      footer: {
        quote: 'Building meaningful digital experiences.',
        caption: 'Code · Creativity · Continuous Learning',
      },
    },
  },
}
