// @ts-check
import {defineConfig} from 'astro/config';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://chronixhq.com',
    integrations: [starlight({
        title: 'Chronix', // Keep this for SEO/Browser tabs
        favicon: '/Chronix-clock.svg',
        logo: {
            src: './src/assets/Chronix-white.png',
            replacesTitle: true, // This removes the extra "Chronix" text
        },
        customCss: [
            './src/styles/custom-starlight.scss', // We'll create this to fix the logo height
        ],
        social: [
            {
                icon: 'github',
                label: 'GitHub', // Now Required
                href: 'https://github.com/chronixhq/chronix' // Starlight uses 'link' here
            }
        ],
        sidebar: [
            {
                label: 'Features & Capabilities',
                link: '/features_and_capabilities',
            },
            {
                label: 'Getting Started',
                link: '/help',
            },
            {
                label: 'Reference Manual',
                link: '/reference',
            },
            {
                label: 'FAQ',
                link: '/faq-docs',
            },
        ],
		}), sitemap(), mdx()],
    vite: {
        plugins: [tailwindcss()],
    },
});