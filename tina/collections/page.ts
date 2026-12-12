import type { Collection } from 'tinacms';
import { heroBlockSchema } from '../../src/components/blocks/hero.template';
import { featuresBlockSchema } from '../../src/components/blocks/features.template';
import { contentBlockSchema } from '../../src/components/blocks/content.template';
import { heroProfileBlockSchema } from '../../src/components/blocks/heroProfile.template';
import { scrollWritingBlockSchema } from '../../src/components/blocks/scrollwriting.template';
import { careerTreeBlockSchema } from '../../src/components/blocks/CareerTree.template';
import{IntroSectionBlockSchema}  from '../../src/components/blocks/IntroSection.template'
import { cvBlockSchema } from '../../src/components/blocks/cvBlockSchema.template';
import {aboutPageBlockSchema} from '../../src/components/blocks/aboutPageBlock'
export const PageCollection: Collection = {
	name: 'page',
	label: 'Pages',
	path: 'src/content/page',
	format: 'mdx',
	ui: {
		router: ({ document }) => `/${document._sys.filename}`,
	},
	fields: [
		{
			name: 'seoTitle',
			label: 'Meta Title (SEO)',
			type: 'string',
			isTitle: true,
			required: true,
			description:
				"Shown in the browser tab and search results — not on the page itself. To change the heading visitors see at the top of the page, edit the Headline of the page's Hero block (if it has one) in Page Sections below.",
		},
		{
			type: 'object',
			list: true,
			name: 'blocks',
			label: 'Page Sections',
			description:
				"The visible content of the page. When the page starts with a Hero block, its Headline is the main on-page heading — edit that to change what visitors see at the top.",
			ui: { visualSelector: true },
			templates: [
				heroBlockSchema,
				featuresBlockSchema,
				contentBlockSchema,
				heroProfileBlockSchema,
				scrollWritingBlockSchema,
				careerTreeBlockSchema,
				IntroSectionBlockSchema,
				cvBlockSchema,
				aboutPageBlockSchema
			],
		},
	],
};
