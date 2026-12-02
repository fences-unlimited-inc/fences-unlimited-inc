// @sveltejs/enhanced-img only types imports ending in `?enhanced`; this covers the
// `?enhanced&w=…&withoutEnlargement` queries used for responsive srcsets.
declare module '*&withoutEnlargement' {
	const value: import('vite-imagetools').Picture;
	export default value;
}
