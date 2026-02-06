// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://vinlegend1.github.io',
	base: '/floating-dimsum',
	integrations: [
		starlight({
			title: 'Dimsum',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/vinlegend1/floating-dimsum' }],
			sidebar: [
				{
					label: 'Guides',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Example Guide', slug: 'guides/example' },
					],
				},
				{
					label: 'Modules',
					autogenerate: { directory: 'modules' },
				},
				{
					label: 'Reference',
					autogenerate: { directory: 'reference' },
				},
			],
		}),
	],
});
