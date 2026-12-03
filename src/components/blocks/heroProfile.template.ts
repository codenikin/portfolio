
import type { Template } from 'tinacms';

export const heroProfileBlockSchema: Template = {
  name: 'heroProfile',
  label: 'Hero Profile',

  fields: [
    {
      type: 'string',
      label: 'Name',
      name: 'name',
    },
    {
      type: 'string',
      label: 'Role',
      name: 'role',
    },
  {
  type: 'image',
  label: 'Profile Image',
  name: 'profileImage',
},
    {
      type: 'string',
      label: 'Location',
      name: 'location',
    },
    {
      type: 'string',
      label: 'Facebook URL',
      name: 'facebookUrl',
    },
    {
      type: 'string',
      label: 'Instagram URL',
      name: 'instagramUrl',
    },
    {
      type: 'string',
      label: 'LinkedIn URL',
      name: 'linkedinUrl',
    },
    {
      type: 'string',
      label: 'GitHub URL',
      name: 'githubUrl',
    },
  ],

  ui: {
    defaultItem: {
      name: 'PRAMOD',
      role: 'Creative Developer',
      profileImage: '/1.webp',
      location: 'Kannur, India',
      facebookUrl: 'https://facebook.com/yourusername',
      instagramUrl: 'https://instagram.com/yourusername',
      linkedinUrl: 'https://linkedin.com/in/yourusername',
      githubUrl: 'https://github.com/yourusername',
    },
  },
};
