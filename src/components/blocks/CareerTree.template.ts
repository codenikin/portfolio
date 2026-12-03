
import type { Template } from 'tinacms';

export const careerTreeBlockSchema: Template = {
	name: 'careerTree',
	label: 'Career Journey',
	fields: [
		{ type: 'string', label: 'Eyebrow', name: 'eyebrow' },
		{ type: 'string', label: 'Title First Line', name: 'titleLine1' },
		{ type: 'string', label: 'Title Accent', name: 'titleAccent' },
		{
			type: 'string',
			label: 'Description',
			name: 'description',
			ui: {
				component: 'textarea',
			},
		},
		{
			type: 'object',
			label: 'Journey Items',
			name: 'journeyItems',
			list: true,
			ui: {
				defaultItem: {
					year: '20XX',
					category: 'EXPERIENCE',
					title: 'New Journey',
					description: 'Describe this stage of your journey.',
					side: 'left',
				},
				itemProps: (item) => ({
					label: item.title || 'Journey Item',
				}),
			},
			fields: [
				{ type: 'string', label: 'Year', name: 'year' },
				{ type: 'string', label: 'Category', name: 'category' },
				{ type: 'string', label: 'Title', name: 'title' },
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
					label: 'Timeline Side',
					name: 'side',
					options: [
						{ label: 'Left', value: 'left' },
						{ label: 'Right', value: 'right' },
					],
				},
			],
		},
		{ type: 'string', label: 'Ending Text', name: 'endingText' },
	],
	ui: {
		defaultItem: {
			eyebrow: 'MY JOURNEY',
			titleLine1: 'From learning',
			titleAccent: 'to creating.',
			description:
				'Every experience has been a step forward, shaping my skills, perspective and passion for creating digital experiences.',
			endingText: 'THE JOURNEY CONTINUES',
			journeyItems: [
				{
					year: '20XX',
					category: 'EDUCATION',
					title: 'Building My Foundation',
					description:
						'My educational journey helped me develop the foundation, curiosity and mindset that led me towards technology.',
					side: 'left',
				},
				{
					year: '20XX',
					category: 'THE BEGINNING',
					title: 'Discovering Web Development',
					description:
						'I started exploring web development, learning the fundamentals and building my first websites.',
					side: 'right',
				},
				{
					year: '20XX',
					category: 'EXPERIENCE',
					title: 'Growing Through Projects',
					description:
						'I expanded my skills by working with modern technologies and turning ideas into practical digital experiences.',
					side: 'left',
				},
				{
					year: 'PRESENT',
					category: 'CURRENTLY',
					title: 'Freelance Web Developer',
					description:
						'I build modern websites and digital experiences using Astro, React, Next.js and Payload CMS.',
					side: 'right',
				},
			],
		},
	},
};
