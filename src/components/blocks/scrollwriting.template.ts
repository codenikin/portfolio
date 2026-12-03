
import type { Template } from 'tinacms';

export const scrollWritingBlockSchema: Template = {
  name: 'scrollWriting',
  label: 'Scroll Writing',
  fields: [
    {
      type: 'string',
      name: 'eyebrow',
      label: 'Eyebrow Text',
    },
    {
      type: 'string',
      name: 'text',
      label: 'Animated Text',
      ui: {
        component: 'textarea',
      },
    },
    {
      type: 'string',
      name: 'footerText',
      label: 'Footer Text',
    },
  ],
  ui: {
    defaultItem: {
      eyebrow: 'Discover our philosophy',
      text: 'Every journey begins with a dream. A place where nature, silence and beauty come together. Discover a world where every moment becomes a beautiful memory.',
      footerText: 'KEEP SCROLLING TO DISCOVER',
    },
  },
};
