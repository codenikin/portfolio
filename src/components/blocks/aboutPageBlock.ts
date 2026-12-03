
import type { Template } from 'tinacms';

export const aboutPageBlockSchema: Template = {
  name: 'aboutPage',
  label: 'About Page',

  fields: [
    // HERO SECTION
    {
      type: 'object',
      label: 'Hero Section',
      name: 'hero',
      fields: [
        {
          type: 'string',
          label: 'Eyebrow',
          name: 'eyebrow',
        },
        {
          type: 'string',
          label: 'Heading Line 1',
          name: 'headingLine1',
        },
        {
          type: 'string',
          label: 'Heading Line 2',
          name: 'headingLine2',
        },
        {
          type: 'string',
          label: 'Heading Highlight',
          name: 'headingHighlight',
        },
        {
          type: 'string',
          label: 'Intro Label',
          name: 'introLabel',
        },
        {
          type: 'string',
          label: 'Introduction',
          name: 'introduction',
          ui: {
            component: 'textarea',
          },
        },
        {
          type: 'string',
          label: 'Additional Description',
          name: 'additionalDescription',
          ui: {
            component: 'textarea',
          },
        },
        {
          type: 'string',
          label: 'GitHub URL',
          name: 'githubUrl',
        },
        {
          type: 'string',
          label: 'GitHub Link Text',
          name: 'githubLinkText',
        },
      ],
    },

    // STATISTICS
    {
      type: 'object',
      label: 'Statistics',
      name: 'statistics',
      list: true,
      ui: {
        itemProps: (item) => ({
          label: item?.label || 'Statistic',
        }),
      },
      fields: [
        {
          type: 'string',
          label: 'Number',
          name: 'number',
        },
        {
          type: 'string',
          label: 'Label',
          name: 'label',
        },
        {
          type: 'string',
          label: 'Description',
          name: 'description',
        },
      ],
    },

    // PROJECT SECTION
    {
      type: 'object',
      label: 'Projects Section',
      name: 'projectsSection',
      fields: [
        {
          type: 'string',
          label: 'Eyebrow',
          name: 'eyebrow',
        },
        {
          type: 'string',
          label: 'Heading',
          name: 'heading',
        },
        {
          type: 'string',
          label: 'Highlighted Heading',
          name: 'highlightedHeading',
        },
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

    // PROJECTS
    {
      type: 'object',
      label: 'Projects',
      name: 'projects',
      list: true,
      ui: {
        itemProps: (item) => ({
          label: item?.title || 'New Project',
        }),
      },
      fields: [
        {
          type: 'string',
          label: 'Project Number',
          name: 'number',
        },
        {
          type: 'string',
          label: 'Project Title',
          name: 'title',
        },
        {
          type: 'string',
          label: 'Category',
          name: 'category',
        },
        {
          type: 'string',
          label: 'Description',
          name: 'description',
          ui: {
            component: 'textarea',
          },
        },
        {
          type: 'string',
          label: 'Status',
          name: 'status',
        },
        {
          type: 'string',
          label: 'Project Image',
          name: 'image',
        },
        {
          type: 'string',
          label: 'Live Demo URL',
          name: 'liveUrl',
        },
        {
          type: 'string',
          label: 'GitHub Repository URL',
          name: 'githubUrl',
        },
        {
          type: 'number',
          label: 'GitHub Stars',
          name: 'stars',
        },
        {
          type: 'object',
          label: 'Technologies',
          name: 'technologies',
          list: true,
          fields: [
            {
              type: 'string',
              label: 'Technology Name',
              name: 'name',
            },
          ],
        },
        {
          type: 'object',
          label: 'Features',
          name: 'features',
          list: true,
          fields: [
            {
              type: 'string',
              label: 'Feature',
              name: 'title',
            },
          ],
        },
      ],
    },

    // SKILLS SECTION
    {
      type: 'object',
      label: 'Skills Section',
      name: 'skillsSection',
      fields: [
        {
          type: 'string',
          label: 'Eyebrow',
          name: 'eyebrow',
        },
        {
          type: 'string',
          label: 'Heading',
          name: 'heading',
        },
        {
          type: 'string',
          label: 'Highlighted Heading',
          name: 'highlightedHeading',
        },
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

    // SKILL GROUPS
    {
      type: 'object',
      label: 'Skill Groups',
      name: 'skillGroups',
      list: true,
      ui: {
        itemProps: (item) => ({
          label: item?.title || 'New Skill Group',
        }),
      },
      fields: [
        {
          type: 'string',
          label: 'Number',
          name: 'number',
        },
        {
          type: 'string',
          label: 'Title',
          name: 'title',
        },
        {
          type: 'string',
          label: 'Description',
          name: 'description',
        },
        {
          type: 'string',
          label: 'Skills',
          name: 'skills',
          list: true,
        },
      ],
    },

    // PHILOSOPHY
    {
      type: 'object',
      label: 'Philosophy Section',
      name: 'philosophy',
      fields: [
        {
          type: 'string',
          label: 'Eyebrow',
          name: 'eyebrow',
        },
        {
          type: 'string',
          label: 'Heading',
          name: 'heading',
        },
        {
          type: 'string',
          label: 'Highlighted Heading',
          name: 'highlightedHeading',
        },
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

    // CONTACT
    {
      type: 'object',
      label: 'Contact Section',
      name: 'contact',
      fields: [
        {
          type: 'string',
          label: 'Eyebrow',
          name: 'eyebrow',
        },
        {
          type: 'string',
          label: 'Heading',
          name: 'heading',
        },
        {
          type: 'string',
          label: 'Button Text',
          name: 'buttonText',
        },
        {
          type: 'string',
          label: 'Contact URL',
          name: 'contactUrl',
        },
      ],
    },
  ],

  ui: {
    defaultItem: {
      hero: {
        eyebrow: 'ABOUT ME / 001',
        headingLine1: 'I build things',
        headingLine2: 'that work',
        headingHighlight: 'beneath the surface.',
        introLabel: 'A little about myself',
        introduction:
          "I'm a developer driven by curiosity and a passion for understanding how software works. I enjoy building useful digital products, exploring systems-level programming and solving problems beyond the surface of an application.",
        additionalDescription:
          'From full-stack applications to Rust-powered developer tools and AI-driven systems, I enjoy turning ideas into practical software.',
        githubUrl: 'https://github.com/shadowmkj',
        githubLinkText: 'Explore my GitHub',
      },

      statistics: [
        {
          number: '04',
          label: 'Featured projects',
          description: 'Selected work',
        },
        {
          number: '30',
          label: 'Technologies & tools',
          description: 'Technical toolkit',
        },
        {
          number: '93',
          label: 'GitHub stars',
          description: 'leetrs repository',
        },
      ],

      projectsSection: {
        eyebrow: 'SELECTED WORK / 002',
        heading: "Things I've",
        highlightedHeading: 'built.',
        description:
          'A collection of experiments, applications and tools built through curiosity, problem-solving and continuous learning.',
      },

      projects: [
        {
          number: '01',
          title: 'leetrs',
          category: 'SYSTEMS / RUST / CLI',
          description:
            'A Rust-powered CLI and terminal interface for solving LeetCode problems directly from your development environment.',
          status: 'OPEN SOURCE',
          image: '',
          liveUrl: '',
          githubUrl: 'https://github.com/shadowmkj/leetrs',
          stars: 93,
          technologies: [
            { name: 'Rust' },
            { name: 'GraphQL' },
            { name: 'TUI' },
            { name: 'Neovim' },
          ],
          features: [
            { title: 'Interactive terminal interface' },
            { title: 'Problem discovery and search' },
            { title: 'Code template generation' },
            { title: 'Neovim integration' },
            { title: 'Multi-language support' },
          ],
        },
        {
          number: '02',
          title: 'Botify',
          category: 'BACKEND / AUTOMATION',
          description:
            'A WhatsApp messaging automation platform designed to simplify communication workflows and manage asynchronous background processing.',
          status: 'PERSONAL PROJECT',
          image: '',
          liveUrl: '',
          githubUrl: '',
          stars: 0,
          technologies: [
            { name: 'TypeScript' },
            { name: 'Node.js' },
            { name: 'BullMQ' },
            { name: 'Redis' },
          ],
          features: [
            { title: 'WhatsApp messaging automation' },
            { title: 'Background job processing' },
            { title: 'Queue-based message handling' },
            { title: 'Redis-powered job management' },
          ],
        },
        {
          number: '03',
          title: 'Restaurant Ordering & SaaS',
          category: 'FULL-STACK / SAAS',
          description:
            'A restaurant ordering and management platform focused on digital menus, customer ordering workflows and restaurant operations.',
          status: 'WEB APPLICATION',
          image: '',
          liveUrl: '',
          githubUrl: '',
          stars: 0,
          technologies: [
            { name: 'Vue.js' },
            { name: 'Laravel' },
            { name: 'Tailwind CSS' },
          ],
          features: [
            { title: 'Digital restaurant menu' },
            { title: 'Online food ordering' },
            { title: 'Restaurant management interface' },
            { title: 'Responsive customer experience' },
          ],
        },
        {
          number: '04',
          title: 'SyllabiQ',
          category: 'AI / MACHINE LEARNING',
          description:
            'An academic chat assistant exploring retrieval-augmented generation to make educational information easier to discover.',
          status: 'AI PROJECT',
          image: '',
          liveUrl: '',
          githubUrl: '',
          stars: 0,
          technologies: [
            { name: 'Python' },
            { name: 'RAG' },
            { name: 'Vector Database' },
            { name: 'LLMs' },
          ],
          features: [
            { title: 'Conversational academic assistance' },
            { title: 'Retrieval-augmented generation' },
            { title: 'Vector-based information retrieval' },
            { title: 'LLM-powered question answering' },
          ],
        },
      ],

      skillsSection: {
        eyebrow: 'MY TOOLKIT / 003',
        heading: 'Skills &',
        highlightedHeading: 'expertise.',
        description:
          'My toolkit keeps evolving. I focus on understanding the technology behind what I build rather than simply collecting frameworks.',
      },

      skillGroups: [
        {
          number: '01',
          title: 'Languages',
          description: 'The foundations I build with.',
          skills: [
            'Rust',
            'TypeScript',
            'JavaScript',
            'Go',
            'Python',
            'PHP',
            'Dart',
          ],
        },
        {
          number: '02',
          title: 'Frontend',
          description: 'Building thoughtful digital experiences.',
          skills: ['Astro', 'React', 'Next.js', 'Vue.js', 'Tailwind CSS'],
        },
        {
          number: '03',
          title: 'Backend & Systems',
          description: 'APIs, application logic and infrastructure.',
          skills: [
            'Node.js',
            'Express.js',
            'Laravel',
            'REST APIs',
            'GraphQL',
          ],
        },
        {
          number: '04',
          title: 'Databases & Infrastructure',
          description: 'Data, deployment and reliable systems.',
          skills: [
            'PostgreSQL',
            'Redis',
            'Docker',
            'Git',
            'Linux',
          ],
        },
        {
          number: '05',
          title: 'AI & Architecture',
          description: 'Exploring intelligent application development.',
          skills: [
            'RAG',
            'Vector Databases',
            'LLMs',
            'OAuth',
            'JWT',
          ],
        },
      ],

      philosophy: {
        eyebrow: 'MY PHILOSOPHY / 004',
        heading: "Don't just make it work.",
        highlightedHeading: 'Understand why it works.',
        description:
          'I believe good software comes from curiosity, experimentation and attention to detail. My goal is to understand the problem deeply and create something meaningful.',
      },

      contact: {
        eyebrow: 'HAVE SOMETHING INTERESTING IN MIND?',
        heading: "Let's build something.",
        buttonText: 'Get in touch',
        contactUrl: '/contact',
      },
    },
  },
};
