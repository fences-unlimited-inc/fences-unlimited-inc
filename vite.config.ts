import adapter from '@sveltejs/adapter-static';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({ fallback: '404.html' }),
			prerender: { entries: ['*'] },
			output: { bundleStrategy: 'inline' },
			// The inline bundle has no script URL to resolve imported assets (enhanced images)
			// against, so relative asset URLs break on client-side navigation. Use absolute ones.
			paths: { relative: false }
		})
	]
});
