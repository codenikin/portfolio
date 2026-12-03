
import type { Template } from 'tinacms';
export const IntroSectionBlockSchema: Template = {
  name: 'introSection',
  label: 'Projects / My Works',
  fields: [
    {
      type: 'string',
      label: 'Section Label',
      name: 'sectionLabel',
    },
    {
      type: 'string',
      label: 'Heading',
      name: 'heading',
    },
    {
      type: 'object',
      label: 'Projects',
      name: 'projects',
      list: true,
      ui: {
        defaultItem: {
          number: '01',
          category: 'Architecture',
          title: 'Spaces & Forms',
        },
        itemProps: (item) => ({
          label: item.title || 'New Project',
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
          label: 'Category',
          name: 'category',
        },
        {
          type: 'string',
          label: 'Project Title',
          name: 'title',
        },
        {
          type: 'image',
          label: 'Project Image',
          name: 'image',
        },
        {
          type: 'string',
          label: 'Image Alt Text',
          name: 'alt',
        },
        {
          type: 'string',
          label: 'Project Link',
          name: 'link',
        },
      ],
    },
    {
      type: 'string',
      label: 'Bottom Left Text',
      name: 'bottomLeftText',
    },
    {
      type: 'string',
      label: 'Bottom Right Text',
      name: 'bottomRightText',
    },
  ],
  ui: {
    defaultItem: {
      sectionLabel: 'Independent Creative Developer',
      heading: 'MY WORKS',
      projects: [
        {
          number: '01',
          category: 'Architecture',
          title: 'Spaces & Forms',
          image:
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=90',
          alt: 'Modern architectural interior',
          link: '#',
        },
        {
          number: '02',
          category: 'Hospitality',
          title: 'The Art of Dining',
          image:
            'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=90',
          alt: 'Fine dining restaurant',
          link: '#',
        },
        {
          number: '03',
          category: 'Experiences',
          title: 'Into the Wild',
          image:
            'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=90',
          alt: 'Forest landscape',
          link: '#',
        },
      ],
      bottomLeftText: 'Thoughtfully crafted. Purposefully built.',
      bottomRightText: 'Scroll to explore ↓',
    },
  },
};
